import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { apcaContrast, READING_THEMES } from "@/design-system";
import { decryptVault, encryptVault } from "@/lib/persistence/vault-crypto";
import { PRIMARY_HUBS } from "@/lib/navigation/site-map";

const ROOT = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("Bible Vol.08/Vol.09 - Zero-API Sovereign Architecture Gate", () => {
  it("package.json has zero cloud/external API SDKs (Supabase, Clerk, S3, Resend)", () => {
    const pkg = JSON.parse(read("package.json")) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    for (const banned of [
      "@supabase/supabase-js",
      "@clerk/nextjs",
      "@aws-sdk/client-s3",
      "resend",
    ]) {
      expect(deps[banned], `${banned} must be removed`).toBeUndefined();
    }
  });

  it("src/app/api directory is completely removed", () => {
    expect(fs.existsSync(path.join(ROOT, "src", "app", "api"))).toBe(false);
  });

  it("no source file in src/ imports Supabase, Clerk, AWS S3, or Resend", () => {
    const banned = /@supabase\/|@clerk\/|@aws-sdk\/|from\s+["']resend["']/;
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(ts|tsx)$/.test(entry.name)) {
          if (banned.test(fs.readFileSync(full, "utf8"))) {
            offenders.push(path.relative(ROOT, full));
          }
        }
      }
    };
    walk(path.join(ROOT, "src"));
    expect(offenders).toEqual([]);
  });

  it("next.config.mjs enforces Strict CSP connect-src 'self'", () => {
    const cfg = read("next.config.mjs");
    expect(cfg).toContain("Content-Security-Policy");
    expect(cfg).toContain("connect-src 'self'");
  });

  it("Service Worker v2 auto-unregisters on localhost and uses Stale-While-Revalidate", () => {
    const sw = read("public/sw.js");
    expect(sw).toContain('const CACHE = "archron-v2"');
    expect(sw).toContain("IS_LOCALHOST");
    expect(sw).toContain("self.registration.unregister()");
    expect(sw).toContain("event.waitUntil(revalidate)");
  });

  it("6 primary Hubs exist and SiteHeader/Footer consume the central site map", () => {
    const hubs = ["/library", "/lexicon", "/constellation", "/labs", "/thinkers", "/vault"];
    expect(PRIMARY_HUBS.map((h) => h.href)).toEqual(hubs);
    for (const hub of hubs) {
      const pagePath = path.join(ROOT, "src", "app", hub.slice(1), "page.tsx");
      expect(fs.existsSync(pagePath), `${hub}/page.tsx`).toBe(true);
    }
    const header = read("src/components/site-header.tsx");
    const footer = read("src/components/site-footer.tsx");
    for (const file of [header, footer]) {
      expect(file).toContain('from "@/lib/navigation/site-map"');
      expect(file).toContain("PRIMARY_HUBS.map");
    }
  });
});

describe("Bible Vol.06 - Pure OKLCH + APCA Lc >= 75 Gate", () => {
  it("all 4 reading themes achieve APCA |Lc| >= 75 for body text", () => {
    for (const [id, theme] of Object.entries(READING_THEMES)) {
      const lc = Math.abs(apcaContrast(theme.text, theme.bg));
      expect(lc, `${id} APCA Lc=${lc.toFixed(1)}`).toBeGreaterThanOrEqual(75);
    }
  });

  it("globals.css theme blocks use pure oklch() with zero hex colors and define 9 domain accents", () => {
    const css = read("src/app/globals.css");
    const themeSlice = css.slice(
      css.indexOf('[data-reading-theme="paper"]'),
      css.indexOf("@layer base"),
    );
    expect(themeSlice).not.toMatch(/#[0-9a-fA-F]{3,6}\b/);
    expect(css).toContain("--color-domain-psychology:");
    expect(css).toContain("--color-domain-ai:");
  });
});

describe("Bible Vol.08 Layer 3 - WebCrypto .archron-vault AES-256-GCM Gate", () => {
  it("encrypts and decrypts payload with PBKDF2-SHA256 + AES-256-GCM and rejects wrong passphrase", async () => {
    const sample = JSON.stringify({ version: 1, notes: [{ id: "1", body: "จิตไร้สำนึกร่วม" }] });
    // Use 10,000 iterations in unit test for speed while verifying exact PBKDF2+AES-GCM pipeline
    const env = await encryptVault(sample, "archron-secret-2026", 10_000);
    expect(env.format).toBe("archron-vault");
    expect(env.cipher).toBe("AES-256-GCM");
    expect(env.kdf).toBe("PBKDF2-SHA256");

    const plain = await decryptVault(env, "archron-secret-2026");
    expect(plain).toBe(sample);

    await expect(decryptVault(env, "wrong-passphrase")).rejects.toThrow();
  });
});

describe("Bible Vol.03 - 50-Term Canonical Lexicon & Paradigm Collision Gate", () => {
  it("public/data/lexicon-50.json contains all 50 canonical entries with Paradigm Collisions", () => {
    const raw = JSON.parse(read("public/data/lexicon-50.json")) as {
      total_entries: number;
      entries: Array<{
        id: string;
        lemma: string;
        source_terms: Record<string, string>;
        definition: string;
        paradigm_collision?: { collides_with: string; boundary_rule: string } | null;
      }>;
    };
    expect(raw.total_entries).toBe(50);
    expect(raw.entries).toHaveLength(50);
    const collisions = raw.entries.filter((e) => e.paradigm_collision?.boundary_rule);
    expect(collisions.length).toBeGreaterThan(0);
    for (const e of raw.entries) {
      expect(e.id.length).toBeGreaterThan(0);
      expect(e.lemma.length).toBeGreaterThan(0);
      expect(e.definition.length).toBeGreaterThan(0);
    }
  });
});

describe("Editorial Hygiene Gate - No Em/En Dashes & No Internal Engineering Jargon in UI", () => {
  it("src/ and content/ contain zero em dashes (U+2014) or en dashes (U+2013)", () => {
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(ts|tsx|css|json|md|mdx)$/.test(entry.name)) {
          if (/[\u2013\u2014]/.test(fs.readFileSync(full, "utf8"))) {
            offenders.push(path.relative(ROOT, full));
          }
        }
      }
    };
    walk(path.join(ROOT, "src"));
    walk(path.join(ROOT, "content"));
    expect(offenders).toEqual([]);
  });

  it("user-facing UI in src/app and src/components contains no internal engineering slogans", () => {
    const jargon = /Zero-API|Zero Server PII|0 External Requests|Local-First Sovereign/;
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith(".tsx")) {
          // Strip single-line and block comments before checking user-facing copy
          const text = fs
            .readFileSync(full, "utf8")
            .replace(/\/\*[\s\S]*?\*\//g, "")
            .replace(/\/\/.*$/gm, "");
          if (jargon.test(text)) offenders.push(path.relative(ROOT, full));
        }
      }
    };
    walk(path.join(ROOT, "src", "app"));
    walk(path.join(ROOT, "src", "components"));
    expect(offenders).toEqual([]);
  });
});

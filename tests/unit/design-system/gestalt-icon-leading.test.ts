import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ICON_SIZES, LINE_HEIGHTS } from "@/design-system";

const ROOT = process.cwd();
const DS_DIR = path.join(ROOT, "src", "design-system");

function readDsCss(filename: string): string {
  return fs.readFileSync(path.join(DS_DIR, filename), "utf8");
}

describe("ARCHRON Design Bible §05/§06 — Leading, Gestalt & Icon contract", () => {
  it("tokens.css defines --icon-* sizes matching ICON_SIZES", () => {
    const tokensCss = readDsCss("tokens.css");
    expect(tokensCss).toContain(`--icon-xs: ${ICON_SIZES.xs};`);
    expect(tokensCss).toContain(`--icon-sm: ${ICON_SIZES.sm};`);
    expect(tokensCss).toContain(`--icon-md: ${ICON_SIZES.md};`);
    expect(tokensCss).toContain(`--icon-lg: ${ICON_SIZES.lg};`);
  });

  it("leading tokens in tokens.css match LINE_HEIGHTS (Bible §05.1)", () => {
    const tokensCss = readDsCss("tokens.css");
    expect(tokensCss).toContain(`--leading-tight: ${LINE_HEIGHTS.tight};`);
    expect(tokensCss).toContain(`--leading-h1: ${LINE_HEIGHTS.h1};`);
    expect(tokensCss).toContain(`--leading-heading: ${LINE_HEIGHTS.heading};`);
    expect(tokensCss).toContain(`--leading-body: ${LINE_HEIGHTS.body};`);
    expect(tokensCss).toContain(`--leading-body-sm: ${LINE_HEIGHTS.bodySm};`);
    expect(tokensCss).toContain(`--leading-caption: ${LINE_HEIGHTS.caption};`);
  });

  it("typography.css guards ALL Thai headings + Thai labels and gives Thai display air", () => {
    const css = readDsCss("typography.css");
    // Site-wide heading guard (not only .ds-*): components using raw
    // Tailwind tracking utilities on Thai h1-h4 must reset to 0 (§04.4).
    expect(css).toMatch(/:is\(h1,\s*h2,\s*h3,\s*h4\):lang\(th\)\s*\{[^}]*letter-spacing:\s*0;/);
    expect(css).toContain(".ds-label:lang(th)");
    expect(css).toContain("text-transform: none;");
    expect(css).toContain(".ds-display:lang(th)");
    expect(css).toContain("line-height: var(--leading-h1);");
    expect(css).toContain(".ds-latin-display");
    expect(css).toContain(".ds-balance");
    expect(css).toContain(".ds-pretty");
  });

  it("tailwind-bridge exposes leading-ds-* utilities and icon sizes", () => {
    const css = readDsCss("tailwind-bridge.css");
    for (const role of [
      "--leading-ds-tight:",
      "--leading-ds-h1:",
      "--leading-ds-heading:",
      "--leading-ds-h3:",
      "--leading-ds-body:",
      "--leading-ds-body-sm:",
      "--leading-ds-caption:",
      "--icon-ds-sm:",
      "--icon-ds-md:",
    ]) {
      expect(css).toContain(role);
    }
  });

  it("gestalt.css encodes §06 proximity/closure/common-region/continuity", () => {
    const css = readDsCss("gestalt.css");
    for (const cls of [
      ".ds-stack-tight",
      ".ds-stack",
      ".ds-group",
      ".ds-section-gap",
      ".ds-cluster",
      ".ds-axis",
      ".ds-rule",
      ".ds-region",
      ".ds-ground",
      ".ds-connector",
    ]) {
      expect(css).toContain(cls);
    }
    expect(css).toContain("gap: var(--space-2);");
    expect(css).toContain("gap: var(--space-12);");
    expect(css).toContain("text-align: left;");
  });

  it("icons.css gives every glyph block display, no shrink, token sizes", () => {
    const css = readDsCss("icons.css");
    expect(css).toContain(".ds-icon {");
    expect(css).toContain("display: block;");
    expect(css).toContain("flex: none;");
    expect(css).toContain("width: var(--icon-md);");
    expect(css).toContain(".ds-icon-label");
    expect(css).toContain("gap: var(--space-2);");
  });

  it("foundation.css imports gestalt.css and icons.css", () => {
    const css = readDsCss("foundation.css");
    expect(css).toContain('@import "./gestalt.css";');
    expect(css).toContain('@import "./icons.css";');
  });

  it("icons.tsx defaults resolve to the ds-icon contract (no raw h-5/h-6 defaults)", () => {
    const tsx = fs.readFileSync(
      path.join(ROOT, "src", "components", "icons.tsx"),
      "utf8",
    );
    expect(tsx).not.toContain('"h-5 w-5"');
    expect(tsx).not.toContain('"h-6 w-6"');
    expect(tsx).toContain('"ds-icon ds-icon-md"');
    expect(tsx).toContain("export const PrinterIcon = define(");
  });

  it("reading dock + mobile bar use SVG icons, not emoji glyphs", () => {
    for (const rel of [
      "src/components/reading/reading-dock.tsx",
      "src/components/reading/reading-mobile-bar.tsx",
    ]) {
      const tsx = fs.readFileSync(path.join(ROOT, rel), "utf8");
      expect(tsx).not.toMatch(/🔗|🖨|✦|↗|✓/u);
      expect(tsx).toContain("from \"@/components/icons\"");
    }
  });

  it("no emoji/pictograph icons remain in UI source (ux-ui no-emoji gate)", () => {
    const emoji = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(tsx|ts)$/.test(entry.name)) {
          const text = fs.readFileSync(full, "utf8");
          if (emoji.test(text)) offenders.push(path.relative(ROOT, full));
        }
      }
    };
    walk(path.join(ROOT, "src", "components"));
    walk(path.join(ROOT, "src", "app"));
    walk(path.join(ROOT, "src", "lib", "content", "publishing"));
    expect(offenders).toEqual([]);
  });

  it("formerly-duplicated glyph pairs now render distinct paths (Gestalt similarity≠identity)", () => {
    const tsx = fs.readFileSync(
      path.join(ROOT, "src", "components", "icons.tsx"),
      "utf8",
    );
    const signatureOf = (name: string): string => {
      const start = tsx.indexOf(`export const ${name} = define(`);
      expect(start, name).toBeGreaterThanOrEqual(0);
      const rest = tsx.slice(start);
      const next = rest.indexOf("\nexport const", 10);
      const block = next > 0 ? rest.slice(0, next) : rest;
      const shapes = [
        ...block.matchAll(/d="([^"]+)"/g),
        ...block.matchAll(/<(?:circle|rect|polygon|ellipse)\b[^>]*>/g),
      ].map((m) => m[0]);
      return shapes.join("|");
    };
    const pairs: Array<[string, string]> = [
      ["ExplorerIcon", "DiscoverIcon"],
      ["GridIcon", "CollectionIcon"],
      ["GridIcon", "SynthesisIcon"],
      ["CollectionIcon", "SynthesisIcon"],
      ["BookIcon", "ReadingSetIcon"],
      ["ShareIcon", "KnowledgeHubIcon"],
      ["EyeIcon", "VisualMeaningIcon"],
      ["LanternIcon", "LanternBadgeIcon"],
    ];
    for (const [a, b] of pairs) {
      expect(signatureOf(a), `${a} vs ${b}`).not.toBe(signatureOf(b));
    }
  });

  it("no arbitrary text-[Npx] font sizes remain in src (all sizes via --type-*)", () => {
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith(".tsx")) {
          const text = fs.readFileSync(full, "utf8");
          if (/text-\[\d+px\]/.test(text)) offenders.push(path.relative(ROOT, full));
        }
      }
    };
    walk(path.join(ROOT, "src"));
    expect(offenders).toEqual([]);
  });

  it("no bare text-[var(--type-*)] remains (Tailwind reads it as color; font-size needs [length:] hint)", () => {
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith(".tsx")) {
          const text = fs.readFileSync(full, "utf8");
          if (text.includes("text-[var(--type-")) offenders.push(path.relative(ROOT, full));
        }
      }
    };
    walk(path.join(ROOT, "src"));
    expect(offenders).toEqual([]);
  });

  it("no element mixes length-size var with unhinted color var in one className", () => {
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith(".tsx")) {
          const text = fs.readFileSync(full, "utf8");
          for (const m of text.matchAll(/className=(?:"[^"]*"|\{`[^`]*`\}|\{[^\}]*\})/gs)) {
            const s = m[0];
            if (s.includes("text-[var(--type-") && s.includes("text-[var(--color-")) {
              offenders.push(path.relative(ROOT, full));
              break;
            }
          }
        }
      }
    };
    walk(path.join(ROOT, "src"));
    expect(offenders).toEqual([]);
  });

  it("Vol.10 icon contract: canonical 1.5 stroke via define(), viewBox/currentColor, no hard-coded hex in glyphs, new registry icons exist", () => {
    const tsx = fs.readFileSync(
      path.join(ROOT, "src", "components", "icons.tsx"),
      "utf8",
    );
    expect(tsx).toContain('viewBox="0 0 24 24"');
    expect(tsx).toContain('stroke="currentColor"');
    expect(tsx).toContain("strokeWidth={1.5}");
    // no hard-coded hex colors inside the icon file (currentColor only)
    expect(tsx).not.toMatch(/#[0-9a-fA-F]{6}\b/);
    for (const name of [
      "PropositionOrbitIcon",
      "EtymologyRootIcon",
      "PolysemySplitIcon",
      "ParadigmCollisionIcon",
      "AvoidRenderingIcon",
      "DialecticalOppositeIcon",
      "SocraticGateIcon",
      "FsrsLoopIcon",
      "CalibrationCurveIcon",
      "MicroLabIcon",
      "UncertaintyBandIcon",
      "LocalVaultIcon",
      "OfflineReadyIcon",
      "ZeroApiShieldIcon",
      "NeuroscienceIcon",
    ]) {
      expect(tsx, name).toContain(`export const ${name} = define(`);
    }
    // optical stroke compensation per display size (Vol.10 §2.2)
    const css = fs.readFileSync(path.join(ROOT, "src/design-system/icons.css"), "utf8");
    expect(css).toContain("stroke-width: 2.2");
    expect(css).toContain("stroke-width: 1.5");
  });

  it("dead parallel phosphor-map icon system is removed", () => {
    expect(
      fs.existsSync(path.join(ROOT, "src", "components", "phosphor-map.tsx")),
    ).toBe(false);
  });
});

import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "src");

function walk(dir: string, re: RegExp, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, re, out);
    else if (re.test(entry.name)) out.push(full);
  }
  return out;
}

const tsFiles = walk(SRC, /\.(tsx?|ts)$/);
const tsxFiles = walk(SRC, /\.tsx$/);
const cssFiles = [
  path.join(SRC, "app", "globals.css"),
  ...fs
    .readdirSync(path.join(SRC, "design-system"))
    .filter((f) => f.endsWith(".css"))
    .map((f) => path.join(SRC, "design-system", f)),
];

const read = (f: string) => fs.readFileSync(f, "utf8");
const rel = (f: string) => path.relative(ROOT, f).replace(/\\/g, "/");

describe("Design Bible v1.0 token migration gate", () => {
  it("no dead legacy color utilities remain in source", () => {
    const legacy =
      /\b(?:bg|text|border|ring|from|to|via|fill|stroke|divide|outline|placeholder|caret|decoration)-(?:bg|bg-card|bg-elevated|text-heading|text-body|text-secondary|accent|border|card|inverse|premium)(?:\/\d+)?\b/g;
    const offenders: string[] = [];
    for (const f of tsFiles) {
      const hit = read(f).match(legacy);
      if (hit) offenders.push(`${rel(f)}: ${hit.slice(0, 3).join(", ")}`);
    }
    expect(offenders).toEqual([]);
  });

  it("no legacy font aliases or old z-index utilities remain", () => {
    const legacy = /(?:(?<!-)\b(?:font-heading|font-body|font-bold|ring-offset-bg|z-toast|z-overlay|z-popup)\b)/g;
    const offenders: string[] = [];
    for (const f of tsFiles) {
      const hit = read(f).match(legacy);
      if (hit) offenders.push(`${rel(f)}: ${hit.slice(0, 3).join(", ")}`);
    }
    expect(offenders).toEqual([]);
  });

  it("no CSS custom property is used in ts/tsx unless defined in CSS or set inline", () => {
    const css = cssFiles.map(read).join("\n");
    const defined = new Set([...css.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map((m) => m[1]));
    const offenders: string[] = [];
    for (const f of tsFiles) {
      const src = read(f);
      const inline = new Set(
        [...src.matchAll(/["'](--[a-z0-9-]+)["']\s*(?:as\s+\w+\s*)?\]?\s*:/gi)].map((m) => m[1]),
      );
      for (const m of src.matchAll(/var\((--[a-z0-9-]+)/gi)) {
        const name = m[1];
        if (name === "--color-") continue; // documentation placeholder in colors.ts comment
        if (!defined.has(name) && !inline.has(name)) offenders.push(`${rel(f)}: ${name}`);
      }
    }
    expect([...new Set(offenders)]).toEqual([]);
  });

  it("no default Tailwind text sizes remain (all via --type-* tokens)", () => {
    const legacy = /\btext-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl)\b/g;
    const offenders: string[] = [];
    for (const f of tsxFiles) {
      const hit = read(f).match(legacy);
      if (hit) offenders.push(`${rel(f)}: ${hit.slice(0, 3).join(", ")}`);
    }
    expect(offenders).toEqual([]);
  });

  it("no oversized radii, heavy shadows, backdrop blur or hard-coded palette colors in tsx", () => {
    const offenders: string[] = [];
    const checks: Array<[string, RegExp]> = [
      ["radius", /\brounded-(?:xl|2xl|3xl)\b/g],
      ["shadow", /(?:[a-z0-9-]+:)*shadow(?:-(?:2xl|xl|lg|md|sm|xs|inner)|-\[[^\]]+\])/g],
      ["blur", /(?:[a-z0-9-]+:)*backdrop-blur(?:-[a-z0-9]+)?/g],
      [
        "palette",
        /\b(?:bg|text|border|ring|from|to|via|divide|outline|decoration)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black)(?:-\d{2,3})?(?:\/\d+)?\b/g,
      ],
    ];
    for (const f of tsxFiles) {
      const src = read(f);
      for (const [label, re] of checks) {
        const hit = src.match(re);
        if (hit) offenders.push(`${label} ${rel(f)}: ${hit.slice(0, 2).join(", ")}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it("defines z-index tokens and restores shared surface primitives (archron-card/panel/icon-box)", () => {
    const tokens = read(path.join(SRC, "design-system", "tokens.css"));
    expect(tokens).toContain("--z-overlay: 60;");
    expect(tokens).toContain("--z-popup: 70;");
    expect(tokens).toContain("--z-toast: 80;");
    const globals = read(path.join(SRC, "app", "globals.css"));
    for (const cls of [".archron-card", ".archron-panel", ".archron-icon-box", ".prose-archron"]) {
      expect(globals, cls).toContain(cls);
    }
  });
});

describe("Icon Design v2 contract", () => {
  it("every literal icon JSX usage uses ds-icon tokens (no raw h-* sizing)", () => {
    const iconsSrc = read(path.join(SRC, "components", "icons.tsx"));
    const names = [...new Set([...iconsSrc.matchAll(/export (?:const|function) (\w+)/g)].map((m) => m[1]))];
    const re = new RegExp("<(" + names.join("|") + ")\\b[^>]*?className=(\"[^\"]*\"|\\{[^}]*\\})", "g");
    const offenders: string[] = [];
    for (const f of tsxFiles) {
      const src = read(f);
      let m: RegExpExecArray | null;
      while ((m = re.exec(src))) {
        const cls = m[2];
        if (cls.startsWith("{")) continue; // dynamic className (verified via variable constants)
        if (!/ds-icon/.test(cls) || /\bh-\d/.test(cls) || /\bw-\d/.test(cls)) {
          offenders.push(`${rel(f)}: <${m[1]}> ${cls.slice(0, 60)}`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });

  it("icon components default to ds-icon sizes (brand marks included)", () => {
    const tsx = read(path.join(SRC, "components", "icons.tsx"));
    expect(tsx).toContain('className = "ds-icon ds-icon-md"');
    expect(tsx).toContain('className = "ds-icon ds-icon-lg"');
    expect(tsx).not.toContain('className = "h-7 w-7"');
    expect(tsx).not.toMatch(/<ArchronLogomark[^>]*className="h-\d/);
  });

  it("adds a dedicated SettingsIcon and uses it for the Optical Focus HUD (no FilterIcon polysemy)", () => {
    const tsx = read(path.join(SRC, "components", "icons.tsx"));
    expect(tsx).toContain("export const SettingsIcon = define(");
    const optical = read(path.join(SRC, "components", "reading", "optical-focus-engine.tsx"));
    expect(optical).toContain("SettingsIcon");
    expect(optical).not.toContain("<FilterIcon");
  });

  it("resolves icon polysemy drift: Synthesis vs Symbolism and ReadingSet vs Bookmark have distinct geometry", () => {
    const tsx = read(path.join(SRC, "components", "icons.tsx"));
    const geometryOf = (name: string) => {
      const start = tsx.indexOf(`export const ${name} = define(`);
      expect(start, name).toBeGreaterThanOrEqual(0);
      const rest = tsx.slice(start);
      const end = rest.indexOf("\n", 10);
      const block = end > 0 ? rest.slice(0, end) : rest;
      return [...block.matchAll(/d="([^"]+)"/g)].map((m) => m[1]).join("|");
    };
    expect(geometryOf("SynthesisIcon")).not.toBe(geometryOf("SymbolismIcon"));
    expect(geometryOf("ReadingSetIcon")).not.toBe(geometryOf("BookmarkIcon"));
    expect(geometryOf("ReadingSetIcon")).toContain("M8.5 3.5v17"); // spine makes it a closed book, not a bookmark
  });

  it("registers every exported icon on /icons via namespace enumeration", () => {
    const page = read(path.join(SRC, "app", "icons", "page.tsx"));
    expect(page).toContain('import * as IconSet from "@/components/icons"');
    expect(page).toContain("Object.entries(IconSet)");
    expect(page).toContain("SettingsIcon");
  });
});

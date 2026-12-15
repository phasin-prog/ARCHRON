import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  BRAND_COLORS,
  FUNCTIONAL_COLORS,
  MOTION_TOKENS,
  READING_THEMES,
} from "@/design-system";

const ROOT = process.cwd();
const DS_DIR = path.join(ROOT, "src", "design-system");

function readDsCss(filename: string): string {
  return fs.readFileSync(path.join(DS_DIR, filename), "utf8");
}

function stripCssComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

function hasBalancedBraces(css: string): boolean {
  const clean = stripCssComments(css);
  let depth = 0;
  for (const ch of clean) {
    if (ch === "{") depth += 1;
    if (ch === "}") depth -= 1;
    if (depth < 0) return false;
  }
  return depth === 0;
}

describe("ARCHRON Design System CSS Foundation — Structural Integrity", () => {
  const cssFiles = [
    "tokens.css",
    "themes.css",
    "typography.css",
    "grid.css",
    "gestalt.css",
    "icons.css",
    "foundation.css",
    "tailwind-bridge.css",
  ];

  it.each(cssFiles)("%s exists and has balanced { } braces", (file) => {
    const content = readDsCss(file);
    expect(content.length).toBeGreaterThan(0);
    expect(hasBalancedBraces(content)).toBe(true);
  });

  it("foundation.css resolves all @import targets and intentionally omits tailwind-bridge.css", () => {
    const foundation = readDsCss("foundation.css");
    const imports = [...foundation.matchAll(/@import\s+"([^"]+)"\s*;/g)].map(
      (m) => m[1],
    );

    expect(imports).toEqual([
      "./tokens.css",
      "./themes.css",
      "./typography.css",
      "./grid.css",
      "./gestalt.css",
      "./icons.css",
    ]);
    expect(imports).not.toContain("./tailwind-bridge.css");

    for (const relPath of imports) {
      expect(fs.existsSync(path.resolve(DS_DIR, relPath))).toBe(true);
    }
  });
});

describe("ARCHRON Design System CSS Foundation — Token & Rule Parity", () => {
  it("tokens.css defines all Design Bible v1.0 CSS custom properties and desktop step-up", () => {
    const tokensCss = readDsCss("tokens.css");

    const requiredProps = [
      `--color-ink: ${BRAND_COLORS.ink};`,
      `--color-paper: ${BRAND_COLORS.paper};`,
      `--color-white: ${BRAND_COLORS.white};`,
      `--color-graphite: ${BRAND_COLORS.graphite};`,
      `--color-stone: ${BRAND_COLORS.stone};`,
      `--color-line: ${BRAND_COLORS.line};`,
      `--color-bronze: ${BRAND_COLORS.bronze};`,
      `--color-bronze-dark: ${BRAND_COLORS.bronzeDark};`,
      `--color-input-border: ${BRAND_COLORS.inputBorder};`,
      `--color-success: ${FUNCTIONAL_COLORS.success};`,
      `--color-warning: ${FUNCTIONAL_COLORS.warning};`,
      `--color-danger: ${FUNCTIONAL_COLORS.danger};`,
      `--color-info: ${FUNCTIONAL_COLORS.info};`,
      `--color-disabled: ${FUNCTIONAL_COLORS.disabled};`,
      '--font-sans: "IBM Plex Sans Thai", "IBM Plex Sans", sans-serif;',
      '--font-serif: "Noto Serif Thai", "Source Serif 4", serif;',
      '--font-mono: "IBM Plex Mono", monospace;',
      "--font-weight-regular: 400;",
      "--font-weight-medium: 500;",
      "--font-weight-semibold: 600;",
      "--font-weight-bold: 700;",
      "--text-xs: 0.75rem;",
      "--text-sm: 0.875rem;",
      "--text-base: 1.0625rem;",
      "--text-lg: 1.1875rem;",
      "--text-xl: 1.3125rem;",
      "--text-2xl: 1.5625rem;",
      "--text-3xl: 2rem;",
      "--text-4xl: 2.5rem;",
      "--text-display: 3.5rem;",
      "--type-display: 2.25rem;",
      "--type-body: 1rem;",
      "--tracking-display: -0.035em;",
      "--tracking-h1: -0.025em;",
      "--tracking-heading: -0.015em;",
      "--tracking-body: 0;",
      "--tracking-nav: 0.01em;",
      "--tracking-uppercase: 0.08em;",
      "--leading-tight: 1.15;",
      "--leading-h1: 1.3;",
      "--leading-heading: 1.4;",
      "--leading-body-lg: 1.85;",
      "--leading-body: 1.8;",
      "--leading-caption: 1.5;",
      "--paragraph-spacing: 1.2em;",
      "--space-1: 4px;",
      "--space-12: 48px;",
      "--space-24: 96px;",
      "--container-reading: 720px;",
      "--container-longform: 760px;",
      "--container-article-header: 880px;",
      "--container-main: 1200px;",
      "--container-wide: 1320px;",
      "--radius-sm: 2px;",
      "--radius-md: 4px;",
      "--radius-lg: 6px;",
      "--border-default: 1px solid var(--color-line);",
      "--border-input: 1px solid var(--color-input-border);",
      `--duration-instant: ${MOTION_TOKENS.cssVariables["--duration-instant"]};`,
      `--duration-fast: ${MOTION_TOKENS.cssVariables["--duration-fast"]};`,
      `--duration-normal: ${MOTION_TOKENS.cssVariables["--duration-normal"]};`,
      `--duration-moderate: ${MOTION_TOKENS.cssVariables["--duration-moderate"]};`,
      `--duration-slow: ${MOTION_TOKENS.cssVariables["--duration-slow"]};`,
      `--duration-slower: ${MOTION_TOKENS.cssVariables["--duration-slower"]};`,
      `--ease-standard: ${MOTION_TOKENS.easings.standard};`,
      `--ease-enter: ${MOTION_TOKENS.easings.enter};`,
      `--ease-exit: ${MOTION_TOKENS.easings.exit};`,
      "--touch-target-min: 44px;",
    ];

    for (const prop of requiredProps) {
      expect(tokensCss).toContain(prop);
    }

    expect(tokensCss).toMatch(
      /@media\s*\(min-width:\s*1024px\)[\s\S]*--type-display:\s*3\.5rem;/,
    );
    expect(tokensCss).toMatch(
      /@media\s*\(min-width:\s*1024px\)[\s\S]*--type-body:\s*1\.0625rem;/,
    );
  });

  it("themes.css defines all 4 [data-reading-theme] blocks matching READING_THEMES", () => {
    const themesCss = readDsCss("themes.css");

    for (const theme of Object.values(READING_THEMES)) {
      const selectorPattern = new RegExp(
        `\\[data-reading-theme="${theme.id}"\\]\\s*\\{([\\s\\S]*?)\\}`,
      );
      const match = themesCss.match(selectorPattern);
      expect(match, `Missing selector for theme ${theme.id}`).not.toBeNull();
      const block = match?.[1] ?? "";
      expect(block).toContain(`--reader-bg: ${theme.bg};`);
      expect(block).toContain(`--reader-text: ${theme.text};`);
      expect(block).toContain(`--reader-muted: ${theme.muted};`);
      expect(block).toContain(`--reader-border: ${theme.border};`);
      expect(block).toContain(`--reader-accent: ${theme.accent};`);
      expect(block).toContain(`--reader-surface: ${theme.surface};`);
    }

    expect(themesCss).toContain(".ds-reading-surface");
  });

  it("typography.css includes role utilities, left-aligned .ds-prose, and Thai-safe :lang(th) tracking", () => {
    const typographyCss = readDsCss("typography.css");

    for (const cls of [
      ".ds-display",
      ".ds-h1",
      ".ds-h2",
      ".ds-h3",
      ".ds-h4",
      ".ds-body-lg",
      ".ds-body",
      ".ds-body-sm",
      ".ds-caption",
      ".ds-micro",
      ".ds-label",
      ".ds-prose",
      ".ds-prose-longform",
    ]) {
      expect(typographyCss).toContain(cls);
    }

    expect(typographyCss).toContain("text-align: left;");
    expect(typographyCss).toMatch(/:lang\(th\)[\s\S]*?letter-spacing:\s*0;/);
  });

  it("grid.css & tokens.css implement 4 / 8 / 12 grid breakpoints", () => {
    const tokensCss = readDsCss("tokens.css");
    const gridCss = readDsCss("grid.css");

    expect(tokensCss).toContain("--grid-columns: 4;");
    expect(tokensCss).toMatch(
      /@media\s*\(min-width:\s*640px\)[\s\S]*--grid-columns:\s*8;/,
    );
    expect(tokensCss).toMatch(
      /@media\s*\(min-width:\s*1024px\)[\s\S]*--grid-columns:\s*12;/,
    );
    expect(tokensCss).toMatch(
      /@media\s*\(min-width:\s*1440px\)[\s\S]*--grid-gutter:\s*28px;/,
    );

    expect(gridCss).toContain(".ds-grid");
    expect(gridCss).toContain("@media (min-width: 640px)");
    expect(gridCss).toContain(".ds-col-span-md-8");
    expect(gridCss).toContain("@media (min-width: 1024px)");
    expect(gridCss).toContain(".ds-col-span-lg-12");
  });

  it("foundation.css enforces .ds-foundation scoping, 44px touch target, :focus-visible, and reduced motion", () => {
    const foundationCss = readDsCss("foundation.css");

    expect(foundationCss).toContain(".ds-foundation");
    expect(foundationCss).toContain(":where(.ds-foundation)");
    expect(foundationCss).toContain(".ds-touch-target");
    expect(foundationCss).toContain("min-width: var(--touch-target-min);");
    expect(foundationCss).toContain("min-height: var(--touch-target-min);");
    expect(foundationCss).toContain(":focus-visible");
    expect(foundationCss).toContain("@media (prefers-reduced-motion: reduce)");
    expect(foundationCss).toContain("animation: none !important;");
  });

  it("tailwind-bridge.css defines @theme with non-colliding --*-ds-* tokens", () => {
    const bridgeCss = readDsCss("tailwind-bridge.css");
    const clean = stripCssComments(bridgeCss);

    expect(clean).toContain("@theme {");
    const customProps = [...clean.matchAll(/(--[a-z0-9-]+)\s*:/g)].map(
      (m) => m[1],
    );
    expect(customProps.length).toBeGreaterThan(0);
    for (const prop of customProps) {
      expect(prop).toMatch(/^--[a-z]+-ds-/);
    }
  });
});

describe("Stage 1 Cutover Integration Guard", () => {
  it("src/app/globals.css imports foundation.css and tailwind-bridge.css", () => {
    const globalsCss = fs.readFileSync(
      path.join(ROOT, "src", "app", "globals.css"),
      "utf8",
    );

    expect(globalsCss).toMatch(/\.\.\/design-system\/foundation\.css/);
    expect(globalsCss).toMatch(/\.\.\/design-system\/tailwind-bridge\.css/);
  });
});

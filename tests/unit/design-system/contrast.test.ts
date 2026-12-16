import { describe, expect, it } from "vitest";
import {
  BRAND_COLORS,
  contrastRatio,
  FUNCTIONAL_COLORS,
  hexToRgb,
  meetsWcagAA,
  READING_THEMES,
  relativeLuminance,
  validateReadingThemeContrast,
} from "@/design-system";

describe("WCAG 2.2 Contrast Math Primitives", () => {
  it("parses #RRGGBB and #RGB case-insensitively with optional whitespace", () => {
    expect(hexToRgb("#20201E")).toEqual({ r: 32, g: 32, b: 30 });
    expect(hexToRgb("#f7f6f2")).toEqual({ r: 247, g: 246, b: 242 });
    expect(hexToRgb("#abc")).toEqual({ r: 170, g: 187, b: 204 });
    expect(hexToRgb("  #FFF  ")).toEqual({ r: 255, g: 255, b: 255 });
    expect(hexToRgb("#000")).toEqual({ r: 0, g: 0, b: 0 });
  });

  it.each(["", "20201E", "#12", "#1234", "#12345", "#1234567", "#GGGGGG", "rgb(0,0,0)"])(
    "throws a descriptive error on invalid hex string %j",
    (badHex) => {
      expect(() => hexToRgb(badHex)).toThrow(/Invalid hex color/i);
    },
  );

  it("computes WCAG 2.2 relative luminance boundaries and known contrast pairs", () => {
    expect(relativeLuminance("#000000")).toBe(0);
    expect(relativeLuminance("#FFFFFF")).toBe(1);

    expect(contrastRatio("#000000", "#FFFFFF")).toBeCloseTo(21, 5);
    expect(contrastRatio("#FFFFFF", "#000000")).toBeCloseTo(21, 5);
    expect(contrastRatio("#9A8057", "#9A8057")).toBeCloseTo(1, 5);
  });

  it("evaluates WCAG 2.2 AA thresholds for normal, large, and ui levels", () => {
    expect(meetsWcagAA(4.5)).toBe(true);
    expect(meetsWcagAA(4.49)).toBe(false);
    expect(meetsWcagAA(3.0, "large")).toBe(true);
    expect(meetsWcagAA(2.99, "large")).toBe(false);
    expect(meetsWcagAA(3.0, "ui")).toBe(true);
    expect(meetsWcagAA(2.99, "ui")).toBe(false);
  });
});

describe("ARCHRON Reading Themes — WCAG 2.2 AA Validation", () => {
  it("passes WCAG 2.2 AA (>= 4.5:1) across all 4 themes for primary, muted, and accent text", () => {
    const report = validateReadingThemeContrast();

    expect(report.paper.passesAA).toBe(true);
    expect(report.white.passesAA).toBe(true);
    expect(report.sepia.passesAA).toBe(true);
    expect(report.dark.passesAA).toBe(true);

    // Expected approximate ratios from Design Bible v1.0 contrast calibration
    expect(report.paper.textRatio).toBeGreaterThan(15.0);
    expect(report.white.textRatio).toBeGreaterThan(15.0);
    expect(report.sepia.textRatio).toBeGreaterThan(8.8);
    // OKLCH dark theme (Vol.06 §2.2): text oklch(0.920) on bg oklch(0.215) ≈ 13.5:1 (ยัง AAA เกินเกณฑ์ 7:1 กว่าเท่าตัว)
    expect(report.dark.textRatio).toBeGreaterThan(13.0);

    // Dark theme uses Bronze #9A8057 (>= 4.5:1 on #191A1C); light themes use Bronze Dark #76613F
    expect(READING_THEMES.dark.accent).toBe("oklch(0.614 0.065 78)");
    expect(report.dark.accentRatio).toBeGreaterThanOrEqual(4.5);
    expect(report.paper.accentRatio).toBeGreaterThanOrEqual(4.5);
    expect(report.white.accentRatio).toBeGreaterThanOrEqual(4.5);
    expect(report.sepia.accentRatio).toBeGreaterThanOrEqual(4.5);
  });
});

describe("ARCHRON Brand & Functional Colors — WCAG 2.2 AA Compliance", () => {
  it.each([
    { name: "Success", hex: FUNCTIONAL_COLORS.success },
    { name: "Danger", hex: FUNCTIONAL_COLORS.danger },
    { name: "Info", hex: FUNCTIONAL_COLORS.info },
    { name: "Bronze Dark", hex: BRAND_COLORS.bronzeDark },
  ])(
    "$name ($hex) passes normal text AA (>= 4.5:1) on Paper and White",
    ({ hex }) => {
      const onPaper = contrastRatio(hex, BRAND_COLORS.paper);
      const onWhite = contrastRatio(hex, BRAND_COLORS.white);

      expect(meetsWcagAA(onPaper, "normal")).toBe(true);
      expect(meetsWcagAA(onWhite, "normal")).toBe(true);
    },
  );

  it.each([
    { name: "Warning", hex: FUNCTIONAL_COLORS.warning },
    { name: "Bronze", hex: BRAND_COLORS.bronze },
    { name: "Stone", hex: BRAND_COLORS.stone },
  ])(
    "$name ($hex) passes UI / large-text AA (>= 3.0:1) on Paper and White (not normal body text)",
    ({ hex }) => {
      const onPaper = contrastRatio(hex, BRAND_COLORS.paper);
      const onWhite = contrastRatio(hex, BRAND_COLORS.white);

      expect(meetsWcagAA(onPaper, "ui")).toBe(true);
      expect(meetsWcagAA(onWhite, "ui")).toBe(true);
      expect(meetsWcagAA(onPaper, "large")).toBe(true);
      expect(meetsWcagAA(onWhite, "large")).toBe(true);

      // Documented guardrail: below 4.5:1 on light neutral backgrounds, so reserve for UI/large-text or pair with Bronze Dark / Graphite for body text
      expect(meetsWcagAA(onPaper, "normal")).toBe(false);
    },
  );

  it("documents Disabled (#B9B7B0) as WCAG 2.2 SC 1.4.3 exempt for inactive UI controls", () => {
    const onPaper = contrastRatio(FUNCTIONAL_COLORS.disabled, BRAND_COLORS.paper);
    const onWhite = contrastRatio(FUNCTIONAL_COLORS.disabled, BRAND_COLORS.white);

    // WCAG 2.2 SC 1.4.3 explicitly exempts inactive/disabled UI components from contrast minimums.
    expect(meetsWcagAA(onPaper, "ui")).toBe(false);
    expect(meetsWcagAA(onWhite, "ui")).toBe(false);
  });
});

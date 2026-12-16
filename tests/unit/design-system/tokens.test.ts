import { describe, expect, it } from "vitest";
import {
  ACCESSIBILITY_TOKENS,
  BORDER_TOKENS,
  BRAND_COLORS,
  BREAKPOINTS,
  COLOR_USAGE_RATIO,
  CONTAINERS,
  DESIGN_BIBLE_TOKENS,
  FONT_FAMILIES,
  FONT_WEIGHTS,
  FUNCTIONAL_COLORS,
  GRID_SYSTEM,
  LETTER_SPACING,
  LINE_HEIGHTS,
  MOTION_TOKENS,
  PARAGRAPH_SPACING,
  RADIUS_SCALE,
  READING_THEMES,
  READING_WIDTHS,
  SPACING_SCALE,
  TYPE_SCALE,
} from "@/design-system";

describe("ARCHRON Design Bible v1.0 — Color Tokens", () => {
  it("defines exact Primary & Neutral Brand Colors", () => {
    expect(BRAND_COLORS).toEqual({
      ink: "#20201E",
      paper: "#F7F6F2",
      white: "#FFFFFF",
      graphite: "#454541",
      stone: "#8C8981",
      line: "#E4E1D9",
      bronze: "#9A8057",
      bronzeDark: "#76613F",
      inputBorder: "#D8D5CD",
    });
  });

  it("defines exact Functional Colors", () => {
    expect(FUNCTIONAL_COLORS).toEqual({
      success: "#47745B",
      warning: "#A77B35",
      danger: "#A34F4A",
      info: "#526F8A",
      disabled: "#B9B7B0",
    });
  });

  it("enforces Color Usage Ratio 70 / 20 / 8 / 2 summing to 100", () => {
    expect(COLOR_USAGE_RATIO).toEqual({
      neutralBackground: 70,
      textAndStructural: 20,
      secondarySurface: 8,
      brandAccent: 2,
    });
    const total = Object.values(COLOR_USAGE_RATIO).reduce(
      (sum, pct) => sum + pct,
      0,
    );
    expect(total).toBe(100);
  });

  it.each([
    {
      id: "paper",
      colorScheme: "light",
      bg: "oklch(0.971 0.008 90)",
      text: "oklch(0.240 0.006 95)",
      accent: "oklch(0.505 0.056 79)",
    },
    {
      id: "white",
      colorScheme: "light",
      bg: "oklch(0.995 0.000 0)",
      text: "oklch(0.260 0.000 0)",
      accent: "oklch(0.505 0.056 79)",
    },
    {
      id: "sepia",
      colorScheme: "light",
      bg: "oklch(0.928 0.024 78)",
      text: "oklch(0.355 0.028 65)",
      accent: "oklch(0.505 0.056 79)",
    },
    {
      id: "dark",
      colorScheme: "dark",
      bg: "oklch(0.215 0.006 260)",
      text: "oklch(0.920 0.008 85)",
      accent: "oklch(0.614 0.065 78)",
    },
  ] as const)(
    "defines Reading Theme '$id' with exact Design Bible v1.0 values",
    ({ id, colorScheme, bg, text, accent }) => {
      const theme = READING_THEMES[id];
      expect(theme.id).toBe(id);
      expect(theme.colorScheme).toBe(colorScheme);
      expect(theme.bg).toBe(bg);
      expect(theme.text).toBe(text);
      expect(theme.accent).toBe(accent);
    },
  );
});

describe("ARCHRON Design Bible v1.0 — Typography & Composition Tokens", () => {
  it("defines the 5 Design Bible Font Families and CSS stacks", () => {
    expect(FONT_FAMILIES.thaiSans).toBe("IBM Plex Sans Thai");
    expect(FONT_FAMILIES.latinSans).toBe("IBM Plex Sans");
    expect(FONT_FAMILIES.thaiSerif).toBe("Noto Serif Thai");
    expect(FONT_FAMILIES.latinSerif).toBe("Source Serif 4");
    expect(FONT_FAMILIES.mono).toBe("IBM Plex Mono");

    expect(FONT_FAMILIES.stacks.sans).toBe(
      '"IBM Plex Sans Thai", "IBM Plex Sans", sans-serif',
    );
    expect(FONT_FAMILIES.stacks.serif).toBe(
      '"Noto Serif Thai", "Source Serif 4", serif',
    );
    expect(FONT_FAMILIES.stacks.mono).toBe('"IBM Plex Mono", monospace');
  });

  it("defines the 4 Font Weights", () => {
    expect(FONT_WEIGHTS).toEqual({
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    });
  });

  it("steps responsive Type Scale at 1024px across all 10 roles", () => {
    expect(TYPE_SCALE.stepBreakpointPx).toBe(1024);
    expect(Object.keys(TYPE_SCALE.roles)).toHaveLength(10);
    expect(TYPE_SCALE.roles).toEqual({
      display: {
        desktop: { px: 56, rem: "3.5rem" },
        mobile: { px: 36, rem: "2.25rem" },
      },
      h1: {
        desktop: { px: 40, rem: "2.5rem" },
        mobile: { px: 32, rem: "2rem" },
      },
      h2: {
        desktop: { px: 32, rem: "2rem" },
        mobile: { px: 27, rem: "1.6875rem" },
      },
      h3: {
        desktop: { px: 25, rem: "1.5625rem" },
        mobile: { px: 23, rem: "1.4375rem" },
      },
      h4: {
        desktop: { px: 21, rem: "1.3125rem" },
        mobile: { px: 20, rem: "1.25rem" },
      },
      bodyLg: {
        desktop: { px: 19, rem: "1.1875rem" },
        mobile: { px: 18, rem: "1.125rem" },
      },
      body: {
        desktop: { px: 17, rem: "1.0625rem" },
        mobile: { px: 16, rem: "1rem" },
      },
      bodySm: {
        desktop: { px: 15, rem: "0.9375rem" },
        mobile: { px: 14, rem: "0.875rem" },
      },
      caption: {
        desktop: { px: 13, rem: "0.8125rem" },
        mobile: { px: 12, rem: "0.75rem" },
      },
      micro: {
        desktop: { px: 11, rem: "0.6875rem" },
        mobile: { px: 11, rem: "0.6875rem" },
      },
    });
  });

  it("defines exact Letter Spacing, Leading, Paragraph Spacing, and Reading Widths", () => {
    expect(LETTER_SPACING).toEqual({
      display: "-0.035em",
      h1: "-0.025em",
      heading: "-0.015em",
      body: "0",
      nav: "0.01em",
      uppercase: "0.08em",
      thaiGuard: "0",
    });

    expect(LINE_HEIGHTS).toEqual({
      tight: 1.15,
      h1: 1.3,
      heading: 1.4,
      h3: 1.45,
      h4: 1.5,
      bodyLg: 1.85,
      body: 1.8,
      bodySm: 1.7,
      caption: 1.5,
    });

    expect(PARAGRAPH_SPACING).toEqual({
      paragraph: "1.2em",
      h2ToBody: "1em",
      h3ToBody: "0.7em",
      listGap: "1em",
      sectionSeparation: "3em",
    });

    expect(READING_WIDTHS).toEqual({
      articleBody: "720px",
      longformReading: "760px",
      articleHeader: "880px",
      mainContent: "1200px",
      dashboard: "1320px",
    });
  });
});

describe("ARCHRON Design Bible v1.0 — Spacing, Grid, Surfaces & Motion", () => {
  it("defines the 4px base Spacing Scale (Space 1..24 -> 4px..96px)", () => {
    expect(SPACING_SCALE).toEqual({
      1: "4px",
      2: "8px",
      3: "12px",
      4: "16px",
      5: "20px",
      6: "24px",
      8: "32px",
      10: "40px",
      12: "48px",
      16: "64px",
      20: "80px",
      24: "96px",
    });

    for (const [step, value] of Object.entries(SPACING_SCALE)) {
      expect(value).toBe(`${Number(step) * 4}px`);
    }
  });

  it("defines Containers, Breakpoints, and 4/8/12 Grid System", () => {
    expect(CONTAINERS).toEqual({
      reading: "720px",
      longform: "760px",
      articleHeader: "880px",
      main: "1200px",
      wide: "1320px",
    });

    expect(BREAKPOINTS).toEqual({
      mobile: { minPx: 0, maxPx: 639, query: "(max-width: 639px)" },
      tablet: { minPx: 640, maxPx: 1023, query: "(min-width: 640px)" },
      desktop: { minPx: 1024, maxPx: 1439, query: "(min-width: 1024px)" },
      wide: { minPx: 1440, maxPx: null, query: "(min-width: 1440px)" },
    });

    expect(GRID_SYSTEM).toEqual({
      mobile: { columns: 4, gutter: "16px", margin: "20px" },
      tablet: { columns: 8, gutter: "24px", margin: "32px" },
      desktop: { columns: 12, gutter: "24px", margin: "48px" },
      wide: { columns: 12, gutter: "28px", margin: "64px" },
    });
  });

  it("defines Radius, Borders, Accessibility, and Motion Tokens", () => {
    expect(RADIUS_SCALE).toEqual({
      sm: "2px",
      md: "4px",
      lg: "6px",
    });

    expect(BORDER_TOKENS).toEqual({
      default: "1px solid #E4E1D9",
      input: "1px solid #D8D5CD",
    });

    expect(ACCESSIBILITY_TOKENS).toEqual({
      touchTargetMin: "44px",
      focusRingColor: "#76613F",
      focusRingWidth: "2px",
      focusRingOffset: "2px",
      contrastMinimums: {
        normal: 4.5,
        large: 3.0,
        ui: 3.0,
      },
    });

    expect(MOTION_TOKENS).toEqual({
      durations: {
        instant: "100ms",
        fast: "150ms",
        normal: "200ms",
        moderate: "300ms",
        slow: "400ms",
      },
      cssVariables: {
        "--duration-instant": "100ms",
        "--duration-fast": "150ms",
        "--duration-normal": "200ms",
        "--duration-moderate": "300ms",
        "--duration-slow": "300ms",
        "--duration-slower": "400ms",
      },
      easings: {
        standard: "cubic-bezier(0.2, 0, 0, 1)",
        enter: "cubic-bezier(0, 0, 0.2, 1)",
        exit: "cubic-bezier(0.4, 0, 1, 1)",
      },
      reducedMotion: {
        duration: "0.01ms",
        mediaQuery: "(prefers-reduced-motion: reduce)",
      },
    });
  });

  it("aggregates all token groups cleanly in DESIGN_BIBLE_TOKENS", () => {
    expect(DESIGN_BIBLE_TOKENS.colors.brand).toBe(BRAND_COLORS);
    expect(DESIGN_BIBLE_TOKENS.colors.functional).toBe(FUNCTIONAL_COLORS);
    expect(DESIGN_BIBLE_TOKENS.colors.usageRatio).toBe(COLOR_USAGE_RATIO);
    expect(DESIGN_BIBLE_TOKENS.colors.readingThemes).toBe(READING_THEMES);
    expect(DESIGN_BIBLE_TOKENS.typography.families).toBe(FONT_FAMILIES);
    expect(DESIGN_BIBLE_TOKENS.typography.scale).toBe(TYPE_SCALE);
    expect(DESIGN_BIBLE_TOKENS.layout.spacing).toBe(SPACING_SCALE);
    expect(DESIGN_BIBLE_TOKENS.layout.grid).toBe(GRID_SYSTEM);
    expect(DESIGN_BIBLE_TOKENS.surfaces.radius).toBe(RADIUS_SCALE);
    expect(DESIGN_BIBLE_TOKENS.accessibility).toBe(ACCESSIBILITY_TOKENS);
    expect(DESIGN_BIBLE_TOKENS.motion).toBe(MOTION_TOKENS);
  });
});

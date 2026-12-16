/* ============================================================================
   ARCHRON Design Bible & Design System v1.0 — Phase 1 TypeScript Token Contracts
   ----------------------------------------------------------------------------
   Isolated TypeScript token registry matching `tokens.css`, `themes.css`,
   `typography.css`, and `grid.css` 1:1.
   Strictly adheres to `erasableSyntaxOnly: true` (no `enum`, no runtime
   `namespace`, no parameter properties).
   ============================================================================ */

export const BRAND_COLORS = {
  ink: "#20201E",
  paper: "#F7F6F2",
  white: "#FFFFFF",
  graphite: "#454541",
  stone: "#8C8981",
  line: "#E4E1D9",
  bronze: "#9A8057",
  bronzeDark: "#76613F",
  inputBorder: "#D8D5CD",
} as const;

export const FUNCTIONAL_COLORS = {
  success: "#47745B",
  warning: "#A77B35",
  danger: "#A34F4A",
  info: "#526F8A",
  disabled: "#B9B7B0",
} as const;

export const COLOR_USAGE_RATIO = {
  neutralBackground: 70,
  textAndStructural: 20,
  secondarySurface: 8,
  brandAccent: 2,
} as const;

export const READING_THEMES = {
  paper: {
    id: "paper",
    label: "Paper",
    colorScheme: "light",
    bg: "oklch(0.971 0.008 90)",
    text: "oklch(0.240 0.006 95)",
    muted: "oklch(0.389 0.007 107)",
    border: "oklch(0.905 0.012 88)",
    accent: "oklch(0.505 0.056 79)",
    surface: "oklch(0.943 0.010 87)",
  },
  white: {
    id: "white",
    label: "White",
    colorScheme: "light",
    bg: "oklch(0.995 0.000 0)",
    text: "oklch(0.260 0.000 0)",
    muted: "oklch(0.389 0.007 107)",
    border: "oklch(0.908 0.008 90)",
    accent: "oklch(0.505 0.056 79)",
    surface: "oklch(0.985 0.002 90)",
  },
  sepia: {
    id: "sepia",
    label: "Sepia",
    colorScheme: "light",
    bg: "oklch(0.928 0.024 78)",
    text: "oklch(0.355 0.028 65)",
    muted: "oklch(0.457 0.029 75)",
    border: "oklch(0.858 0.028 78)",
    accent: "oklch(0.505 0.056 79)",
    surface: "oklch(0.904 0.031 84)",
  },
  dark: {
    id: "dark",
    label: "Dark",
    colorScheme: "dark",
    bg: "oklch(0.215 0.006 260)",
    text: "oklch(0.920 0.008 85)",
    muted: "oklch(0.716 0.012 90)",
    border: "oklch(0.315 0.009 260)",
    accent: "oklch(0.614 0.065 78)",
    surface: "oklch(0.264 0.006 258)",
  },
} as const;

/**
 * 9 Domain Accents (Bible Vol.06 §2.3) — OKLCH, คุมพื้นที่ใช้ ≤5% ของ viewport
 * และต้องผ่าน contrast ≥3.0 (UI/large) บนทุกธีม (gate ใน bible-suite.test.ts)
 */
export const DOMAIN_ACCENTS_OKLCH = {
  psychology: "oklch(0.55 0.14 292)",
  philosophy: "oklch(0.55 0.12 265)",
  history: "oklch(0.52 0.10 72)",
  religion: "oklch(0.55 0.15 22)",
  mythology: "oklch(0.52 0.12 82)",
  anthropology: "oklch(0.55 0.12 42)",
  linguistics: "oklch(0.55 0.11 162)",
  neuroscience: "oklch(0.55 0.11 212)",
  ai: "oklch(0.55 0.12 245)",
} as const;

export type DomainAccentId = keyof typeof DOMAIN_ACCENTS_OKLCH;

export const FONT_FAMILIES = {
  thaiSans: "IBM Plex Sans Thai",
  latinSans: "IBM Plex Sans",
  thaiSerif: "Noto Serif Thai",
  latinSerif: "Source Serif 4",
  mono: "IBM Plex Mono",
  stacks: {
    sans: '"IBM Plex Sans Thai", "IBM Plex Sans", sans-serif',
    serif: '"Noto Serif Thai", "Source Serif 4", serif',
    mono: '"IBM Plex Mono", monospace',
  },
} as const;

export const FONT_WEIGHTS = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export const TYPE_SCALE = {
  stepBreakpointPx: 1024,
  roles: {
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
  },
} as const;

export const LETTER_SPACING = {
  display: "-0.035em",
  h1: "-0.025em",
  heading: "-0.015em",
  body: "0",
  nav: "0.01em",
  uppercase: "0.08em",
  thaiGuard: "0",
} as const;

export const LINE_HEIGHTS = {
  tight: 1.15,
  h1: 1.3,
  heading: 1.4,
  h3: 1.45,
  h4: 1.5,
  bodyLg: 1.85,
  body: 1.8,
  bodySm: 1.7,
  caption: 1.5,
} as const;

/** Icon glyph sizes — Bible §02/§06, mirrors tokens.css --icon-* (icons.css). */
export const ICON_SIZES = {
  xs: "14px",
  sm: "16px",
  md: "20px",
  lg: "24px",
} as const;

export type IconSizeRole = keyof typeof ICON_SIZES;

export const PARAGRAPH_SPACING = {
  paragraph: "1.2em",
  h2ToBody: "1em",
  h3ToBody: "0.7em",
  listGap: "1em",
  sectionSeparation: "3em",
} as const;

export const READING_WIDTHS = {
  articleBody: "720px",
  longformReading: "760px",
  articleHeader: "880px",
  mainContent: "1200px",
  dashboard: "1320px",
} as const;

export const SPACING_SCALE = {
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
} as const;

export const CONTAINERS = {
  reading: "720px",
  longform: "760px",
  articleHeader: "880px",
  main: "1200px",
  wide: "1320px",
} as const;

export const BREAKPOINTS = {
  mobile: {
    minPx: 0,
    maxPx: 639,
    query: "(max-width: 639px)",
  },
  tablet: {
    minPx: 640,
    maxPx: 1023,
    query: "(min-width: 640px)",
  },
  desktop: {
    minPx: 1024,
    maxPx: 1439,
    query: "(min-width: 1024px)",
  },
  wide: {
    minPx: 1440,
    maxPx: null,
    query: "(min-width: 1440px)",
  },
} as const;

export const GRID_SYSTEM = {
  mobile: {
    columns: 4,
    gutter: "16px",
    margin: "20px",
  },
  tablet: {
    columns: 8,
    gutter: "24px",
    margin: "32px",
  },
  desktop: {
    columns: 12,
    gutter: "24px",
    margin: "48px",
  },
  wide: {
    columns: 12,
    gutter: "28px",
    margin: "64px",
  },
} as const;

export const RADIUS_SCALE = {
  sm: "2px",
  md: "4px",
  lg: "6px",
} as const;

export const BORDER_TOKENS = {
  default: `1px solid ${BRAND_COLORS.line}`,
  input: `1px solid ${BRAND_COLORS.inputBorder}`,
} as const;

export const ACCESSIBILITY_TOKENS = {
  touchTargetMin: "44px",
  focusRingColor: BRAND_COLORS.bronzeDark,
  focusRingWidth: "2px",
  focusRingOffset: "2px",
  contrastMinimums: {
    normal: 4.5,
    large: 3.0,
    ui: 3.0,
  },
} as const;

export const MOTION_TOKENS = {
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
} as const;

export const DESIGN_BIBLE_TOKENS = {
  colors: {
    brand: BRAND_COLORS,
    functional: FUNCTIONAL_COLORS,
    usageRatio: COLOR_USAGE_RATIO,
    readingThemes: READING_THEMES,
    domainAccentsOklch: DOMAIN_ACCENTS_OKLCH,
  },
  typography: {
    families: FONT_FAMILIES,
    weights: FONT_WEIGHTS,
    scale: TYPE_SCALE,
    letterSpacing: LETTER_SPACING,
    lineHeights: LINE_HEIGHTS,
    paragraphSpacing: PARAGRAPH_SPACING,
    readingWidths: READING_WIDTHS,
  },
  layout: {
    spacing: SPACING_SCALE,
    containers: CONTAINERS,
    breakpoints: BREAKPOINTS,
    grid: GRID_SYSTEM,
  },
  surfaces: {
    radius: RADIUS_SCALE,
    borders: BORDER_TOKENS,
  },
  icons: ICON_SIZES,
  accessibility: ACCESSIBILITY_TOKENS,
  motion: MOTION_TOKENS,
} as const;

export type BrandColorRole = keyof typeof BRAND_COLORS;
export type FunctionalColorRole = keyof typeof FUNCTIONAL_COLORS;
export type ReadingThemeId = keyof typeof READING_THEMES;
export type TypeScaleRole = keyof typeof TYPE_SCALE.roles;
export type SpacingStep = keyof typeof SPACING_SCALE;
export type BreakpointId = keyof typeof BREAKPOINTS;

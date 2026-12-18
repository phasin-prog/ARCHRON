// ARCHRON Color System - Single JS Source of Truth
// Aligned with Design Bible v1.0 tokens (src/design-system/tokens.css + globals.css OKLCH themes)
// ใช้ใน JS/TS contexts ที่ var(--color-*) ใช้ไม่ได้ (inline style / SVG / graph data)

export const colors = {
  // Neutral Canvas
  bg: "#F7F6F2",
  bgCard: "#FFFFFF",
  bgElevated: "#EFECE5",
  border: "#E4E1D9",
  textHeading: "#20201E",
  textBody: "#454541",
  textSecondary: "#454541",
  textInverse: "#F7F6F2",

  // Academic Accent (Bronze)
  accent: "#76613F",
  accentHover: "#9A8057",

  // Premium (Bronze)
  premium: "#9A8057",
  premiumHover: "#76613F",

  // Knowledge Categories (mapped to 9 domain accent hues)
  concept: "#6B5AA6",
  thinker: "#3F7F6A",
  theory: "#4E5FA8",
  school: "#76613F",
  book: "#9A8057",
  article: "#A8674A",
  symbol: "#B0893A",
  timeline: "#9A8057",
  quote: "#A8674A",
  guide: "#4A6FB0",

  // Semantic
  success: "#47745B",
  warning: "#A77B35",
  error: "#A34F4A",
  info: "#526F8A",

  // Shared Content Palette
  steelBlue: "#526F8A",
  sageDarker: "#3F7F6A",
  amberGold: "#9A8057",
  tealGreen: "#3F7F7F",
  silverGray: "#8C8981",
  ashGray: "#6B6862",
  ochreGold: "#9A8057",
  neutralMuted: "#6B6862",
  goldAccent: "#9A8057",
  mutedSlate: "#526F8A",

  // Cosmology
  warmGray: "#6B6862",
  softBlue: "#4E5FA8",
  warmGold: "#9A8057",
  amberBrown: "#9A8057",
  forestGreen: "#3F7F6A",
  sageGreen: "#3F7F6A",
  roseMuted: "#A34F4A",
  indigoSoft: "#4E5FA8",

  // Status & Difficulty
  redMuted: "#A34F4A",
  amberDark: "#A77B35",
  greenForest: "#47745B",
  blueSlate: "#526F8A",

  // Seal Progression
  slateDark: "#526F8A",
  cardinalAcademic: "#76613F",
  silverLight: "#8C8981",
} as const;

export type ColorKey = keyof typeof colors;

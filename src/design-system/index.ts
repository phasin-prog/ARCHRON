/* ============================================================================
   ARCHRON Design Bible & Design System v1.0 - Phase 1 Barrel Exports
   ============================================================================ */

export {
  ACCESSIBILITY_TOKENS,
  BORDER_TOKENS,
  BRAND_COLORS,
  BREAKPOINTS,
  COLOR_USAGE_RATIO,
  CONTAINERS,
  DESIGN_BIBLE_TOKENS,
  DOMAIN_ACCENTS_OKLCH,
  FONT_FAMILIES,
  FONT_WEIGHTS,
  FUNCTIONAL_COLORS,
  GRID_SYSTEM,
  ICON_SIZES,
  LETTER_SPACING,
  LINE_HEIGHTS,
  MOTION_TOKENS,
  PARAGRAPH_SPACING,
  RADIUS_SCALE,
  READING_THEMES,
  READING_WIDTHS,
  SPACING_SCALE,
  TYPE_SCALE,
} from "./tokens";

export type {
  BrandColorRole,
  BreakpointId,
  DomainAccentId,
  FunctionalColorRole,
  IconSizeRole,
  ReadingThemeId,
  SpacingStep,
  TypeScaleRole,
} from "./tokens";

export {
  apcaContrast,
  contrastRatio,
  hexToRgb,
  meetsWcagAA,
  oklchToLinearRgb,
  parseColorToRgb,
  relativeLuminance,
  validateReadingThemeContrast,
} from "./contrast";

export type {
  ContrastLevel,
  ReadingThemeContrastResult,
  RgbColor,
} from "./contrast";

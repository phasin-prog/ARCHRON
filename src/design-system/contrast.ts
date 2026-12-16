/* ============================================================================
   ARCHRON Design Bible & Design System v1.0 — WCAG 2.2 AA Contrast Engine
   ----------------------------------------------------------------------------
   Pure TypeScript sRGB relative luminance & contrast ratio calculator and
   reading-theme validator. Zero runtime dependencies.
   ============================================================================ */

import { ACCESSIBILITY_TOKENS, READING_THEMES } from "./tokens";
import type { ReadingThemeId } from "./tokens";

export interface RgbColor {
  readonly r: number;
  readonly g: number;
  readonly b: number;
}

export type ContrastLevel = "normal" | "large" | "ui";

export interface ReadingThemeContrastResult {
  readonly textRatio: number;
  readonly mutedRatio: number;
  readonly accentRatio: number;
  readonly passesAA: boolean;
}

const HEX_COLOR_PATTERN = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

/**
 * Parses a `#RGB` or `#RRGGBB` hex color string (case-insensitive, leading `#`
 * required) into 8-bit RGB channels `[0..255]`.
 */
export function hexToRgb(hex: string): RgbColor {
  const trimmed = hex.trim();
  if (!HEX_COLOR_PATTERN.test(trimmed)) {
    throw new Error(
      `Invalid hex color "${hex}". Expected #RGB or #RRGGBB with a leading "#".`,
    );
  }

  const raw = trimmed.slice(1);
  const normalized =
    raw.length === 3
      ? `${raw[0]}${raw[0]}${raw[1]}${raw[1]}${raw[2]}${raw[2]}`
      : raw;

  return {
    r: Number.parseInt(normalized.slice(0, 2), 16),
    g: Number.parseInt(normalized.slice(2, 4), 16),
    b: Number.parseInt(normalized.slice(4, 6), 16),
  };
}

const OKLCH_PATTERN =
  /^oklch\(\s*([0-9]*\.?[0-9]+)\s+([0-9]*\.?[0-9]+)\s+([0-9]*\.?[0-9]+)(?:deg)?\s*(?:\/\s*[0-9]*\.?[0-9]+%?\s*)?\)$/i;

/** OKLCH (CSS Color 4) → linear sRGB channels [0,1] (clamped to gamut). */
export function oklchToLinearRgb(l: number, c: number, hueDeg: number): RgbColor01 {
  const h = (hueDeg * Math.PI) / 180;
  const a = c * Math.cos(h);
  const b = c * Math.sin(h);
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.2914855480 * b;
  const l3 = l_ * l_ * l_;
  const m3 = m_ * m_ * m_;
  const s3 = s_ * s_ * s_;
  const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
  return {
    r: clamp01(4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3),
    g: clamp01(-1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3),
    b: clamp01(-0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3),
  };
}

export interface RgbColor01 {
  readonly r: number;
  readonly g: number;
  readonly b: number;
}

/** Parse hex or oklch() color string → 8-bit sRGB channels. */
export function parseColorToRgb(color: string): RgbColor {
  const trimmed = color.trim();
  if (trimmed.startsWith("#")) return hexToRgb(trimmed);
  const m = OKLCH_PATTERN.exec(trimmed);
  if (!m) {
    throw new Error(`Unsupported color "${color}". Expected #RGB, #RRGGBB, or oklch(L C H).`);
  }
  const lin = oklchToLinearRgb(Number(m[1]), Number(m[2]), Number(m[3]));
  const gamma = (v: number) => {
    const srgb = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
    return Math.round(Math.min(1, Math.max(0, srgb)) * 255);
  };
  return { r: gamma(lin.r), g: gamma(lin.g), b: gamma(lin.b) };
}

function linearizeChannel(channel255: number): number {
  const srgb = channel255 / 255;
  return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

/**
 * Computes WCAG 2.2 relative luminance `L` in `[0, 1]` for a hex color.
 */
export function relativeLuminance(hex: string): number {
  const { r, g, b } = parseColorToRgb(hex);
  const rLin = linearizeChannel(r);
  const gLin = linearizeChannel(g);
  const bLin = linearizeChannel(b);
  return 0.2126 * rLin + 0.7152 * gLin + 0.0722 * bLin;
}

/**
 * Computes the WCAG 2.2 contrast ratio `(L1 + 0.05) / (L2 + 0.05)` in `[1, 21]`.
 */
export function contrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Evaluates whether a contrast ratio meets WCAG 2.2 AA:
 * - `"normal"` (default): `>= 4.5`
 * - `"large"` or `"ui"`: `>= 3.0`
 */
export function meetsWcagAA(
  ratio: number,
  level: ContrastLevel = "normal",
): boolean {
  const threshold = ACCESSIBILITY_TOKENS.contrastMinimums[level];
  return ratio >= threshold;
}

/**
 * APCA-W3 (0.0.98G-4g) perceptual lightness contrast Lc in [-108, +106].
 * Positive = dark text on light background; negative = light text on dark background.
 * Bible Vol.06: |Lc| >= 75 for body text across all 4 reading themes.
 */
export function apcaContrast(fgColor: string, bgColor: string): number {
  const toY = (color: string): number => {
    const { r, g, b } = parseColorToRgb(color);
    const y =
      0.2126729 * (r / 255) ** 2.4 +
      0.7151522 * (g / 255) ** 2.4 +
      0.0721750 * (b / 255) ** 2.4;
    return y > 0.022 ? y : y + (0.022 - y) ** 1.414;
  };
  const yTxt = toY(fgColor);
  const yBg = toY(bgColor);
  if (Math.abs(yBg - yTxt) < 0.0005) return 0;

  if (yBg > yTxt) {
    const sapc = (yBg ** 0.56 - yTxt ** 0.57) * 1.14;
    return sapc < 0.1 ? 0 : (sapc - 0.027) * 100;
  }
  const sapc = (yBg ** 0.65 - yTxt ** 0.62) * 1.14;
  return sapc > -0.1 ? 0 : (sapc + 0.027) * 100;
}

/**
 * Validates primary text, muted text, and accent link contrast against the
 * background of each reading theme (`paper`, `white`, `sepia`, `dark`) under
 * WCAG 2.2 AA normal-text requirements (`>= 4.5:1`).
 */
export function validateReadingThemeContrast(): Record<
  ReadingThemeId,
  ReadingThemeContrastResult
> {
  const themeIds = Object.keys(READING_THEMES) as ReadingThemeId[];
  const results = {} as Record<ReadingThemeId, ReadingThemeContrastResult>;

  for (const id of themeIds) {
    const theme = READING_THEMES[id];
    const textRatio = contrastRatio(theme.text, theme.bg);
    const mutedRatio = contrastRatio(theme.muted, theme.bg);
    const accentRatio = contrastRatio(theme.accent, theme.bg);

    results[id] = {
      textRatio,
      mutedRatio,
      accentRatio,
      passesAA:
        meetsWcagAA(textRatio, "normal") &&
        meetsWcagAA(mutedRatio, "normal") &&
        meetsWcagAA(accentRatio, "normal"),
    };
  }

  return results;
}

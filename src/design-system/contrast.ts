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

function linearizeChannel(channel255: number): number {
  const srgb = channel255 / 255;
  return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

/**
 * Computes WCAG 2.2 relative luminance `L` in `[0, 1]` for a hex color.
 */
export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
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

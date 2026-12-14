"use client";

import { useEffect, useRef, useState } from "react";
import { ThemePaletteIcon } from "@/components/icons";
import {
  DEFAULT_READING_PREFS,
  loadReadingPreferences,
  saveReadingPreferences,
  type ReadingTheme,
} from "@/lib/persistence/preferences";

const THEMES: {
  key: ReadingTheme;
  attr: "paper" | "white" | "sepia" | "dark";
  label: string;
  bg: string;
  fg: string;
}[] = [
  { key: "paper", attr: "paper", label: "Paper", bg: "#F7F6F2", fg: "#20201E" },
  { key: "contrast", attr: "white", label: "White", bg: "#FFFFFF", fg: "#252525" },
  { key: "sepia", attr: "sepia", label: "Sepia", bg: "#F1E8D7", fg: "#463C30" },
  { key: "night", attr: "dark", label: "Dark", bg: "#191A1C", fg: "#E7E5DF" },
];

/**
 * Icon-only Theme Switcher that slides down 4 tone swatches (Paper, White, Sepia, Dark).
 */
export function ThemeSwitcher({ className = "" }: { className?: string }) {
  const [activeTheme, setActiveTheme] = useState<ReadingTheme>(
    DEFAULT_READING_PREFS.theme
  );
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefs = loadReadingPreferences();
    setActiveTheme(prefs.theme);
    const matched = THEMES.find((t) => t.key === prefs.theme) ?? THEMES[0];
    document.documentElement.setAttribute("data-reading-theme", matched.attr);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const selectTheme = (theme: (typeof THEMES)[number]) => {
    setActiveTheme(theme.key);
    document.documentElement.setAttribute("data-reading-theme", theme.attr);
    const current = loadReadingPreferences();
    saveReadingPreferences({ ...current, theme: theme.key });
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={`relative inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="เลือกโทนสีการอ่าน"
        title="เลือกโทนสี"
        className={`flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border transition-colors cursor-pointer ${
          open
            ? "border-[var(--color-bronze-dark)] bg-[var(--color-white)] text-[var(--color-ink)]"
            : "border-transparent text-[var(--color-graphite)] hover:bg-[var(--color-white)] hover:text-[var(--color-ink)]"
        }`}
      >
        <ThemePaletteIcon className="h-[18px] w-[18px]" />
      </button>

      {/* Slide-down 4-tone selector (visual swatches only, no text) */}
      <div
        role="menu"
        aria-label="โทนสีทั้งสี่"
        className={`absolute right-0 top-[calc(100%+8px)] z-50 flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] p-2 transition-all duration-150 ease-[var(--ease-standard)] ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1.5 opacity-0"
        }`}
      >
        {THEMES.map((t) => {
          const isActive = activeTheme === t.key;
          return (
            <button
              key={t.key}
              type="button"
              role="menuitemradio"
              aria-checked={isActive}
              aria-label={`โทน ${t.label}`}
              title={t.label}
              onClick={() => selectTheme(t)}
              style={{ backgroundColor: t.bg }}
              className={`flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border transition-colors cursor-pointer ${
                isActive
                  ? "border-[var(--color-bronze-dark)] ring-2 ring-[var(--color-bronze-dark)] ring-offset-1"
                  : "border-[var(--color-line)] hover:border-[var(--color-bronze)]"
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: t.fg }}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

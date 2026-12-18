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
  accent: string;
  border: string;
}[] = [
  { key: "paper", attr: "paper", label: "Paper", bg: "#F7F6F2", fg: "#20201E", accent: "#76613F", border: "#D8D5CD" },
  { key: "contrast", attr: "white", label: "White", bg: "#FFFFFF", fg: "#252525", accent: "#76613F", border: "#D8D5CD" },
  { key: "sepia", attr: "sepia", label: "Sepia", bg: "#F1E8D7", fg: "#463C30", accent: "#76613F", border: "#CBBBA0" },
  { key: "night", attr: "dark", label: "Dark", bg: "#191A1C", fg: "#E7E5DF", accent: "#B79C71", border: "#34373D" },
];

/**
 * Editorial Contrast Icon button that slides down 4 miniature Reading Page icons
 * (Paper, White, Sepia, Dark) - zero text labels, adapts to active theme.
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
        className={`flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border transition-colors cursor-pointer ${
          open
            ? "border-[var(--color-bronze-dark)] bg-[var(--color-white)] text-[color:var(--color-ink)]"
            : "border-transparent text-[color:var(--color-graphite)] hover:border-[var(--color-line)] hover:bg-[var(--color-white)] hover:text-[color:var(--color-ink)]"
        }`}
      >
        <ThemePaletteIcon className="ds-icon ds-icon-sm" />
      </button>

      {/* Slide-down 4 miniature reading-page tone icons (zero text) */}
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
              style={{
                backgroundColor: t.bg,
                borderColor: isActive ? t.accent : t.border,
              }}
              className={`flex h-10 w-8 flex-col justify-center gap-1.5 rounded-[var(--radius-md)] border px-1.5 transition-colors cursor-pointer ${
                isActive ? "ring-1 ring-[var(--color-bronze-dark)]" : "hover:opacity-90"
              }`}
            >
              <span
                className="block h-[2px] w-2.5 rounded-full"
                style={{ backgroundColor: t.accent }}
                aria-hidden="true"
              />
              <span
                className="block h-[1.5px] w-full rounded-full opacity-80"
                style={{ backgroundColor: t.fg }}
                aria-hidden="true"
              />
              <span
                className="block h-[1.5px] w-3.5 rounded-full opacity-60"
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

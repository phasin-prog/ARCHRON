"use client";

import { useEffect, useState } from "react";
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
 * 1-click Theme Switcher for Home & Reading surfaces (Design Bible v1.0 Section 3.3).
 */
export function ThemeSwitcher({ className = "" }: { className?: string }) {
  const [activeTheme, setActiveTheme] = useState<ReadingTheme>(
    DEFAULT_READING_PREFS.theme
  );

  useEffect(() => {
    const prefs = loadReadingPreferences();
    setActiveTheme(prefs.theme);
    const matched = THEMES.find((t) => t.key === prefs.theme) ?? THEMES[0];
    document.documentElement.setAttribute("data-reading-theme", matched.attr);
  }, []);

  const selectTheme = (theme: (typeof THEMES)[number]) => {
    setActiveTheme(theme.key);
    document.documentElement.setAttribute("data-reading-theme", theme.attr);
    const current = loadReadingPreferences();
    saveReadingPreferences({ ...current, theme: theme.key });
  };

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] p-1 ${className}`}
      role="group"
      aria-label="เลือกธีมการแสดงผล"
    >
      <span className="px-2 text-[12px] font-medium text-[var(--color-stone)]">
        ธีม:
      </span>
      {THEMES.map((t) => {
        const isActive = activeTheme === t.key;
        return (
          <button
            key={t.key}
            type="button"
            onClick={() => selectTheme(t)}
            aria-pressed={isActive}
            style={{ backgroundColor: t.bg, color: t.fg }}
            className={`ds-num min-h-[32px] rounded-[var(--radius-sm)] border px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
              isActive
                ? "border-[var(--color-bronze-dark)] ring-1 ring-[var(--color-bronze-dark)]"
                : "border-[var(--color-line)] hover:border-[var(--color-bronze)]"
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "archron-reading-font-size";
const STEPS = [0.85, 1, 1.15, 1.3, 1.5];
const STEP_LABELS = ["เล็ก", "ปกติ", "กลาง", "ใหญ่", "ใหญ่มาก"];

function setCssScale(s: number) {
  const target = document.getElementById("reading-article") ?? document.documentElement;
  target.style.setProperty("--reading-font-scale", String(STEPS[s]));
}

export function FontSizeControl() {
  const [step, setStep] = useState(1);

  useEffect(() => {
    try {
      const saved = parseInt(localStorage.getItem(STORAGE_KEY) ?? "1", 10);
      if (saved >= 0 && saved < STEPS.length) {
        setStep(saved);
        setCssScale(saved);
      } else {
        setCssScale(1);
      }
    } catch {
      setCssScale(1);
    }
  }, []);

  const apply = useCallback((s: number) => {
    setStep(s);
    try { localStorage.setItem(STORAGE_KEY, String(s)); } catch { /* */ }
    setCssScale(s);
  }, []);

  const canDown = step > 0;
  const canUp = step < STEPS.length - 1;

  return (
    <div className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-line)]/25 bg-[var(--color-white)] px-2 py-1 text-[length:var(--type-caption)] ">
      <span className="mr-1 text-[color:var(--color-graphite)]">Aa</span>
      <button
        type="button"
        disabled={!canDown}
        onClick={() => canDown && apply(step - 1)}
        className="flex h-11 w-11 items-center justify-center rounded text-[color:var(--color-ink)] transition-colors hover:bg-[var(--color-ink)]/10 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/50"
        aria-label="ลดขนาดตัวอักษร"
      >
        <span className="inline-flex items-center justify-center w-4 h-4 text-[length:var(--type-caption)]" aria-hidden="true">−</span>
      </button>
      <span className="min-w-[48px] text-center text-[color:var(--color-graphite)]" aria-live="polite">
        {STEP_LABELS[step]}
      </span>
      <button
        type="button"
        disabled={!canUp}
        onClick={() => canUp && apply(step + 1)}
        className="flex h-11 w-11 items-center justify-center rounded text-[color:var(--color-ink)] transition-colors hover:bg-[var(--color-ink)]/10 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/50"
        aria-label="เพิ่มขนาดตัวอักษร"
      >
        <span className="inline-flex items-center justify-center w-4 h-4 text-[length:var(--type-caption)]" aria-hidden="true">+</span>
      </button>
    </div>
  );
}

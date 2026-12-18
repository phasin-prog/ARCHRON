"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type PopupState = {
  tag: string;
  text: string;
  visible: boolean;
};

export function ConceptPopup() {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [p, setP] = useState<PopupState>({ tag: "INSIGHT", text: "", visible: false });
  const rafId = useRef<number>(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const over = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("[data-concept]") as HTMLElement | null;
      if (el) {
        setP((s) => ({ ...s, tag: el.getAttribute("data-tag") || "INSIGHT", text: el.getAttribute("data-concept") || "", visible: true }));
      }
    };

    let latestMove: MouseEvent | null = null;

    const move = (e: MouseEvent) => {
      latestMove = e;
      if (rafId.current === 0) {
        rafId.current = requestAnimationFrame(() => {
          rafId.current = 0;
          const ev = latestMove;
          latestMove = null;
          if (!ev || !ref.current) return;
          const el = (ev.target as HTMLElement).closest("[data-concept]");
          if (!el) return;
          let left = ev.clientX + 18;
          let top = ev.clientY + 18;
          const rect = ref.current.getBoundingClientRect();
          if (left + rect.width > window.innerWidth - 20) left = ev.clientX - rect.width - 18;
          if (top + rect.height > window.innerHeight - 20) top = ev.clientY - rect.height - 18;
          if (ref.current) {
            ref.current.style.transform = `translate3d(${left}px, ${top}px, 0) scale(${ref.current.style.opacity === "1" ? 1 : 0.95})`;
          }
        });
      }
    };

    const out = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("[data-concept]") as HTMLElement | null;
      if (el && (!e.relatedTarget || !el.contains(e.relatedTarget as Node))) {
        setP((s) => ({ ...s, visible: false }));
      }
    };

    document.addEventListener("mouseover", over);
    document.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseout", out);
    return () => {
      cancelAnimationFrame(rafId.current);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseout", out);
    };
  }, []);

  if (!mounted || typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={ref}
      className="pointer-events-none fixed z-[var(--z-popup)] max-w-sm rounded-[var(--radius-lg)] border border-[var(--color-bronze-dark)]/50 bg-[var(--color-white)] p-5   transition-[opacity,transform] duration-300"
      style={{
        left: 0,
        top: 0,
        opacity: p.visible ? 1 : 0,
        transform: p.visible ? "scale(1)" : "scale(0.95) translateY(8px)",
      }}
    >
      <div className="mb-2.5 flex items-center justify-between gap-3 border-b border-[var(--color-bronze-dark)]/20 pb-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--color-bronze-dark)]" />
          <span className="font-sans text-[length:var(--type-micro)] font-semibold uppercase tracking-[0.2em] text-[color:var(--color-bronze-dark)]">
            {p.tag}
          </span>
        </div>
      </div>
      <p className="font-serif text-[length:var(--type-body-sm)] leading-ds-body text-[color:var(--color-ink)]">
        {p.text}
      </p>
    </div>,
    document.body
  );
}

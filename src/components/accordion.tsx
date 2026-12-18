"use client";

import { useState, type ReactNode } from "react";

export type AccordionItem = { id: string; title: string; content: ReactNode };

// Accordion / Collapse - คลิกเพื่อพับ/กาง (รองรับมือถือ) กางแบบลื่นด้วย grid-rows
export function Accordion({
  items,
  single = false,
}: {
  items: AccordionItem[];
  single?: boolean;
}) {
  const [open, setOpen] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    const next = single ? new Set<string>() : new Set(open);
    if (open.has(id)) next.delete(id);
    else next.add(id);
    setOpen(next);
  };

  return (
    <div className="divide-y divide-ink/[0.07] overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-line)]/50">
      {items.map((it) => {
        const isOpen = open.has(it.id);
        return (
          <div key={it.id} className="bg-[var(--color-white)]/40">
            <button
              type="button"
              onClick={() => toggle(it.id)}
              aria-expanded={isOpen}
              aria-controls={`accordion-content-${it.id}`}
              className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-[var(--color-white)]/70"
            >
              <span className="font-serif text-[length:var(--type-body-lg)] leading-ds-caption text-[color:var(--color-ink)]">{it.title}</span>
              <span
                className={`shrink-0 text-[color:var(--color-graphite)]/60 transition-transform duration-300 inline-flex items-center justify-center w-5 h-5 text-[length:var(--type-body-lg)] ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              >
                ▾
              </span>
            </button>
            <div
              id={`accordion-content-${it.id}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]/80">
                  {it.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

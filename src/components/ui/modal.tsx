"use client";

import * as React from "react";
import { CloseIcon } from "@/components/icons";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

/**
 * Focused Dialog Modal following Design Bible v1.0 (Section 9.4).
 * Max width 560px, Esc key support, accessible dialog semantics.
 */
export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  children,
  footer,
}: ModalProps) {
  const titleId = React.useId();

  React.useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-ink)]/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[560px] rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6 text-[color:var(--color-ink)]">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-line)] pb-3">
          <div>
            {eyebrow ? (
              <p className="ds-num text-[length:var(--type-micro)] font-medium uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
                {eyebrow}
              </p>
            ) : null}
            <h2 id={titleId} className="text-[length:var(--type-h4)] font-semibold mt-0.5">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-line)] text-[color:var(--color-graphite)] hover:text-[color:var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)] cursor-pointer"
          >
            <CloseIcon className="ds-icon ds-icon-sm" />
          </button>
        </div>

        <div className="py-4 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
          {children}
        </div>

        {footer ? (
          <div className="flex justify-end gap-2 border-t border-[var(--color-line)] pt-3">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}

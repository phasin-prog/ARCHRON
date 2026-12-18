"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { AcademicSeal } from "@/lib/content/community/seals";
import { SealIcon } from "./seal-icon";
import { CloseIcon } from "@/components/icons";

interface SealNotificationProps {
  seal: AcademicSeal;
  onClose: () => void;
  onView: () => void;
}

export function SealNotification({ seal, onClose, onView }: SealNotificationProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const timer = setTimeout(onClose, 8000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!mounted || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed left-1/2 top-8 z-[var(--z-toast)] -translate-x-1/2"
      role="status"
      aria-live="polite"
      style={{
        animation: "seal-notif-in 300ms ease-out both",
      }}
    >
      <div className="flex items-center gap-4 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] px-6 py-4 ">
        <SealIcon seal={seal} size={40} />
        <div className="flex flex-col">
          <span className="text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80">
            ได้รับตราประทับวิชาการ
          </span>
          <span className="font-serif text-[length:var(--type-body-sm)] font-semibold text-[color:var(--color-ink)]">
            {seal.nameThai} - {seal.name}
          </span>
          <span className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">{seal.requirement}</span>
        </div>
        <button
          type="button"
          onClick={onView}
          className="ml-4 rounded-[var(--radius-md)] border border-[var(--color-line)] px-3 py-1.5 text-[length:var(--type-caption)] text-[color:var(--color-ink)] transition-colors hover:border-[var(--color-bronze-dark)] hover:text-[color:var(--color-bronze-dark)]"
        >
          ดูตรา
        </button>
        <button
          type="button"
          onClick={onClose}
          className="ml-2 inline-flex h-11 w-11 items-center justify-center text-[color:var(--color-graphite)] hover:text-[color:var(--color-ink)]"
          aria-label="ปิด"
        >
          <CloseIcon className="ds-icon ds-icon-sm" />
        </button>
      </div>
    </div>,
    document.body
  );
}

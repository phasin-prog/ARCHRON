"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SealGallery } from "./seal-gallery";
import { SealDetailModal } from "./seal-detail-modal";
import { SealIcon } from "./seal-icon";
import { CloseIcon } from "@/components/icons";
import { SEALS, type AcademicSeal } from "@/lib/content/community/seals";

export function SealProfileSection() {
  const [mounted, setMounted] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [selectedSeal, setSelectedSeal] = useState<AcademicSeal | null>(null);
  const earnedSealIds: string[] = []; // UI-only - no DB backing yet

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <section className="tpl-content mt-16">
        <h2 className="font-serif text-[length:var(--type-h3)] font-semibold text-[color:var(--color-ink)]">
          ตราประทับวิชาการ
        </h2>
        <div className="mt-4 flex items-center gap-4">
          {SEALS.slice(0, 5).map((seal) => (
            <SealIcon
              key={seal.id}
              seal={seal}
              size={32}
              isLocked={!earnedSealIds.includes(seal.id)}
            />
          ))}
          <span className="text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]">
            {earnedSealIds.length} ตราที่ได้รับ
          </span>
        </div>
        <button
          type="button"
          onClick={() => setShowGallery(true)}
          className="mt-4 rounded-[var(--radius-md)] border border-[var(--color-line)] px-4 py-2 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] transition-colors hover:border-[var(--color-bronze-dark)] hover:text-[color:var(--color-bronze-dark)]"
        >
          ดูตราทั้งหมด
        </button>
      </section>

      {showGallery && mounted && typeof document !== "undefined"
        ? createPortal(
            <div className="fixed inset-0 z-[var(--z-overlay)] flex items-center justify-center bg-[var(--color-ink)]/50 p-4 ">
              <div className="w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-paper)] p-6 sm:p-8 ">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="font-serif text-[length:var(--type-h3)] font-semibold text-[color:var(--color-ink)]">
                    ตราประทับวิชาการทั้งหมด
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowGallery(false)}
                    className="inline-flex h-11 w-11 items-center justify-center text-[color:var(--color-graphite)] hover:text-[color:var(--color-ink)]"
                    aria-label="ปิด"
                  >
                    <CloseIcon />
                  </button>
                </div>
                <SealGallery
                  earnedSealIds={earnedSealIds}
                  onSelectSeal={(seal) => setSelectedSeal(seal)}
                />
              </div>
            </div>,
            document.body
          )
        : null}

      <SealDetailModal
        seal={selectedSeal}
        onClose={() => setSelectedSeal(null)}
      />
    </>
  );
}

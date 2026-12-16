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
        <h2 className="font-heading text-2xl font-semibold text-text-heading">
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
          <span className="text-sm text-text-secondary">
            {earnedSealIds.length} ตราที่ได้รับ
          </span>
        </div>
        <button
          type="button"
          onClick={() => setShowGallery(true)}
          className="mt-4 rounded-lg border border-border px-4 py-2 text-sm text-text-heading transition-colors hover:border-accent hover:text-accent"
        >
          ดูตราทั้งหมด
        </button>
      </section>

      {showGallery && mounted && typeof document !== "undefined"
        ? createPortal(
            <div className="fixed inset-0 z-[var(--z-overlay)] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
              <div className="w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-xl border border-border bg-bg p-6 sm:p-8 shadow-2xl">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="font-heading text-2xl font-semibold text-text-heading">
                    ตราประทับวิชาการทั้งหมด
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowGallery(false)}
                    className="inline-flex h-11 w-11 items-center justify-center text-text-secondary hover:text-text-heading"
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

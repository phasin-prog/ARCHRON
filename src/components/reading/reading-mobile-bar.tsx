"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  CheckIcon,
  ConceptIcon,
  LinkIcon,
  ShareIcon,
} from "@/components/icons";
import { haptic } from "@/lib/mobile/feedback";

// ReadingMobileBar - แถบเครื่องมือล่างมือถือสำหรับหน้าอ่าน (≤ lg)
// แสดง 3 actions: คัดลอกลิงก์ · ดูในแผนที่ · แชร์ (Web Share API)
// หน้านี้ Tabbar ถูกซ่อนโดยเจตนา (เหลือแถบล่างเดียว) — เคารพ prefers-reduced-motion
export function ReadingMobileBar({ slug }: { slug: string }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard
      ?.writeText(window.location.href)
      .then(() => {
        haptic(12);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1500);
      })
      .catch(() => {});
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ url: window.location.href }).catch(() => {});
    } else {
      handleCopy();
    }
  };

  return (
    <>
      {/* Spacer so the last reading content is never hidden under the bar */}
      <div
        aria-hidden="true"
        className="h-[calc(60px+env(safe-area-inset-bottom,0px))] lg:hidden print:hidden"
      />
    <div
      role="toolbar"
      aria-label="เครื่องมือหน้าอ่าน"
      className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-center gap-1 border-t border-[var(--color-line)] bg-[var(--color-white)] px-2 pt-2 pb-[calc(8px+env(safe-area-inset-bottom,0px))] lg:hidden print:hidden"
    >
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "คัดลอกลิงก์แล้ว" : "คัดลอกลิงก์"}
        className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-md)] px-3 py-2 text-[length:var(--type-caption)] text-[color:var(--color-graphite)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-paper)] hover:text-[color:var(--color-bronze-dark)] active:scale-95 max-w-[160px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
      >
        {copied ? (
          <CheckIcon className="ds-icon ds-icon-sm" />
        ) : (
          <LinkIcon className="ds-icon ds-icon-sm" />
        )}
        <span className="hidden sm:inline" aria-live="polite" aria-atomic="true">{copied ? "คัดลอกแล้ว" : "คัดลอกลิงก์"}</span>
      </button>

      <button
        type="button"
        onClick={() => router.push(`/constellation?focus=${slug}`)}
        aria-label="ดูในแผนที่ความสัมพันธ์"
        className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-md)] px-3 py-2 text-[length:var(--type-caption)] text-[color:var(--color-graphite)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-paper)] hover:text-[color:var(--color-bronze-dark)] active:scale-95 max-w-[160px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
      >
        <ConceptIcon className="ds-icon ds-icon-sm" />
        <span className="hidden sm:inline">แผนที่</span>
      </button>

      <button
        type="button"
        onClick={handleShare}
        aria-label="แชร์"
        className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-md)] px-3 py-2 text-[length:var(--type-caption)] text-[color:var(--color-graphite)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-paper)] hover:text-[color:var(--color-bronze-dark)] active:scale-95 max-w-[160px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
      >
        <ShareIcon className="ds-icon ds-icon-sm" />
        <span className="hidden sm:inline">แชร์</span>
      </button>
    </div>
    </>
  );
}
"use client";

import React from "react";
import { ExternalLinkIcon } from "@/components/icons";

export interface CitationNoteProps {
  id: string | number;
  number: number;
  text: string;
  sourceUrl?: string;
}

export function CitationNote({
  id,
  number,
  text,
  sourceUrl,
}: CitationNoteProps) {
  return (
    <div
      id={`ref-${id}`}
      className="group relative flex items-start gap-3 p-3 rounded-[var(--radius-md)] border border-[var(--color-line)]/60 bg-[var(--color-white)]/60 hover:bg-[var(--color-white)] hover:border-[var(--color-line)] transition-all text-[length:var(--type-caption)] sm:text-[length:var(--type-body-sm)] my-2 scroll-mt-24 shadow-2xs"
    >
      {/* Footnote Number Badge */}
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-bronze-dark)]/10 text-[color:var(--color-bronze-dark)] font-mono font-semibold text-[length:var(--type-caption)] shrink-0 select-none border border-[var(--color-bronze-dark)]/20">
        {number}
      </span>

      {/* Note Content */}
      <div className="flex-1 text-[color:var(--color-ink)] leading-ds-body-sm pt-0.5">
        <span>{text}</span>

        {/* Source URL Link */}
        {sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 ml-2 text-[color:var(--color-bronze-dark)] hover:underline font-medium break-all"
            title="เปิดแหล่งอ้างอิงภายนอก"
          >
            <span>แหล่งอ้างอิง</span>
            <ExternalLinkIcon className="ds-icon ds-icon-xs inline shrink-0" />
          </a>
        )}

        {/* Anchor Back-link to #cite-[id] */}
        <a
          href={`#cite-${id}`}
          className="inline-flex items-center justify-center ml-2 px-1.5 py-0.5 rounded text-[length:var(--type-micro)] font-mono font-semibold text-[color:var(--color-bronze-dark)]/70 hover:text-[color:var(--color-bronze-dark)] hover:bg-[var(--color-bronze-dark)]/10 transition-colors select-none"
          title="กลับไปยังจุดอ้างอิงในเนื้อหา"
          aria-label={`กลับไปยังจุดอ้างอิงที่ ${number}`}
        >
          ↩
        </a>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { SymbolIcon, SymbolismIcon, ArrowRightIcon } from "@/components/icons";

export interface SymbolCardProps {
  slug: string;
  nameTh: string;
  nameEn?: string;
  archetype?: string;
  shortMeaning: string;
}

export function SymbolCard({
  slug,
  nameTh,
  nameEn,
  archetype,
  shortMeaning,
}: SymbolCardProps) {
  return (
    <div className="my-5">
      <Link
        href={`/concepts/${slug}`}
        className="group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-bronze)]/30 bg-[var(--color-white)]/80 p-5 transition-all duration-300 hover:border-[var(--color-bronze)] "
      >
        {/* Subtle Ambient Gold Glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[var(--color-bronze)]/10 blur-2xl transition-all duration-500 group-hover:scale-125 group-hover:bg-[var(--color-bronze)]/20"
        />

        <div>
          {/* Header Row */}
          <div className="flex items-start justify-between gap-3 relative z-10">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-[var(--radius-md)] bg-[var(--color-bronze)]/15 text-[color:var(--color-bronze-dark)] border border-[var(--color-bronze)]/30 transition-transform duration-300 group-hover:scale-110 shrink-0 shadow-2xs">
                <SymbolIcon className="ds-icon text-[#B89A63]" />
              </span>
              <div>
                <h4 className="font-serif text-[length:var(--type-body)] md:text-[length:var(--type-body-lg)] font-semibold text-[color:var(--color-ink)] group-hover:text-[#B89A63] transition-colors flex items-center gap-1.5">
                  <span>{nameTh}</span>
                </h4>
                {nameEn && (
                  <p className="text-[length:var(--type-caption)] font-serif text-[color:var(--color-graphite)] italic mt-0.5">
                    {nameEn}
                  </p>
                )}
              </div>
            </div>

            {archetype && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[length:var(--type-caption)] font-medium bg-[var(--color-bronze)]/15 text-[color:var(--color-bronze-dark)] text-[#8E7343] dark:text-[#D4B050] border border-[var(--color-bronze)]/30 shrink-0">
                <SymbolismIcon className="ds-icon ds-icon-xs inline-block" />
                <span>{archetype}</span>
              </span>
            )}
          </div>

          {/* Short Meaning */}
          <div className="mt-3.5 relative z-10">
            <p className="text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] leading-ds-body">
              {shortMeaning}
            </p>
          </div>
        </div>

        {/* Footer Link */}
        <div className="mt-4 pt-3 border-t border-[var(--color-bronze)]/20 flex items-center justify-between text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite)] group-hover:text-[color:var(--color-ink)] transition-colors relative z-10">
          <span className="text-[color:var(--color-graphite)]/90">สัญลักษณ์วิทยาเชิงลึกและจิตวิทยาวิเคราะห์</span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#8E7343] dark:text-[#D4B050] group-hover:underline">
            <span>สำรวจสัญลักษณ์</span>
            <ArrowRightIcon className="ds-icon ds-icon-xs transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </div>
  );
}

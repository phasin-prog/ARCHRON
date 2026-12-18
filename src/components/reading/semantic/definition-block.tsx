"use client";

import React from "react";
import { TermIcon } from "@/components/icons";

export interface DefinitionBlockProps {
  term: string;
  phonetic?: string;
  etymology?: string;
  definition: string;
  category?: string;
}

export function DefinitionBlock({
  term,
  phonetic,
  etymology,
  definition,
  category,
}: DefinitionBlockProps) {
  return (
    <div className="my-6 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--color-bronze-dark)]/15 pb-3">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 font-serif text-[length:var(--type-body-lg)] text-[color:var(--color-ink)] font-semibold">
            <TermIcon className="ds-icon ds-icon-sm text-[color:var(--color-bronze-dark)] inline-block shrink-0" />
            <span>{term}</span>
          </span>
          {phonetic && (
            <span className="text-[length:var(--type-body-sm)] font-mono text-[color:var(--color-graphite)] italic">
              /{phonetic}/
            </span>
          )}
        </div>

        {category && (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[length:var(--type-caption)] font-medium bg-[var(--color-bronze-dark)]/10 text-[color:var(--color-bronze-dark)] border border-[var(--color-bronze-dark)]/20">
            {category}
          </span>
        )}
      </div>

      {/* Etymology Pill */}
      {etymology && (
        <div className="mt-3">
          <span className="inline-flex items-center gap-1.5 text-[length:var(--type-caption)] bg-[var(--color-white)] border border-[var(--color-line)] px-2.5 py-1 rounded-[var(--radius-md)] text-[color:var(--color-graphite)] font-mono shadow-2xs">
            <span className="font-semibold text-[color:var(--color-ink)]">รากศัพท์:</span>
            <span>{etymology}</span>
          </span>
        </div>
      )}

      {/* Definition Body */}
      <div className="mt-3 text-[length:var(--type-body-sm)] md:text-[length:var(--type-body)] text-[color:var(--color-ink)] leading-ds-body-sm font-serif">
        {definition}
      </div>
    </div>
  );
}

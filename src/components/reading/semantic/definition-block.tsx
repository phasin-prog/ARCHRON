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
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-accent/15 pb-3">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 font-serif text-lg text-text-heading font-semibold">
            <TermIcon className="ds-icon ds-icon-sm text-accent inline-block shrink-0" />
            <span>{term}</span>
          </span>
          {phonetic && (
            <span className="text-sm font-mono text-text-secondary italic">
              /{phonetic}/
            </span>
          )}
        </div>

        {category && (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20">
            {category}
          </span>
        )}
      </div>

      {/* Etymology Pill */}
      {etymology && (
        <div className="mt-3">
          <span className="inline-flex items-center gap-1.5 text-xs bg-bg-card border border-border px-2.5 py-1 rounded-md text-text-secondary font-mono shadow-2xs">
            <span className="font-semibold text-text-body">รากศัพท์:</span>
            <span>{etymology}</span>
          </span>
        </div>
      )}

      {/* Definition Body */}
      <div className="mt-3 text-sm md:text-base text-text-body leading-ds-body-sm font-body">
        {definition}
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { PersonIcon, CalendarIcon } from "@/components/icons";

export interface TimelineItem {
  year: string | number;
  title: string;
  description: string;
  thinker?: string;
}

export interface InteractiveTimelineProps {
  items: TimelineItem[];
}

export function InteractiveTimeline({ items = [] }: InteractiveTimelineProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="my-8">
      <div className="relative border-l-2 border-[var(--color-bronze-dark)]/30 ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-6 sm:space-y-8">
        {items.map((item, idx) => {
          const isActive = activeIdx === idx;
          return (
            <div
              key={`${item.year}-${idx}`}
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
              onClick={() => setActiveIdx(isActive ? null : idx)}
              className={`group relative transition-all duration-300 rounded-[var(--radius-lg)] p-4 -ml-2 sm:-ml-4 border cursor-pointer ${
                isActive
                  ? "bg-[var(--color-paper)]/70 border-[var(--color-bronze-dark)]/40 "
                  : "bg-transparent border-transparent hover:bg-[var(--color-white)]/60 hover:border-[var(--color-line)]/60"
              }`}
            >
              {/* Glowing Circular Node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] sm:-left-[39px] top-4 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 z-10 ${
                  isActive
                    ? "scale-125 border-[var(--color-bronze-dark)] bg-[var(--color-bronze-dark)] "
                    : "border-[var(--color-bronze-dark)] bg-[var(--color-white)] group-hover:scale-125 group-hover:border-[var(--color-bronze-dark)] group-hover:bg-[var(--color-bronze-dark)] "
                }`}
              />

              {/* Header Row: Year & Thinker */}
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[length:var(--type-caption)] font-mono font-semibold text-[color:var(--color-bronze-dark)] bg-[var(--color-bronze-dark)]/10 px-2.5 py-0.5 rounded border border-[var(--color-bronze-dark)]/20">
                  <CalendarIcon className="ds-icon ds-icon-xs" />
                  <span>{item.year}</span>
                </span>

                {item.thinker && (
                  <span className="inline-flex items-center gap-1 text-[length:var(--type-caption)] text-[color:var(--color-graphite)] bg-[var(--color-paper)] px-2.5 py-0.5 rounded border border-[var(--color-line)]/80">
                    <PersonIcon className="ds-icon ds-icon-xs text-[color:var(--color-bronze-dark)]" />
                    <span className="font-medium text-[color:var(--color-ink)]">{item.thinker}</span>
                  </span>
                )}
              </div>

              {/* Title */}
              <h5 className="font-serif text-[length:var(--type-body)] md:text-[length:var(--type-body-lg)] font-semibold text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)] transition-colors leading-ds-caption">
                {item.title}
              </h5>

              {/* Description */}
              <p className="text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] mt-1.5 leading-ds-body">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

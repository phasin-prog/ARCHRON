"use client";

import React from "react";
import Link from "next/link";
import { PersonIcon, SchoolIcon, ArrowRightIcon } from "@/components/icons";

export interface ThinkerCardProps {
  slug?: string;
  name?: string;
  nameTh?: string;
  nameEn?: string;
  role?: string;
  school?: string;
  period?: string;
  summary?: string;
}

export function ThinkerCard({
  slug,
  name,
  nameTh,
  nameEn,
  role,
  school,
  period,
  summary,
}: ThinkerCardProps) {
  const displayName = name || nameTh || nameEn || slug || "";
  const schoolName = school || role || "";
  const linkSlug = slug || displayName.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9\-]/g, "");

  return (
    <div className="my-4">
      <Link
        href={`/thinkers/${linkSlug}`}
        className="group relative flex flex-col justify-between bg-[var(--color-white)] border border-[var(--color-line)] rounded-[var(--radius-lg)] p-4 transition-all duration-300 hover:border-[var(--color-bronze-dark)]/60 hover:-translate-y-0.5  "
      >
        <div>
          {/* Header Row */}
          <div className="flex items-start justify-between gap-3 mb-2.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-[var(--radius-md)] bg-[var(--color-bronze-dark)]/10 text-[color:var(--color-bronze-dark)] border border-[var(--color-bronze-dark)]/20 transition-transform duration-300 group-hover:scale-105 shrink-0">
                <PersonIcon className="ds-icon" />
              </span>
              <div>
                <h4 className="font-serif text-[length:var(--type-body)] md:text-[length:var(--type-body-lg)] font-semibold text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)] transition-colors">
                  {displayName}
                </h4>
                {nameEn && nameEn !== displayName && (
                  <p className="text-[length:var(--type-caption)] font-serif text-[color:var(--color-graphite)] italic mt-0.5">
                    {nameEn}
                  </p>
                )}
              </div>
            </div>

            {schoolName && (
              <span className="inline-flex items-center gap-1 text-[length:var(--type-caption)] bg-[var(--color-bronze-dark)]/10 text-[color:var(--color-bronze-dark)] px-2.5 py-0.5 rounded-full font-medium border border-[var(--color-bronze-dark)]/20 shrink-0">
                <SchoolIcon className="ds-icon ds-icon-xs" />
                <span>{schoolName}</span>
              </span>
            )}
          </div>

          {/* Period / Chronology */}
          {period && (
            <div className="text-[length:var(--type-caption)] font-mono text-[color:var(--color-graphite)]/90 mt-1 mb-2">
              ช่วงเวลา: <span className="font-medium text-[color:var(--color-ink)]">{period}</span>
            </div>
          )}

          {/* Summary Snippet */}
          {summary && (
            <p className="text-[length:var(--type-body-sm)] text-[color:var(--color-ink)]/90 mt-2 line-clamp-3 leading-ds-body">
              {summary}
            </p>
          )}
        </div>

        {/* Footer CTA */}
        <div className="mt-3 pt-3 border-t border-[var(--color-line)]/60 flex items-center justify-between text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite)] group-hover:text-[color:var(--color-bronze-dark)] transition-colors">
          <span>สำรวจแนวคิดและผลงาน</span>
          <span className="inline-flex items-center gap-1 text-[color:var(--color-bronze-dark)] font-semibold">
            <span>อ่านเพิ่มเติม</span>
            <ArrowRightIcon className="ds-icon ds-icon-xs transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </div>
  );
}

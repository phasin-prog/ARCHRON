"use client";

import type { ReadingSetItem } from "@/lib/content/core/seeds/reading-sets";
import { difficultyMeta } from "@/lib/content/core/cosmology";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowRightIcon,
  BookIcon,
  LevelBadgeIcon,
  ReadingSetBadgeIcon,
  ScholarIcon,
} from "@/components/icons";

export function ReadingSetCard({ set }: { set: ReadingSetItem }) {
  const accent = "var(--color-bronze-dark)"; // Sapientia Gold
  const diffMeta = difficultyMeta(set.difficulty ?? "beginner");

  return (
    <article className="archron-card relative overflow-hidden p-6 md:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[var(--color-bronze-dark)]/45 border-t-2"
      style={{ borderTopColor: accent } as React.CSSProperties}
    >

      <div className="space-y-4">
        {/* หัวเรื่องของเซ็ต */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80 mr-1">
                {set.framework}
              </span>
              <span
                className="rounded-full px-2 py-0.5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80 flex items-center gap-1"
                style={{
                  color: diffMeta.accent,
                  backgroundColor: `${diffMeta.accent}14`,
                  borderColor: `${diffMeta.accent}33`,
                  borderWidth: "1px",
                }}
              >
                {diffMeta.icon === "auto_stories" ? (
                  <BookIcon className="ds-icon ds-icon-xs" />
                ) : diffMeta.icon === "school" ? (
                  <ScholarIcon className="ds-icon ds-icon-xs" />
                ) : (
                  <LevelBadgeIcon className="ds-icon ds-icon-xs" />
                )}
                {set.difficulty === "beginner"
                  ? "ระดับเริ่มต้น"
                  : set.difficulty === "intermediate"
                    ? "ระดับกลาง"
                    : "ระดับสูง"}
              </span>
            </div>
            <h2 className="font-serif text-[length:var(--type-h3)] font-semibold text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
              {set.title}
            </h2>
          </div>

          {/* 3D ICON GRID */}
          <span
            className="inline-flex items-center justify-center w-11 h-11 flex-none border border-[var(--color-line)]/40 rounded-[0.9rem_0.3rem] bg-[var(--color-white)] shrink-0 scale-100"
            style={{ borderColor: `color-mix(in srgb, ${accent} 26%, var(--color-line))` }}
          >
            <ReadingSetBadgeIcon className="ds-icon ds-icon-lg text-[color:var(--color-bronze-dark)]" />
          </span>
        </div>

        {set.shortDescription && (
          <p className="text-[length:var(--type-body-sm)] leading-ds-body text-[color:var(--color-ink)]/85">
            {set.shortDescription}
          </p>
        )}

        {/* เส้นทางการอ่านแบบเชื่อมโยง (Timeline Steps) */}
        <div className="py-4 border-t border-b border-[var(--color-line)]/20 space-y-3">
          <p className="text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80">
            รายการอ่านตามลำดับ ({set.steps.length} ขั้นตอน):
          </p>
          <div className="flex flex-col gap-4 pl-2 md:flex-row md:items-center md:gap-2 md:pl-0">
            {set.steps.map((step, idx) => {
              const isLast = idx === set.steps.length - 1;
              return (
                <div key={step.slug} className="flex flex-col items-start md:flex-row md:items-center min-w-0 w-full md:w-auto flex-1">
                  <Link
                    href={
                      step.type === "person"
                        ? `/thinkers/${step.slug}`
                        : step.type === "article"
                          ? `/articles/${step.slug}`
                          : `/concepts/${step.slug}`
                    }
                    className="w-full flex items-center gap-2.5 rounded border border-[var(--color-line)]/30 bg-[var(--color-ink)]/[0.01] px-3 py-2 text-[length:var(--type-caption)] text-[color:var(--color-ink)] hover:border-[var(--color-bronze-dark)]/45 hover:text-[color:var(--color-bronze-dark)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-paper)]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-bronze-dark)]/15 text-[length:var(--type-micro)] font-semibold text-[color:var(--color-bronze-dark)] font-mono">
                      {idx + 1}
                    </span>
                    <span className="truncate flex-1 font-medium">{step.title}</span>
                  </Link>

                  {!isLast && (
                    <div className="flex justify-center w-5 mt-1.5 mb-1.5 md:mt-0 md:mb-0 md:w-auto md:mx-2 text-[color:var(--color-graphite)]/40 shrink-0">
                      {/* ลูกศรชี้ลงในมือถือ และชี้ขวาในเดสก์ท็อป */}
                      <span className="inline-flex items-center justify-center w-4 h-4 md:hidden" aria-hidden="true">↓</span>
                      <ArrowRightIcon className="ds-icon ds-icon-sm hidden md:inline" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {set.bodyMarkdown && (
          <div className="markdown-body prose prose-invert max-w-none text-[length:var(--type-caption)] text-[color:var(--color-ink)]/80 leading-ds-body-sm pt-2">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {set.bodyMarkdown}
            </ReactMarkdown>
          </div>
        )}

        <Link
          href={`/reading-sets/${set.slug}`}
          className="inline-flex items-center gap-1.5 text-[length:var(--type-caption)] font-semibold text-[color:var(--color-bronze-dark)]/80 hover:text-[color:var(--color-bronze-dark)] transition-colors mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-paper)] rounded"
        >
          ดูรายละเอียดซีรีส์
          <ArrowRightIcon className="ds-icon ds-icon-xs" />
        </Link>
      </div>
    </article>
  );
}

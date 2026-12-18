"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookIcon, ArrowRightIcon } from "@/components/icons";

export interface BookPreviewProps {
  slug: string;
  titleTh: string;
  titleEn?: string;
  author: string;
  year?: string | number;
  coverUrl?: string;
  summary?: string;
}

export function BookPreview({
  slug,
  titleTh,
  titleEn,
  author,
  year,
  coverUrl,
  summary,
}: BookPreviewProps) {
  const [imgError, setImgError] = useState(false);
  const showCover = Boolean(coverUrl && !imgError);

  return (
    <div className="my-6">
      <Link
        href={`/books/${slug}`}
        className="group relative flex flex-col sm:flex-row items-stretch sm:items-start gap-4 sm:gap-5 p-5 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] transition-all duration-300 hover:border-[var(--color-bronze-dark)]/60 "
      >
        {/* Book Cover / Icon Placeholder */}
        <div className="shrink-0 flex sm:block justify-center">
          {showCover ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={coverUrl}
              alt={titleTh}
              onError={() => setImgError(true)}
              className="w-24 sm:w-28 h-36 sm:h-40 object-cover rounded-[var(--radius-md)] border border-[var(--color-line)]  transition-transform duration-300 group-hover:scale-102"
            />
          ) : (
            <div className="w-24 sm:w-28 h-36 sm:h-40 rounded-[var(--radius-md)] border border-[var(--color-line)]/80 bg-[linear-gradient(135deg,var(--color-paper)_0%,var(--color-white)_100%)] flex flex-col items-center justify-center p-3 text-center shadow-2xs transition-transform duration-300 group-hover:scale-102">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-bronze-dark)]/10 text-[color:var(--color-bronze-dark)] mb-2">
                <BookIcon className="ds-icon" />
              </span>
              <span className="font-serif text-[length:var(--type-micro)] font-semibold text-[color:var(--color-ink)] line-clamp-3">
                {titleTh}
              </span>
            </div>
          )}
        </div>

        {/* Book Info Column */}
        <div className="flex-1 flex flex-col justify-between min-h-[9rem]">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="font-serif text-[length:var(--type-body)] md:text-[length:var(--type-body-lg)] font-semibold text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)] transition-colors leading-ds-h4">
                  {titleTh}
                </h4>
                {titleEn && (
                  <p className="text-[length:var(--type-caption)] font-serif text-[color:var(--color-graphite)] italic mt-0.5">
                    {titleEn}
                  </p>
                )}
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[length:var(--type-micro)] font-medium bg-[var(--color-bronze-dark)]/10 text-[color:var(--color-bronze-dark)] border border-[var(--color-bronze-dark)]/20 shrink-0">
                หนังสือ / ตำรา
              </span>
            </div>

            <div className="text-[length:var(--type-caption)] sm:text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)] mt-2 flex items-center gap-1.5">
              <span>โดย</span>
              <span className="text-[color:var(--color-ink)] font-semibold">{author}</span>
              {year && <span className="text-[color:var(--color-graphite)]/80 font-mono">({year})</span>}
            </div>

            {summary && (
              <p className="text-[length:var(--type-body-sm)] text-[color:var(--color-ink)]/90 mt-2.5 line-clamp-2 leading-ds-body">
                {summary}
              </p>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-[var(--color-line)]/60 flex items-center justify-between text-[length:var(--type-caption)]">
            <span className="text-[color:var(--color-graphite)]">อ่านบทวิเคราะห์และสรุปสาระสำคัญ</span>
            <span className="inline-flex items-center gap-1 font-semibold text-[color:var(--color-bronze-dark)] group-hover:underline">
              <span>ดูรายละเอียดหนังสือ</span>
              <ArrowRightIcon className="ds-icon ds-icon-xs transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useMemo, type ComponentType, memo } from "react";
import { ContextMenu, type ContextMenuItem } from "@/components/context-menu";
import type { ConceptRegistryItem } from "@/lib/content/core/registry";
import {
  ConceptIcon,
  PersonIcon,
  BookIcon,
  SchoolIcon,
  SymbolIcon,
  TermIcon,
  ArrowRightIcon,
} from "@/components/icons";
import { NODE_TYPE_COLOR } from "@/lib/content/reading/graph";
import { ViewBadge } from "@/components/view-badge";

const NODE_LABEL: Record<string, string> = {
  concept: "แนวคิด",
  person: "นักคิด",
  book: "หนังสือ / งานเขียน",
  school: "สำนักคิด",
  symbol: "สัญลักษณ์",
  term: "คำศัพท์",
};

const NODE_ICON: Record<string, ComponentType<{ className?: string }>> = {
  concept: ConceptIcon,
  person: PersonIcon,
  book: BookIcon,
  school: SchoolIcon,
  symbol: SymbolIcon,
  term: TermIcon,
};

const ConceptCardInner = function ConceptCard({ c, hasRealContent = false }: { c: ConceptRegistryItem; hasRealContent?: boolean }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const Icon = NODE_ICON[c.nodeType];
  const accent = NODE_TYPE_COLOR[c.nodeType] ?? "var(--color-bronze-dark)";
  const href = `/concepts/${c.slug}`;

  const items: ContextMenuItem[] = useMemo(() => [
    { label: "เปิดหน้าเต็ม", icon: "open_in_full", onSelect: () => router.push(href) },
    {
      label: "ดูในแผนที่ความสัมพันธ์",
      icon: "hub",
      onSelect: () => router.push(`/constellation?focus=${c.slug}`),
    },
    {
      label: "คัดลอกลิงก์",
      icon: "link",
      onSelect: () => {
        const url = `${window.location.origin}${href}`;
        navigator.clipboard
          ?.writeText(url)
          .then(() => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
          })
          .catch(() => {});
      },
    },
  ], [router, href, c.slug]);

  return (
    <ContextMenu items={items} className="relative">
      <Link
        href={href}
        className={`group relative flex min-h-[240px] flex-col overflow-hidden rounded-[var(--radius-md)] border p-6 transition-all duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)] focus-visible:outline-none ${
          hasRealContent
            ? "border-[color-mix(in_srgb,var(--color-line)_35%,transparent)] bg-[linear-gradient(175deg,var(--color-white)_0%,var(--color-white)_100%)]"
            : "border-dashed border-[var(--color-line)]/30 bg-[var(--color-white)]/30 opacity-70 hover:opacity-90 hover:border-[var(--color-line)]/50"
        }`}
        style={{
          boxShadow: hasRealContent
            ? `0 2px 16px -4px rgba(0,0,0,0.5), inset 0 1px 2px color-mix(in srgb, ${accent} 6%, transparent)`
            : `inset 0 1px 2px rgba(0,0,0,0.1)`,
        } as React.CSSProperties}
      >
        {hasRealContent && (
          <span
            aria-hidden
            className="absolute -right-3 -top-3 h-20 w-20 rounded-full opacity-[0.04] blur-2xl transition-opacity duration-700 group-hover:opacity-[0.09]"
            style={{ backgroundColor: accent }}
          />
        )}

        <span
          aria-hidden
          className="absolute right-4 top-4"
        >
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full rounded-full opacity-30"
              style={{ backgroundColor: accent, animation: hasRealContent ? "concept-pulse 3s ease-in-out infinite" : "none" }}
            />
            <span
              className="relative inline-flex h-2 w-2 rounded-full"
              style={{ backgroundColor: accent }}
            />
          </span>
        </span>

        {!hasRealContent && (
          <span className="absolute left-4 top-4 rounded-full border border-dashed border-[var(--color-line)]/30 bg-[var(--color-white)]/60 px-2.5 py-0.5 text-[length:var(--type-micro)] font-medium leading-ds-caption text-[color:var(--color-graphite)]/45">
            โครงร่าง
          </span>
        )}

        <div className="mb-4 flex justify-center pt-2">
          <span
            className="inline-flex items-center justify-center rounded-[var(--radius-lg)] border transition-all duration-300 group-hover:scale-105"
            style={{
              width: "3.5rem",
              height: "3.5rem",
              borderColor: `color-mix(in srgb, ${accent} ${hasRealContent ? "20%" : "12%"}, var(--color-line))`,
              background: hasRealContent
                ? `linear-gradient(165deg, color-mix(in srgb, ${accent} 10%, var(--color-white)) 0%, color-mix(in srgb, ${accent} 3%, var(--color-white)) 100%)`
                : "var(--color-white)",
              boxShadow: hasRealContent
                ? `inset 0 1px 2px color-mix(in srgb, ${accent} 8%, transparent), 0 2px 8px rgba(0,0,0,0.2)`
                : "inset 0 1px 1px rgba(0,0,0,0.1)",
              color: hasRealContent ? accent : `color-mix(in srgb, ${accent} 40%, var(--color-graphite))`,
            } as React.CSSProperties}
          >
            {Icon ? (
              <Icon className="h-7 w-7 transition-colors duration-300" />
            ) : null}
          </span>
        </div>

        <div className="flex flex-col items-center text-center flex-1">
          <span
            className="mb-1 inline-block rounded-full px-2 py-0.5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80 transition-colors duration-300"
            style={{
              color: hasRealContent ? accent : `color-mix(in srgb, ${accent} 50%, var(--color-graphite))`,
              backgroundColor: `color-mix(in srgb, ${accent} ${hasRealContent ? "10%" : "5%"}, transparent)`,
            }}
          >
            {NODE_LABEL[c.nodeType] ?? c.nodeType}
          </span>

          <h2
            className={`font-serif font-semibold leading-ds-heading transition-colors duration-300 ${
              hasRealContent
                ? "text-[length:var(--type-body-lg)] text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]"
                : "text-[length:var(--type-body-lg)] text-[color:var(--color-graphite)]/60"
            }`}
          >
            {c.title}
          </h2>

          {c.thaiTitle ? (
            <p className={`mt-0.5 text-[length:var(--type-caption)] font-medium ${hasRealContent ? "text-[color:var(--color-graphite)]/60" : "text-[color:var(--color-graphite)]/35"}`}>
              {c.thaiTitle}
            </p>
          ) : null}
        </div>

        {c.description ? (
          <p
            className={`mt-4 flex-1 text-[length:var(--type-body-sm)] leading-ds-body line-clamp-3 ${
              hasRealContent ? "text-[color:var(--color-ink)]/70" : "text-[color:var(--color-graphite)]/40"
            }`}
          >
            {c.description}
          </p>
        ) : (
          <div className="mt-4 flex-1" />
        )}

        <div className={`mt-4 flex items-center justify-between border-t pt-3.5 ${hasRealContent ? "border-[var(--color-line)]/15" : "border-dashed border-[var(--color-line)]/15"}`}>
          <span
            className="flex items-center gap-1 text-[length:var(--type-caption)] font-semibold transition-all duration-300 group-hover:gap-2"
            style={{ color: hasRealContent ? accent : `color-mix(in srgb, ${accent} 50%, var(--color-graphite))` }}
          >
            {hasRealContent ? "สำรวจ" : "เปิดดู"}
            <ArrowRightIcon className="ds-icon ds-icon-xs shrink-0" aria-hidden="true" />
          </span>
          <ViewBadge slug={c.slug} />
        </div>
      </Link>
      {copied ? (
        <span className="pointer-events-none absolute right-3 top-3 rounded bg-[var(--color-bronze-dark)] px-2 py-0.5 text-[length:var(--type-micro)] font-medium text-[color:var(--color-paper)]">
          คัดลอกแล้ว
        </span>
      ) : null}
    </ContextMenu>
  );
};

export const ConceptCard = memo(ConceptCardInner);

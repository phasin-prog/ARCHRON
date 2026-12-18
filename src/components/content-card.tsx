import type { ComponentType } from "react";
import Link from "next/link";
import { getConceptBySlug, conceptTitle } from "@/lib/content/core/registry";
import { registryNodeHref } from "@/lib/content/routing";
import type { RelationType } from "@/types/content";
import {
  ConceptIcon,
  PersonIcon,
  BookIcon,
  SchoolIcon,
  SymbolIcon,
  TermIcon,
  SourceRefIcon,
  ArrowRightIcon,
} from "@/components/icons";

export type CardVariant =
  | "concept"
  | "person"
  | "book"
  | "school"
  | "symbol"
  | "term"
  | "source";

const VARIANT_ICON: Record<CardVariant, ComponentType<{ className?: string }>> = {
  concept: ConceptIcon,
  person: PersonIcon,
  book: BookIcon,
  school: SchoolIcon,
  symbol: SymbolIcon,
  term: TermIcon,
  source: SourceRefIcon,
};

const VARIANT_LABEL: Record<CardVariant, string> = {
  concept: "แนวคิด",
  person: "นักปราชญ์",
  book: "หนังสือ",
  school: "สำนักคิด",
  symbol: "สัญลักษณ์",
  term: "นิยามศัพท์",
  source: "แหล่งอ้างอิง",
};

const RELATION_LABEL: Record<RelationType, string> = {
  prerequisite: "ควรอ่านก่อน",
  related: "เกี่ยวข้องโดยตรง",
  "contrasts-with": "เปรียบเทียบ / ต่าง",
  "part-of": "เป็นส่วนหนึ่งของ",
  "source-of": "แหล่งที่มา",
  "used-in": "ถูกใช้ใน",
  "influenced-by": "ได้รับอิทธิพลจาก",
};

function variantFromNodeType(nodeType: string): CardVariant {
  if (nodeType in VARIANT_ICON) return nodeType as CardVariant;
  return "concept";
}

function fallbackHref(variant: CardVariant, slug: string): string {
  switch (variant) {
    case "person":
      return `/thinkers/${slug}`;
    case "book":
      return `/books/${slug}`;
    case "school":
      return `/schools/${slug}`;
    case "source":
      return "/sources";
    default:
      return `/concepts/${slug}`;
  }
}

type ContentCardProps = {
  slug: string;
  variant?: CardVariant;
  relationType?: RelationType;
  reason?: string;
  className?: string;
  stagger?: number;
};

/**
 * Unified Design Bible v1.0 ContentCard (1px line, 6px radius, zero shadow/effects).
 */
export function ContentCard({
  slug,
  variant,
  relationType,
  reason,
  className = "",
}: ContentCardProps) {
  const item = getConceptBySlug(slug);
  const v = variant ?? (item ? variantFromNodeType(item.nodeType) : "concept");
  const Icon = VARIANT_ICON[v];
  const href = item ? registryNodeHref(item.nodeType, slug) : fallbackHref(v, slug);
  const title = item?.thaiTitle ?? item?.title ?? conceptTitle(slug) ?? slug;
  const typeLabel = VARIANT_LABEL[v];

  const shortReason = reason && reason.length > 120 ? reason.slice(0, 117) + "…" : reason;

  return (
    <Link
      href={href}
      className={`group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] ${className}`}
    >
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="ds-num ds-icon-label rounded-[var(--radius-sm)] border border-[var(--color-line)] bg-[var(--color-paper)] px-2 py-0.5 text-[length:var(--type-micro)] font-medium leading-ds-caption text-[color:var(--color-graphite)]">
            <Icon className="ds-icon ds-icon-xs text-[color:var(--color-bronze-dark)]" />
            {typeLabel}
          </span>
          <ArrowRightIcon className="ds-icon ds-icon-sm text-[color:var(--color-stone)] transition-colors group-hover:text-[color:var(--color-bronze-dark)]" />
        </div>

        <h3 className="ds-balance font-serif text-[length:var(--type-body-lg)] font-semibold leading-ds-h3 text-[color:var(--color-ink)] break-words group-hover:text-[color:var(--color-bronze-dark)]">
          {title}
        </h3>
      </div>

      {(relationType || shortReason) && (
        <div className="mt-4 border-t border-[var(--color-line)] pt-3">
          {relationType && (
            <span className="ds-num mb-1.5 inline-flex items-center rounded-[var(--radius-sm)] border border-[var(--color-bronze)] px-2 py-0.5 text-[length:var(--type-micro)] font-medium text-[color:var(--color-bronze-dark)]">
              {RELATION_LABEL[relationType]}
            </span>
          )}
          {shortReason && (
            <p className="text-[length:var(--type-caption)] leading-ds-body-sm text-[color:var(--color-graphite)] line-clamp-2">
              {shortReason}
            </p>
          )}
        </div>
      )}
    </Link>
  );
}

type ContentCardListProps = {
  items: {
    slug: string;
    relationType?: RelationType;
    reason?: string;
  }[];
  className?: string;
};

export function ContentCardList({ items, className = "" }: ContentCardListProps) {
  return (
    <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {items.map((item) => (
        <ContentCard
          key={item.slug}
          slug={item.slug}
          relationType={item.relationType}
          reason={item.reason}
        />
      ))}
    </div>
  );
}

"use client";

import { memo, useMemo, useState } from "react";
import type { SourceItem } from "@/types/content";
import { SearchIcon, CloseIcon, PrimarySourceIcon, SecondarySourceIcon, InterpretationIcon } from "@/components/icons";
import { useDebounce } from "@/lib/hooks/use-debounce";

interface SourceItemWithId extends SourceItem {
  id: string;
}

const TYPE_LABEL: Record<string, string> = {
  "primary-source": "แหล่งต้นทาง",
  "secondary-source": "งานอธิบาย",
  "editorial-interpretation": "การตีความของกองบรรณาธิการ",
};

const TYPE_ACCENT: Record<string, string> = {
  "primary-source": "var(--color-bronze)",
  "secondary-source": "var(--color-domain-psychology)",
  "editorial-interpretation": "var(--color-domain-anthropology)",
};

const TYPE_ICON: Record<string, React.ComponentType<{ className?: string }>> = {
  "primary-source": PrimarySourceIcon,
  "secondary-source": SecondarySourceIcon,
  "editorial-interpretation": InterpretationIcon,
};

const SourceCard = memo(function SourceCard({
  s,
}: {
  s: SourceItemWithId;
}) {
  const accent = TYPE_ACCENT[s.sourceType] || "var(--color-graphite)";
  const IconComponent = TYPE_ICON[s.sourceType] || PrimarySourceIcon;
  const label = TYPE_LABEL[s.sourceType] || s.sourceType;

  return (
    <div
      className="group relative overflow-hidden archron-card flex flex-col justify-between gap-4 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-bronze-dark)]/45 border-t-2"
      style={{ borderTopColor: accent } as React.CSSProperties}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
        <span
          className="inline-flex items-center justify-center w-11 h-11 flex-none border border-[var(--color-line)]/40 rounded-[0.9rem_0.3rem] bg-[var(--color-white)] shrink-0 scale-90 transition-transform duration-300 group-hover:scale-100"
          style={{ borderColor: `color-mix(in srgb, ${accent} 26%, var(--color-line))`, color: accent }}
        >
          <IconComponent className="w-6 h-6" />
        </span>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-baseline gap-2">
            <span
              className="rounded px-2 py-0.5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80 font-mono"
              style={{
                color: accent,
                backgroundColor: `color-mix(in srgb, ${accent} 12%, transparent)`,
                border: `1px solid color-mix(in srgb, ${accent} 20%, transparent)`,
              }}
            >
              {label}
            </span>
            {s.year && (
              <span className="text-[length:var(--type-caption)] font-mono text-[color:var(--color-graphite)]/50">ปีพิมพ์: {s.year}</span>
            )}
          </div>

          <h3 className="font-serif text-[length:var(--type-body-lg)] font-semibold leading-ds-h3 text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)] transition-colors">
            {s.title}
          </h3>

          {s.author && (
            <p className="text-[length:var(--type-body-sm)] text-[color:var(--color-ink)]">
              ผู้เขียน: <span className="text-[color:var(--color-bronze-dark)] font-medium">{s.author}</span>
            </p>
          )}
          {s.citationNote && (
            <p className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)] leading-ds-body bg-[var(--color-paper)]/40 p-3 rounded border border-[var(--color-line)]/10">
              {s.citationNote}
            </p>
          )}
          {s.relatedClaim && (
            <div className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)]/90 border-l-2 border-[var(--color-bronze-dark)]/40 pl-3 py-1 italic">
              ข้อความที่อ้างถึง: &ldquo;{s.relatedClaim}&rdquo;
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

export function SourcesBrowser({ sources }: { sources: SourceItemWithId[] }) {
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string | "all">("all");
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 24;

  const debouncedQuery = useDebounce(query, 200);
  const q = debouncedQuery.trim().toLowerCase();

  const filtered = useMemo(() => {
    return sources.filter((s) => {
      // กรองตามประเภท
      if (selectedType !== "all" && s.sourceType !== selectedType) {
        return false;
      }

      // กรองตามการค้นหา
      if (q) {
        const inTitle = s.title.toLowerCase().includes(q);
        const inAuthor = s.author?.toLowerCase().includes(q) || false;
        const inYear = s.year?.toLowerCase().includes(q) || false;
        const inNote = s.citationNote?.toLowerCase().includes(q) || false;
        const inClaim = s.relatedClaim?.toLowerCase().includes(q) || false;

        if (!inTitle && !inAuthor && !inYear && !inNote && !inClaim) {
          return false;
        }
      }

      return true;
    });
  }, [sources, selectedType, q]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedSources = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, page]);

  return (
    <div className="space-y-6">
      {/* กรองและค้นหา */}
      <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
        {/* ค้นหา */}
        <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-ink)]/12 bg-[var(--color-white)]/60 px-4 py-2.5 focus-within:border-[var(--color-bronze-dark)]/40 focus-within:ring-1 focus-within:ring-[var(--color-bronze-dark)]/20 transition-colors">
          <SearchIcon className="ds-icon text-[color:var(--color-bronze-dark)]" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="ค้นหาชื่อหนังสือ ผู้เขียน ปี หรือคำสำคัญ..."
            aria-label="ค้นหาแหล่งอ้างอิง"
            className="w-full bg-transparent text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] focus-visible:outline-none placeholder:text-[color:var(--color-graphite)]/50"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setPage(1);
              }}
              aria-label="ล้างคำค้น"
              className="rounded-[var(--radius-md)] p-1 text-[color:var(--color-graphite)] hover:text-[color:var(--color-bronze-dark)] hover:bg-[var(--color-white)] focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/40 focus-visible:outline-none"
            >
              <CloseIcon className="ds-icon ds-icon-sm" />
            </button>
          ) : null}
        </div>

        {/* เลือกประเภทแหล่ง */}
        <select
          value={selectedType}
          onChange={(e) => {
            setSelectedType(e.target.value);
            setPage(1);
          }}
          aria-label="กรองตามระดับแหล่งอ้างอิง"
          className="rounded-[var(--radius-md)] border border-[var(--color-ink)]/12 bg-[var(--color-white)]/60 px-3 py-2.5 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/30 focus-visible:outline-none focus:border-[var(--color-bronze-dark)]/45 transition-colors"
        >
          <option value="all">ระดับแหล่งอ้างอิงทั้งหมด</option>
            <option value="primary-source">แหล่งต้นทาง</option>
            <option value="secondary-source">งานอธิบาย</option>
            <option value="editorial-interpretation">การตีความของกองบรรณาธิการ</option>
        </select>
      </div>

      {/* ผลลัพธ์ */}
      <div className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)]/60">
        พบแหล่งอ้างอิง {filtered.length} รายการ
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[var(--radius-md)] border border-[var(--color-ink)]/10 bg-[var(--color-white)]/30 p-12 text-center text-[color:var(--color-graphite)]/50">
          ไม่พบข้อมูลอ้างอิงที่ตรงตามเงื่อนไข
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {paginatedSources.map((s) => (
            <SourceCard key={s.id} s={s} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-4 border-t border-[var(--color-line)]/10 pt-6 text-[length:var(--type-body-sm)]">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-[var(--radius-md)] border border-[var(--color-line)]/40 bg-[var(--color-white)]/60 px-4 py-2 font-medium text-[color:var(--color-ink)] transition-colors hover:border-[var(--color-bronze-dark)] hover:text-[color:var(--color-bronze-dark)] disabled:pointer-events-none disabled:opacity-40"
          >
            ก่อนหน้า
          </button>
          <span className="text-[color:var(--color-graphite)]">
            หน้า <strong className="font-semibold text-[color:var(--color-ink)]">{page}</strong> จาก {totalPages}
          </span>
          <button
            type="button"
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-[var(--radius-md)] border border-[var(--color-line)]/40 bg-[var(--color-white)]/60 px-4 py-2 font-medium text-[color:var(--color-ink)] transition-colors hover:border-[var(--color-bronze-dark)] hover:text-[color:var(--color-bronze-dark)] disabled:pointer-events-none disabled:opacity-40"
          >
            ถัดไป
          </button>
        </div>
      )}
    </div>
  );
}

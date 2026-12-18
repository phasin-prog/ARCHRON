"use client";

import { useMemo, useState, memo } from "react";
import type { ContentEntry } from "@/types/content";
import { useDebounce } from "@/lib/hooks/use-debounce";
import { disciplineMeta, type DisciplineKey } from "@/components/discipline-meta";
import { ViewBadge } from "@/components/view-badge";
import Link from "next/link";
import { SearchIcon, CloseIcon, ArrowRightIcon, ClockIcon } from "@/components/icons";

function frameworkToDiscipline(framework?: string): DisciplineKey {
  if (!framework) return "philosophy";
  const fw = framework.toLowerCase();
  if (fw.includes("psychology") || fw.includes("psychoanalysis")) return "psychology";
  if (fw.includes("philosophy") || fw.includes("existentialism") || fw.includes("phenomenology")) return "philosophy";
  if (fw.includes("symbol") || fw.includes("myth")) return "symbol";
  if (fw.includes("anthropology")) return "anthropology";
  if (fw.includes("history")) return "history";
  if (fw.includes("language")) return "language";
  if (fw.includes("religion")) return "religion";
  if (fw.includes("science")) return "science";
  if (fw.includes("art")) return "art";
  if (fw.includes("ai") || fw.includes("future")) return "ai-future";
  if (fw.includes("civilization")) return "civilization";
  return "philosophy";
}

const ArticleCard = memo(function ArticleCard({ entry }: { entry: ContentEntry }) {
  const discKey = frameworkToDiscipline(entry.framework);
  const meta = disciplineMeta(discKey);
  const bodyLen = entry.bodyMarkdown?.length ?? entry.bodyLength ?? 0;
  const readMin = Math.max(1, Math.round(bodyLen / 1200));
  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-5 rounded-[var(--radius-lg)] opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background: `radial-gradient(ellipse at 50% 35%, ${meta.accent}1e, transparent 70%)`,
        }}
        aria-hidden
      />
      <Link
        href={`/articles/${entry.slug}`}
        className="archron-card archron-card--article group relative z-surface flex min-h-[260px] flex-col justify-between overflow-hidden p-6 sm:p-7 transition-all duration-300"
        style={
          {
            "--card-accent": meta.accent,
            "--cosmology-accent": meta.accent,
            "--cosmology-accent-soft": `color-mix(in srgb, ${meta.accent} 70%, transparent)`,
          } as React.CSSProperties
        }
      >
        <div className="relative z-surface">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[length:var(--type-caption)] font-semibold tracking-wide border"
              style={{
                backgroundColor: `${meta.accent}14`,
                borderColor: `${meta.accent}33`,
                color: meta.accent,
              }}
            >
              {entry.framework ?? meta.label}
            </span>
            <span className="flex items-center gap-1 text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite)]/65">
              <ClockIcon className="ds-icon ds-icon-xs" />
              {readMin} นาที
            </span>
          </div>
          <h2 className="font-serif text-[length:var(--type-h3)] font-medium leading-ds-heading tracking-tight text-[color:var(--color-ink)] transition-colors duration-200 group-hover:text-[var(--card-accent)]">
            {entry.title}
          </h2>
          {entry.shortDescription ? (
            <p className="mt-3 text-[length:var(--type-body-sm)] leading-ds-body text-[color:var(--color-graphite)] line-clamp-3">
              {entry.shortDescription}
            </p>
          ) : null}
        </div>
        <div className="relative z-surface mt-6 pt-4 border-t border-[var(--color-line)]/40 flex items-center justify-between text-[length:var(--type-caption)] font-semibold text-[color:var(--color-graphite)] transition-colors group-hover:text-[var(--card-accent)]">
          <span>อ่านบทความ</span>
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--color-line)]/40 transition-all duration-300 group-hover:border-[var(--card-accent)]/40 group-hover:bg-[var(--card-accent)]/10 group-hover:translate-x-0.5">
            <ArrowRightIcon className="ds-icon ds-icon-xs" />
          </span>
        </div>
      </Link>
    </div>
  );
});

export function ArticlesBrowser({ articles }: { articles: ContentEntry[] }) {
  const [query, setQuery] = useState("");
  const [selectedFramework, setSelectedFramework] = useState<string | "all">("all");
  const [selectedTag, setSelectedTag] = useState<string | "all">("all");
  const [sortBy, setSortBy] = useState<"latest" | "title">("latest");
  const [page, setPage] = useState(1);

  const ITEMS_PER_PAGE = 24;
  const debouncedQuery = useDebounce(query, 200);
  const q = debouncedQuery.trim().toLowerCase();

  const frameworks = useMemo(() => {
    const set = new Set<string>();
    for (const a of articles) {
      if (a.framework) set.add(a.framework);
    }
    return Array.from(set);
  }, [articles]);

  const tags = useMemo(() => {
    const set = new Set<string>();
    for (const a of articles) {
      if (a.tags) {
        a.tags.forEach((t) => set.add(t));
      }
    }
    return Array.from(set);
  }, [articles]);

  const filtered = useMemo(() => {
    let result = articles.filter((a) => {
      if (selectedFramework !== "all" && a.framework !== selectedFramework) {
        return false;
      }
      if (selectedTag !== "all" && (!a.tags || !a.tags.includes(selectedTag))) {
        return false;
      }
      if (q) {
        const inTitle = a.title.toLowerCase().includes(q);
        const inDesc = a.shortDescription?.toLowerCase().includes(q) || false;
        const inAuthor = a.author?.toLowerCase().includes(q) || false;
        if (!inTitle && !inDesc && !inAuthor) return false;
      }
      return true;
    });

    if (sortBy === "latest") {
      result = [...result].sort((a, b) => {
        const dateA = a.publishedAt || a.updatedAt || "";
        const dateB = b.publishedAt || b.updatedAt || "";
        return dateB.localeCompare(dateA);
      });
    } else {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title, "th"));
    }

    return result;
  }, [articles, selectedFramework, selectedTag, q, sortBy]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, page]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-ink)]/12 bg-[var(--color-white)]/60 px-4 py-2.5 focus-within:border-[var(--color-bronze-dark)]/45">
          <SearchIcon className="ds-icon text-[color:var(--color-bronze-dark)]" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="ค้นหาบทความ..."
            aria-label="ค้นหาบทความ"
            className="w-full bg-transparent text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/30 placeholder:text-[color:var(--color-graphite)]/50"
          />
          {query ? (
            <button type="button" onClick={() => setQuery("")} aria-label="ล้างคำค้น" className="text-[color:var(--color-graphite)] hover:text-[color:var(--color-bronze-dark)]">
              <CloseIcon className="ds-icon ds-icon-sm" />
            </button>
          ) : null}
        </div>

        <select
          value={selectedFramework}
          onChange={(e) => {
            setSelectedFramework(e.target.value);
            setPage(1);
          }}
          aria-label="กรองตามศาสตร์วิชา"
          className="rounded-[var(--radius-md)] border border-[var(--color-ink)]/12 bg-[var(--color-white)]/60 px-3 py-2.5 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/30 focus:border-[var(--color-bronze-dark)]/45"
        >
          <option value="all">ศาสตร์วิชาทั้งหมด</option>
          {frameworks.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>

        <select
          value={selectedTag}
          onChange={(e) => {
            setSelectedTag(e.target.value);
            setPage(1);
          }}
          aria-label="กรองตามแท็ก"
          className="rounded-[var(--radius-md)] border border-[var(--color-ink)]/12 bg-[var(--color-white)]/60 px-3 py-2.5 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/30 focus:border-[var(--color-bronze-dark)]/45"
        >
          <option value="all">แท็กทั้งหมด</option>
          {tags.map((t) => (
            <option key={t} value={t}>
              #{t}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          aria-label="จัดเรียงลำดับ"
          className="rounded-[var(--radius-md)] border border-[var(--color-ink)]/12 bg-[var(--color-white)]/60 px-3 py-2.5 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/30 focus:border-[var(--color-bronze-dark)]/45"
        >
          <option value="latest">เรียงล่าสุด</option>
          <option value="title">เรียงตามชื่อเรื่อง (ก-ฮ)</option>
        </select>
      </div>

      <div className="flex items-center justify-between text-[length:var(--type-caption)] text-[color:var(--color-graphite)]/60">
        <p>พบทั้งหมด {filtered.length} บทความ</p>
        {totalPages > 1 && (
          <p>
            หน้า {page} จาก {totalPages}
          </p>
        )}
      </div>

      {paginated.length === 0 ? (
        <div className="rounded-[var(--radius-md)] border border-[var(--color-ink)]/10 bg-[var(--color-white)]/30 p-12 text-center text-[color:var(--color-graphite)]/60">
          ไม่พบบทความที่ตรงกับการค้นหาหรือตัวกรองที่เลือก
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-2">
          {paginated.map((e) => (
            <ArticleCard key={e.slug} entry={e} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-line)]/30 bg-[var(--color-white)]/40 px-3 py-2 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] hover:border-[var(--color-bronze-dark)]/40 hover:text-[color:var(--color-bronze-dark)] disabled:opacity-30 disabled:hover:border-[var(--color-line)]/30 disabled:hover:text-[color:var(--color-ink)]"
          >
            <ArrowRightIcon className="ds-icon ds-icon-sm" style={{ transform: 'rotate(180deg)' }} />
            ก่อนหน้า
          </button>
          <span className="text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]/60">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-line)]/30 bg-[var(--color-white)]/40 px-3 py-2 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] hover:border-[var(--color-bronze-dark)]/40 hover:text-[color:var(--color-bronze-dark)] disabled:opacity-30 disabled:hover:border-[var(--color-line)]/30 disabled:hover:text-[color:var(--color-ink)]"
          >
            ถัดไป
            <ArrowRightIcon className="ds-icon ds-icon-sm" />
          </button>
        </div>
      )}
    </div>
  );
}

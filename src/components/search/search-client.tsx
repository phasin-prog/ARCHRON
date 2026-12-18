"use client";

import { memo } from "react";
import Link from "next/link";
import { SearchIcon, CloseIcon, ExternalLinkIcon } from "@/components/icons";
import {
  SEARCH_TYPE_LABEL,
  SEARCH_TYPE_ORDER,
  type SearchItem,
} from "@/features/search/types";
import type { SearchResult } from "@/features/search/types";
import { useSearch } from "@/features/search/hooks";

const SearchBar = memo(function SearchBar({
  query,
  setQuery,
  clear,
  onSubmit,
}: {
  query: string;
  setQuery: (v: string) => void;
  clear: () => void;
  onSubmit: () => void;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3">
      <div className="flex flex-1 items-center gap-3 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] px-5 py-3.5  transition-all duration-300 focus-within:border-[var(--color-bronze-dark)]/30  focus-within:ring-1 focus-within:ring-[var(--color-bronze-dark)]/20">
        <SearchIcon className="ds-icon text-[color:var(--color-bronze-dark)]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") onSubmit(); }}
          placeholder="ค้นหาแนวคิด บทความ ทรัพยากร หรือหน้า..."
          aria-label="ค้นหา"
          className="w-full bg-transparent text-[length:var(--type-body-lg)] font-sans text-[color:var(--color-ink)] placeholder:text-[color:var(--color-graphite)]/50 focus-visible:outline-none"
        />
        {query ? (
          <div className="animate-in fade-in zoom-in-90 duration-200">
            <button
              type="button"
              onClick={clear}
              aria-label="ล้างคำค้น"
              className="rounded-[var(--radius-md)] p-1 text-[color:var(--color-graphite)]/60 transition-colors hover:text-[color:var(--color-ink)] hover:bg-[var(--color-white)] focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/40 focus-visible:outline-none"
            >
              <CloseIcon className="ds-icon" />
            </button>
          </div>
        ) : null}
      </div>
      <button
        type="button"
        onClick={onSubmit}
        className="shrink-0 rounded-[var(--radius-lg)] bg-[var(--color-bronze-dark)] px-6 py-3.5 text-[length:var(--type-body-sm)] font-semibold text-[color:var(--color-paper)]  transition-all duration-200 hover:bg-[var(--color-bronze-dark)]/90  active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/40 focus-visible:outline-none"
      >
        ค้นหา
      </button>
    </div>
  );
});

const TypeFilters = memo(function TypeFilters({
  activeType,
  setActiveType,
}: {
  activeType: string;
  setActiveType: (v: string) => void;
}) {
  const chip = (on: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-[length:var(--type-caption)] font-sans transition-all duration-200 ${
      on
        ? "border-[var(--color-bronze-dark)]/40 bg-[var(--color-bronze)]/15 text-[color:var(--color-bronze-dark)] "
        : "border-[var(--color-line)]/60 bg-transparent text-[color:var(--color-graphite)] hover:border-[var(--color-ink)]/20 hover:bg-[var(--color-paper)] hover:text-[color:var(--color-ink)]"
    } active:scale-[0.97]`;

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => setActiveType("all")}
        className={chip(activeType === "all")}
      >
        ทั้งหมด
      </button>
      {SEARCH_TYPE_ORDER.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => setActiveType(t)}
          className={chip(activeType === t)}
        >
          {SEARCH_TYPE_LABEL[t]}
        </button>
      ))}
    </div>
  );
});

const SearchResults = memo(function SearchResults({
  searchQuery,
  result,
  setQuery,
}: {
  searchQuery: string;
  result: SearchResult;
  setQuery: (v: string) => void;
}) {
  return (
    <div className="mt-8">
      {!searchQuery ? (
        <div className="py-8 text-center">
          <p className="text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]/50 mb-4">
            พิมพ์คำค้นด้านบนเพื่อค้นทั่วทั้งคลังความรู้
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {["เงา", "Jung", "ปรัชญา", "IPA"].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                className="rounded-full border border-[var(--color-line)]/40 px-3 py-1 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]/60 transition-colors duration-200 hover:bg-[var(--color-bronze-dark)]/8 hover:text-[color:var(--color-bronze-dark)] hover:border-[var(--color-bronze-dark)]/20"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : result.total === 0 ? (
        <div className="py-8 text-center">
          <p className="text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]/60 mb-4">ไม่พบผลลัพธ์สำหรับ &ldquo;{searchQuery.trim()}&rdquo;</p>
          <p className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)]/45">ลองใช้คำค้นอื่น หรือตรวจสอบการสะกด</p>
        </div>
      ) : (
        <>
          <p className="mb-6 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]/50">พบ {result.total} รายการ</p>
          <div className="space-y-9">
            {result.groups.map((g) => (
              <section key={g.type}>
                <div className="mb-4 flex items-center gap-3">
                  <h2 className="text-[length:var(--type-caption)] font-semibold tracking-[0.05em] text-[color:var(--color-bronze-dark)]/70 whitespace-nowrap">
                    {g.label} · {g.items.length}
                  </h2>
                  <span className="h-px flex-1 bg-[var(--color-bronze-dark)]/10" />
                </div>
                <div className="space-y-3">
                  {g.items.map(({ item: it }) => {
                    const inner = (
                      <>
                        <div className="flex items-center gap-2">
                          <span className="font-serif text-[length:var(--type-body)] text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
                            {it.thaiTitle || it.title}
                          </span>
                          {it.thaiTitle && it.thaiTitle !== it.title ? (
                            <span className="ml-2 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]/45">{it.title}</span>
                          ) : null}
                          {it.external ? (
                            <ExternalLinkIcon className="ds-icon ds-icon-xs text-[color:var(--color-graphite)]/55" />
                          ) : null}
                        </div>
                        {it.description ? (
                          <p className="mt-1.5 line-clamp-2 text-[length:var(--type-body-sm)] leading-ds-body text-[color:var(--color-ink)]/70">
                            {it.description}
                          </p>
                        ) : null}
                        {it.badge ? (
                          <span className="mt-2.5 inline-flex text-[length:var(--type-micro)] px-1.5 py-0.5 rounded-[var(--radius-md)] bg-[var(--color-bronze-dark)]/5 text-[color:var(--color-bronze-dark)]/70">
                            {it.badge}
                          </span>
                        ) : null}
                      </>
                    );
                    const cls =
                      "group block rounded-[var(--radius-md)] border border-[var(--color-line)]/50 bg-[var(--color-white)]/60 px-5 py-4 transition-all duration-200 hover:border-[var(--color-bronze-dark)]/20  hover:-translate-y-0.5 hover:bg-[var(--color-bronze-dark)]/[0.03]";
                    return (
                      <div key={it.id}>
                        {it.external ? (
                          <a href={it.href} target="_blank" rel="noopener noreferrer" className={cls}>
                            {inner}
                          </a>
                        ) : (
                          <Link href={it.href} className={cls}>
                            {inner}
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
});

export function SearchClient({ items, initialQuery }: { items: SearchItem[]; initialQuery?: string }) {
  const { query, setQuery, activeType, setActiveType, searchQuery, result, clear, submit } = useSearch(items, initialQuery ?? "");

  return (
    <div className="mt-8">
      <SearchBar query={query} setQuery={setQuery} clear={clear} onSubmit={submit} />
      <TypeFilters activeType={activeType} setActiveType={setActiveType} />
      <SearchResults searchQuery={searchQuery} result={result} setQuery={setQuery} />
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { ContentEntry } from "@/types/content";
import type { PrdDiscipline } from "@/lib/content/core/seeds/prd-disciplines";
import { contentEntryHref } from "@/lib/content/routing";
import { contentTypeMeta } from "@/lib/content/core/cosmology";
import { resolveIconElement } from "@/lib/content/core/icon-map";
import { ArrowRightIcon, SearchIcon } from "@/components/icons";

const PAGE_SIZE = 12;

const DIFFICULTY_LABEL: Record<string, string> = {
  all: "ทุกระดับ",
  beginner: "ผู้เริ่มต้น",
  intermediate: "ระดับกลาง",
  advanced: "เชิงลึก",
  "source-note": "บันทึกอ้างอิง",
};

const TYPE_LABEL: Record<string, string> = {
  all: "ทุกประเภท",
  article: "บทความ",
  concept: "แนวคิด",
  "reading-set": "เส้นทางการอ่าน",
  person: "นักปราชญ์",
  book: "หนังสือ",
  "source-note": "แหล่งอ้างอิง",
};

export function LibraryBrowser({
  entries,
  disciplines,
}: {
  entries: ContentEntry[];
  disciplines: PrdDiscipline[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [discipline, setDiscipline] = useState(searchParams.get("discipline") ?? "all");
  const [contentType, setContentType] = useState(searchParams.get("type") ?? "all");
  const [difficulty, setDifficulty] = useState(searchParams.get("difficulty") ?? "all");
  const [topic, setTopic] = useState(searchParams.get("topic") ?? "all");
  const [sort, setSort] = useState(searchParams.get("sort") ?? "latest");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const allTopics = useMemo(() => {
    const set = new Set<string>();
    for (const e of entries) {
      for (const t of e.topics ?? []) set.add(t);
    }
    return Array.from(set).sort();
  }, [entries]);

  const syncUrl = (next: Record<string, string>) => {
    const params = new URLSearchParams();
    const merged = {
      q: query,
      discipline,
      type: contentType,
      difficulty,
      topic,
      sort,
      ...next,
    };
    if (merged.q.trim()) params.set("q", merged.q.trim());
    if (merged.discipline !== "all") params.set("discipline", merged.discipline);
    if (merged.type !== "all") params.set("type", merged.type);
    if (merged.difficulty !== "all") params.set("difficulty", merged.difficulty);
    if (merged.topic !== "all") params.set("topic", merged.topic);
    if (merged.sort !== "latest") params.set("sort", merged.sort);
    const qs = params.toString();
    router.replace(qs ? `/library?${qs}` : "/library", { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = entries.filter((e) => {
      if (e.status !== "published") return false;
      if (discipline !== "all" && !(e.discipline ?? []).includes(discipline)) return false;
      if (contentType !== "all" && e.contentType !== contentType) return false;
      if (difficulty !== "all" && e.difficulty !== difficulty) return false;
      if (topic !== "all" && !(e.topics ?? []).includes(topic)) return false;
      if (q) {
        const hay = [
          e.title,
          e.thaiName,
          e.mainTerm,
          e.shortDescription,
          e.summary,
          e.author,
          ...(e.tags ?? []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === "title") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title, "th"));
    }
    return [...list].sort((a, b) =>
      (b.updatedAt ?? b.publishedAt ?? "").localeCompare(a.updatedAt ?? a.publishedAt ?? "")
    );
  }, [entries, query, discipline, contentType, difficulty, topic, sort]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const resetFilters = () => {
    setQuery("");
    setDiscipline("all");
    setContentType("all");
    setDifficulty("all");
    setTopic("all");
    setSort("latest");
    setVisibleCount(PAGE_SIZE);
    router.replace("/library", { scroll: false });
  };

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <div className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 space-y-4">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 ds-icon ds-icon-sm -translate-y-1/2 text-[var(--color-stone)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
              syncUrl({ q: e.target.value });
            }}
            placeholder="กรองตามชื่อเรื่อง คำสำคัญ หรือผู้เขียน..."
            aria-label="กรองเนื้อหาในคลังความรู้"
            className="h-[44px] w-full rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] pl-10 pr-4 text-[length:var(--type-body)] text-[color:var(--color-ink)] placeholder:text-[color:var(--color-stone)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <select
            aria-label="กรองตามศาสตร์"
            value={discipline}
            onChange={(e) => {
              setDiscipline(e.target.value);
              setVisibleCount(PAGE_SIZE);
              syncUrl({ discipline: e.target.value });
            }}
            className="h-[44px] rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] px-3 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
          >
            <option value="all">ทุกศาสตร์วิชา</option>
            {disciplines.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.thaiTitle} ({d.enTitle})
              </option>
            ))}
          </select>

          <select
            aria-label="กรองตามประเภทเนื้อหา"
            value={contentType}
            onChange={(e) => {
              setContentType(e.target.value);
              setVisibleCount(PAGE_SIZE);
              syncUrl({ type: e.target.value });
            }}
            className="h-[44px] rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] px-3 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
          >
            {Object.entries(TYPE_LABEL).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>

          <select
            aria-label="กรองตามหัวข้อ"
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value);
              setVisibleCount(PAGE_SIZE);
              syncUrl({ topic: e.target.value });
            }}
            className="h-[44px] rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] px-3 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
          >
            <option value="all">ทุกหัวข้อ (Topics)</option>
            {allTopics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            aria-label="กรองตามระดับความยาก"
            value={difficulty}
            onChange={(e) => {
              setDifficulty(e.target.value);
              setVisibleCount(PAGE_SIZE);
              syncUrl({ difficulty: e.target.value });
            }}
            className="h-[44px] rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] px-3 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
          >
            {Object.entries(DIFFICULTY_LABEL).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>

          <select
            aria-label="เรียงลำดับ"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              syncUrl({ sort: e.target.value });
            }}
            className="h-[44px] rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] px-3 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
          >
            <option value="latest">เรียงตามวันที่ล่าสุด</option>
            <option value="title">เรียงตามชื่อเรื่อง (ก-ฮ / A-Z)</option>
          </select>
        </div>

        <div className="ds-num flex items-center justify-between text-[length:var(--type-caption)] text-[color:var(--color-stone)]">
          <span>พบทั้งหมด {filtered.length} รายการ</span>
          {(query || discipline !== "all" || contentType !== "all" || difficulty !== "all" || topic !== "all") && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-medium text-[var(--color-bronze-dark)] hover:underline"
            >
              ล้างตัวกรองทั้งหมด
            </button>
          )}
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {visible.length === 0 ? (
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-12 text-center">
          <p className="font-serif text-[length:var(--type-body-lg)] font-medium text-[color:var(--color-ink)]">
            ไม่พบเนื้อหาที่ตรงกับเงื่อนไข
          </p>
          <p className="mt-2 text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]">
            ลองปรับเปลี่ยนคำค้นหาหรือล้างตัวกรองเพื่อดูเนื้อหาทั้งหมดในคลัง
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-ink)] px-5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-paper)] transition-colors hover:bg-[var(--color-graphite)]"
          >
            แสดงเนื้อหาทั้งหมด
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((entry) => {
              const meta = contentTypeMeta(entry.contentType);
              return (
                <Link
                  key={`${entry.contentType}:${entry.slug}`}
                  href={contentEntryHref(entry)}
                  className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 transition-colors hover:border-[var(--color-bronze)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="ds-num inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-line)] bg-[var(--color-paper)] px-2 py-0.5 text-[length:var(--type-micro)] font-medium text-[color:var(--color-graphite)]">
                        {resolveIconElement(meta.icon, { className: "h-3 w-3" })}
                        {meta.label}
                      </span>
                      {entry.difficulty && (
                        <span className="ds-num text-[length:var(--type-caption)] text-[color:var(--color-stone)]">
                          {DIFFICULTY_LABEL[entry.difficulty] ?? entry.difficulty}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-3 font-serif text-[length:var(--type-body-lg)] font-semibold leading-ds-h3 text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
                      {entry.thaiName ? `${entry.thaiName} (${entry.title})` : entry.title}
                    </h2>
                    {(entry.summary || entry.shortDescription) && (
                      <p className="mt-2 line-clamp-2 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
                        {entry.summary || entry.shortDescription}
                      </p>
                    )}
                  </div>
                  <div className="ds-num mt-4 flex items-center justify-between border-t border-[var(--color-line)] pt-3 text-[length:var(--type-caption)] text-[color:var(--color-stone)]">
                    <span>{entry.readingTime ? `${entry.readingTime} นาที` : "อ่านเนื้อหา"}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-[var(--color-bronze-dark)]">
                      เปิดอ่าน <ArrowRightIcon className="ds-icon ds-icon-xs" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="ds-num h-10 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-6 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-ink)] transition-colors hover:border-[var(--color-bronze)]"
              >
                โหลดเพิ่มเติม ({filtered.length - visible.length} รายการ)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

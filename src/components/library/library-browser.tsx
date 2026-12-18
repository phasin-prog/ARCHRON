"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { ContentEntry } from "@/types/content";
import type { PrdDiscipline } from "@/lib/content/core/seeds/prd-disciplines";
import {
  CURRICULUM_SERIES,
  getCurriculumSeriesMeta,
} from "@/lib/content/core/curriculum-series";
import { contentEntryHref } from "@/lib/content/routing";
import { contentTypeMeta } from "@/lib/content/core/cosmology";
import { resolveIconElement } from "@/lib/content/core/icon-map";
import { FRAMEWORK_FAMILIES } from "@/lib/content/taxonomy/canonical";
import { ArrowRightIcon, SearchIcon } from "@/components/icons";

const PAGE_SIZE = 20;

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
  const [series, setSeries] = useState(searchParams.get("series") ?? "all");
  const [discipline, setDiscipline] = useState(searchParams.get("discipline") ?? "all");
  const [contentType, setContentType] = useState(searchParams.get("type") ?? "all");
  const [difficulty, setDifficulty] = useState(searchParams.get("difficulty") ?? "all");
  const [topic, setTopic] = useState(searchParams.get("topic") ?? "all");
  const [family, setFamily] = useState(searchParams.get("family") ?? "all");
  const [sort, setSort] = useState(searchParams.get("sort") ?? "curriculum");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const seriesCounts = useMemo(() => {
    const counts = new Map<string, number>();
    let standalone = 0;
    for (const e of entries) {
      if (e.status !== "published") continue;
      if (e.series) {
        counts.set(e.series, (counts.get(e.series) ?? 0) + 1);
      } else {
        standalone++;
      }
    }
    return { counts, standalone, total: entries.filter((e) => e.status === "published").length };
  }, [entries]);

  const allTopics = useMemo(() => {
    const set = new Set<string>();
    for (const e of entries) {
      if (series !== "all" && series !== "core" && e.series !== series) continue;
      for (const t of e.topics ?? []) set.add(t);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, "th"));
  }, [entries, series]);

  const syncUrl = (next: Record<string, string>) => {
    const params = new URLSearchParams();
    const merged = {
      q: query,
      series,
      discipline,
      type: contentType,
      difficulty,
      topic,
      family,
      sort,
      ...next,
    };
    if (merged.q.trim()) params.set("q", merged.q.trim());
    if (merged.series !== "all") params.set("series", merged.series);
    if (merged.discipline !== "all") params.set("discipline", merged.discipline);
    if (merged.type !== "all") params.set("type", merged.type);
    if (merged.difficulty !== "all") params.set("difficulty", merged.difficulty);
    if (merged.topic !== "all") params.set("topic", merged.topic);
    if (merged.family !== "all") params.set("family", merged.family);
    if (merged.sort !== "curriculum") params.set("sort", merged.sort);
    const qs = params.toString();
    router.replace(qs ? `/library?${qs}` : "/library", { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = entries.filter((e) => {
      if (e.status !== "published") return false;
      if (series === "core" && e.series) return false;
      if (series !== "all" && series !== "core" && e.series !== series) return false;
      if (discipline !== "all" && !(e.discipline ?? []).includes(discipline)) return false;
      if (contentType !== "all" && e.contentType !== contentType) return false;
      if (difficulty !== "all" && e.difficulty !== difficulty) return false;
      if (topic !== "all" && !(e.topics ?? []).includes(topic)) return false;
      if (family !== "all" && e.frameworkFamily !== family) return false;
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
    if (sort === "latest") {
      return [...list].sort((a, b) =>
        (b.updatedAt ?? b.publishedAt ?? "").localeCompare(a.updatedAt ?? a.publishedAt ?? ""),
      );
    }
    // Default "curriculum": group by series order (01..11), then chapterNumber (1..20), standalone first if viewing all
    return [...list].sort((a, b) => {
      const sa = getCurriculumSeriesMeta(a.series)?.order ?? 99;
      const sb = getCurriculumSeriesMeta(b.series)?.order ?? 99;
      if (sa !== sb) return sa - sb;
      const ca = a.chapterNumber ?? 999;
      const cb = b.chapterNumber ?? 999;
      if (ca !== cb) return ca - cb;
      return a.title.localeCompare(b.title, "th");
    });
  }, [entries, query, series, discipline, contentType, difficulty, topic, family, sort]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const activeSeriesMeta = getCurriculumSeriesMeta(series);

  const resetFilters = () => {
    setQuery("");
    setSeries("all");
    setDiscipline("all");
    setContentType("all");
    setDifficulty("all");
    setTopic("all");
    setFamily("all");
    setSort("curriculum");
    setVisibleCount(PAGE_SIZE);
    router.replace("/library", { scroll: false });
  };

  const selectSeries = (nextSeries: string) => {
    setSeries(nextSeries);
    setTopic("all");
    setVisibleCount(PAGE_SIZE);
    syncUrl({ series: nextSeries, topic: "all" });
  };

  return (
    <div className="space-y-8">
      {/* 11-Series Curriculum Category Shelf */}
      <section aria-label="หมวดชุดวิชา 11 ซีรีส์" className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-[length:var(--type-caption)] font-semibold uppercase tracking-[0.08em] text-[color:var(--color-bronze-dark)]">
            หมวดชุดวิชาหลัก 11 ซีรีส์ ({CURRICULUM_SERIES.length} ชุด · 220 บท)
          </h2>
          {activeSeriesMeta ? (
            <p className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
              ชุดที่ {activeSeriesMeta.code}: {activeSeriesMeta.thaiTitle} ({activeSeriesMeta.enTitle})
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => selectSeries("all")}
            aria-pressed={series === "all"}
            className={`ds-num inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[length:var(--type-caption)] font-medium transition-colors ${
              series === "all"
                ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[color:var(--color-paper)]"
                : "border-[var(--color-line)] bg-[var(--color-white)] text-[color:var(--color-graphite)] hover:border-[var(--color-bronze)] hover:text-[color:var(--color-ink)]"
            }`}
          >
            <span>ทั้งหมด</span>
            <span className="opacity-70">{seriesCounts.total}</span>
          </button>

          {CURRICULUM_SERIES.map((s) => {
            const active = series === s.id;
            const count = seriesCounts.counts.get(s.id) ?? 0;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => selectSeries(s.id)}
                aria-pressed={active}
                className={`ds-num inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[length:var(--type-caption)] font-medium transition-colors ${
                  active
                    ? "border-[var(--color-bronze-dark)] bg-[var(--color-bronze-dark)] text-[color:var(--color-white)]"
                    : "border-[var(--color-line)] bg-[var(--color-white)] text-[color:var(--color-graphite)] hover:border-[var(--color-bronze)] hover:text-[color:var(--color-ink)]"
                }`}
              >
                <span>
                  {s.code} · {s.shortLabel}
                </span>
                <span className="opacity-70">{count}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => selectSeries("core")}
            aria-pressed={series === "core"}
            className={`ds-num inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[length:var(--type-caption)] font-medium transition-colors ${
              series === "core"
                ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[color:var(--color-paper)]"
                : "border-[var(--color-line)] bg-[var(--color-white)] text-[color:var(--color-graphite)] hover:border-[var(--color-bronze)] hover:text-[color:var(--color-ink)]"
            }`}
          >
            <span>แนวคิดแกนหลักและเส้นทางอ่าน</span>
            <span className="opacity-70">{seriesCounts.standalone}</span>
          </button>
        </div>
      </section>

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

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
            <option value="all">ทุกศาสตร์วิชา (9 ศาสตร์)</option>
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
            aria-label="กรองตามตระกูลกรอบทฤษฎี"
            value={family}
            onChange={(e) => {
              setFamily(e.target.value);
              setVisibleCount(PAGE_SIZE);
              syncUrl({ family: e.target.value });
            }}
            className="h-[44px] rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] px-3 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
          >
            <option value="all">ทุกตระกูลทฤษฎี ({FRAMEWORK_FAMILIES.length} ตระกูล)</option>
            {FRAMEWORK_FAMILIES.map((f) => (
              <option key={f.id} value={f.id}>
                {f.labelTh}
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
            <option value="curriculum">เรียงตามลำดับชุดวิชาและบท</option>
            <option value="latest">เรียงตามวันที่ล่าสุด</option>
            <option value="title">เรียงตามชื่อเรื่อง (ก-ฮ / A-Z)</option>
          </select>
        </div>

        <div className="ds-num flex items-center justify-between text-[length:var(--type-caption)] text-[color:var(--color-stone)]">
          <span>พบทั้งหมด {filtered.length} รายการ</span>
          {(query ||
            series !== "all" ||
            discipline !== "all" ||
            contentType !== "all" ||
            difficulty !== "all" ||
            topic !== "all" ||
            family !== "all") && (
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
              const seriesMeta = getCurriculumSeriesMeta(entry.series);
              const displayTitle =
                entry.contentType === "article"
                  ? entry.title
                  : entry.thaiName
                    ? `${entry.thaiName} (${entry.title})`
                    : entry.title;

              return (
                <Link
                  key={`${entry.contentType}:${entry.slug}`}
                  href={contentEntryHref(entry)}
                  className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 transition-colors hover:border-[var(--color-bronze)]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {seriesMeta ? (
                        <span className="ds-num inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-bronze)]/40 bg-[var(--color-paper)] px-2 py-0.5 text-[length:var(--type-micro)] font-medium text-[color:var(--color-bronze-dark)]">
                          ชุดที่ {seriesMeta.code}
                          {entry.chapterNumber
                            ? ` · บทที่ ${String(entry.chapterNumber).padStart(2, "0")}`
                            : ""}
                          {" · "}
                          {seriesMeta.shortLabel}
                        </span>
                      ) : (
                        <span className="ds-num inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-line)] bg-[var(--color-paper)] px-2 py-0.5 text-[length:var(--type-micro)] font-medium text-[color:var(--color-graphite)]">
                          {resolveIconElement(meta.icon, { className: "h-3 w-3" })}
                          {meta.label}
                        </span>
                      )}
                      {entry.difficulty && (
                        <span className="ds-num text-[length:var(--type-caption)] text-[color:var(--color-stone)]">
                          {DIFFICULTY_LABEL[entry.difficulty] ?? entry.difficulty}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-3 font-serif text-[length:var(--type-body-lg)] font-semibold leading-ds-h3 text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
                      {displayTitle}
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

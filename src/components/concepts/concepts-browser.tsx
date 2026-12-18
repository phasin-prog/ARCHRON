"use client";

import { useMemo, useState } from "react";
import { useDebounce } from "@/lib/hooks/use-debounce";
import type { ConceptRegistryItem, NodeType } from "@/lib/content/core/registry";
import { ConceptCard } from "@/components/concepts/concept-card";
import { SearchIcon, CloseIcon, CheckIcon, ClockIcon, EyeIcon } from "@/components/icons";

interface ConceptsBrowserProps {
  concepts: ConceptRegistryItem[];
  publishedSlugs: string[];
}

const NODE_LABEL: Record<NodeType, string> = {
  concept: "แนวคิด",
  person: "นักคิด",
  book: "หนังสือ",
  school: "สำนักคิด",
  symbol: "สัญลักษณ์",
  term: "คำศัพท์",
};

const ITEMS_PER_PAGE = 24;

export function ConceptsBrowser({ concepts, publishedSlugs }: ConceptsBrowserProps) {
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState<NodeType | "all">("all");
  const [showStubs, setShowStubs] = useState(true);
  const [page, setPage] = useState(1);

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);
  const debouncedQuery = useDebounce(query, 200);
  const q = debouncedQuery.trim().toLowerCase();

  // กรองรายการทั้งหมดตามเงื่อนไข
  const filtered = useMemo(() => {
    return concepts.filter((c) => {
      // กรองตามประเภท node
      if (selectedType !== "all" && c.nodeType !== selectedType) {
        return false;
      }

      // กรองตามคำค้นหา
      if (q) {
        const inTitle = c.title.toLowerCase().includes(q);
        const inThai = c.thaiTitle?.toLowerCase().includes(q) || false;
        const inDesc = c.description?.toLowerCase().includes(q) || false;
        if (!inTitle && !inThai && !inDesc) return false;
      }

      return true;
    });
  }, [concepts, selectedType, q]);

  // แยกกลุ่มเนื้อหาจริง vs โครงร่าง
  const { realConcepts, stubConcepts } = useMemo(() => {
    const real: ConceptRegistryItem[] = [];
    const stub: ConceptRegistryItem[] = [];

    for (const c of filtered) {
      if (publishedSet.has(c.slug)) {
        real.push(c);
      } else {
        stub.push(c);
      }
    }

    // เรียงลำดับตามความสำคัญและตัวอักษร
    const sortFn = (a: ConceptRegistryItem, b: ConceptRegistryItem) => a.title.localeCompare(b.title, "th");
    return {
      realConcepts: real.sort(sortFn),
      stubConcepts: stub.sort(sortFn),
    };
  }, [filtered, publishedSet]);

  const totalItems = realConcepts.length + (showStubs ? stubConcepts.length : 0);
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  const { paginatedReal, paginatedStubs } = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    if (start < realConcepts.length) {
      const pReal = realConcepts.slice(start, end);
      const remainingSlots = Math.max(0, ITEMS_PER_PAGE - pReal.length);
      const pStubs = showStubs ? stubConcepts.slice(0, remainingSlots) : [];
      return { paginatedReal: pReal, paginatedStubs: pStubs };
    } else {
      const stubStart = start - realConcepts.length;
      return {
        paginatedReal: [],
        paginatedStubs: showStubs ? stubConcepts.slice(stubStart, stubStart + ITEMS_PER_PAGE) : [],
      };
    }
  }, [realConcepts, stubConcepts, showStubs, page]);

  return (
    <div className="space-y-8">
      {/* แท่งค้นหาและตัวกรอง */}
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
            placeholder="ค้นหาชื่อแนวคิด คำแปล หรือคำอธิบายย่อ..."
            aria-label="ค้นหาแนวคิด"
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

        {/* เลือกประเภท */}
        <select
          value={selectedType}
          onChange={(e) => {
            setSelectedType(e.target.value as any);
            setPage(1);
          }}
          aria-label="กรองตามประเภท"
          className="rounded-[var(--radius-md)] border border-[var(--color-ink)]/12 bg-[var(--color-white)]/60 px-3 py-2.5 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/30 focus-visible:outline-none focus:border-[var(--color-bronze-dark)]/45 transition-colors"
        >
          <option value="all">ประเภททั้งหมด</option>
          {(Object.keys(NODE_LABEL) as NodeType[]).map((t) => (
            <option key={t} value={t}>
              {NODE_LABEL[t]}
            </option>
          ))}
        </select>
      </div>

      {/* สถิติตัวกรองปัจจุบัน */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]/60 border-b border-[var(--color-line)]/10 pb-4">
        <p>
          แสดง {filtered.length} รายการ (มีเนื้อหาแล้ว {realConcepts.length} · โครงร่าง {stubConcepts.length})
        </p>
        <button
          type="button"
          onClick={() => {
            setShowStubs((prev) => !prev);
            setPage(1);
          }}
          className="flex items-center gap-1.5 rounded border border-[var(--color-line)]/30 bg-[var(--color-white)]/40 px-2.5 py-1 transition-colors hover:border-[var(--color-bronze-dark)]/40 hover:text-[color:var(--color-bronze-dark)]"
        >
          <EyeIcon className="ds-icon ds-icon-sm shrink-0 text-[color:var(--color-bronze-dark)]" aria-hidden="true" />
          {showStubs ? "ซ่อนโครงร่างรอเขียน" : "แสดงโครงร่างรอเขียน"}
        </button>
      </div>

      {/* ส่วนที่ 1: รายการที่มีเนื้อหาแล้ว (เผยแพร่แล้ว) */}
      {(paginatedReal.length > 0 || realConcepts.length === 0) && (
        <div className="space-y-4">
          <h2 className="font-serif text-[length:var(--type-body-lg)] font-semibold text-[color:var(--color-bronze-dark)] flex items-center gap-2">
            <CheckIcon className="ds-icon ds-icon-sm shrink-0 text-[color:var(--color-bronze-dark)]" aria-hidden="true" />
            ชิ้นความรู้ที่เรียบเรียงแล้ว ({realConcepts.length})
          </h2>
          {realConcepts.length === 0 ? (
            <p className="rounded-[var(--radius-md)] border border-[var(--color-ink)]/10 bg-[var(--color-white)]/20 p-8 text-center text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]/50">
              ยังไม่มีชิ้นความรู้ในกลุ่มนี้ที่ได้รับการเผยแพร่ (ค้นหาในกลุ่มโครงร่างเพิ่มเติมด้านล่าง)
            </p>
          ) : paginatedReal.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {paginatedReal.map((c) => (
                <ConceptCard key={c.slug} c={c} hasRealContent={true} />
              ))}
            </div>
          ) : null}
        </div>
      )}

      {/* ส่วนที่ 2: โครงร่างรอเขียน (Stubs) */}
      {showStubs && paginatedStubs.length > 0 && (
        <div className="mt-12 space-y-4 border-t border-[var(--color-line)]/20 pt-8">
          <h2 className="font-serif text-[length:var(--type-body-lg)] font-semibold text-[color:var(--color-graphite)] flex items-center gap-2">
            <ClockIcon className="ds-icon ds-icon-sm shrink-0 text-[color:var(--color-graphite)]" aria-hidden="true" />
            โครงร่างและบันทึกความรู้ย่อ ({stubConcepts.length})
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedStubs.map((c) => (
              <ConceptCard key={c.slug} c={c} hasRealContent={false} />
            ))}
          </div>
        </div>
      )}

      {/* ควบคุมปุ่มเปลี่ยนหน้า (Pagination Controls) */}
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

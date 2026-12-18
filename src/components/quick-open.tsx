"use client";

import { useEffect, useState, useRef, useMemo, useCallback, useDeferredValue } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import {
  ExternalLinkIcon,
  SearchIcon,
  SourceIcon,
} from "@/components/icons";
import { buildStaticIndex } from "@/features/search/index";
import { buildBM25Index, bm25Search } from "@/lib/search/thai-tokenize";
import type { SearchItem } from "@/features/search/types";

type Item = SearchItem;

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function QuickOpen() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [searchIndex, setSearchIndex] = useState<SearchItem[] | null>(null);

  const ensureIndex = useCallback(() => {
    if (searchIndex === null) {
      setSearchIndex(buildStaticIndex());
    }
  }, [searchIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        ensureIndex();
        setOpen((v) => !v);
        setQuery("");
        setSelectedIndex(0);
      }
      // "/" opens quick search too (when not typing in a field)
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const t = e.target as HTMLElement | null;
        const typing =
          !!t &&
          (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
        if (!typing) {
          e.preventDefault();
          ensureIndex();
          setOpen(true);
          setQuery("");
          setSelectedIndex(0);
        }
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, ensureIndex]);

  // Focus input when opened
  useEffect(() => {
    if (open) {
      const raf = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(raf);
    }
  }, [open]);

  const deferredQuery = useDeferredValue(query);

  const terms = useMemo(() => {
    return deferredQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  }, [deferredQuery]);

  // BM25 + Thai segmenter (Bible Vol.03) - จัดอันดับตามความเกี่ยว ไม่ใช่แค่คำตรงตัว
  const bm25Index = useMemo(() => {
    if (!searchIndex) return null;
    return buildBM25Index(
      searchIndex.map((it) => ({
        id: it.id,
        title: it.thaiTitle || it.title,
        text: `${it.title} ${it.thaiTitle ?? ""} ${it.description ?? ""} ${it.keywords}`,
      })),
    );
  }, [searchIndex]);

  const matched = useMemo(() => {
    const INDEX = searchIndex ?? [];
    if (terms.length === 0) return INDEX.slice(0, 8);
    if (!bm25Index) return [];
    const byId = new Map(INDEX.map((it) => [it.id, it]));
    return bm25Search(bm25Index, deferredQuery, 12)
      .map((hit) => byId.get(hit.id))
      .filter((it): it is Item => Boolean(it));
  }, [terms, searchIndex, bm25Index, deferredQuery]);

  // Reset selection when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const navigate = useCallback(
    (item: Item) => {
      setOpen(false);
      setQuery("");
      if (item.external) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(item.href);
      }
    },
    [router],
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, matched.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && matched[selectedIndex]) {
      e.preventDefault();
      navigate(matched[selectedIndex]);
    }
  };

  // Scroll selected item into view
  useEffect(() => {
    const el = listRef.current?.children[selectedIndex] as HTMLElement | undefined;
    el?.scrollIntoView?.({ block: "nearest" });
  }, [selectedIndex]);

  if (!open || !mounted || typeof document === "undefined") return null;

  // Highlight matching terms
  const highlight = (text: string): React.ReactNode => {
    if (terms.length === 0) return text;
    const term = terms.find((t) => text.toLowerCase().includes(t.toLowerCase()));
    if (!term) return text;
    const parts = text.split(new RegExp(`(${escapeRegex(term)})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === term.toLowerCase() ? (
        <mark key={i} className="rounded-sm bg-[var(--color-bronze-dark)]/30 text-[color:var(--color-ink)]">
          {part}
        </mark>
      ) : (
        <span key={i}>{part}</span>
      ),
    );
  };

  return createPortal(
    <div className="fixed inset-0 z-[var(--z-toast)] flex items-start justify-center pt-[15vh]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[var(--color-ink)]/60 "
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div className="relative z-10 w-full max-w-xl rounded-[var(--radius-lg)] border border-[var(--color-bronze-dark)]/15 bg-[var(--color-white)] ">
        {/* Search input */}
        <div className="flex items-center gap-3 border-b border-[var(--color-bronze-dark)]/10 px-4 py-3">
          <SearchIcon className="ds-icon text-[color:var(--color-bronze-dark)]/70" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="ค้นหาแนวคิด บทความ หรือหน้า..."
            className="flex-1 border-none bg-transparent text-[length:var(--type-body)] text-[color:var(--color-ink)] placeholder:text-[color:var(--color-graphite)]/50 focus-visible:outline-none"
            aria-label="ค้นหาแบบเร็ว"
            role="combobox"
            aria-expanded={matched.length > 0}
            aria-controls="quick-open-listbox"
            aria-autocomplete="list"
          />
          <kbd className="hidden rounded border border-[var(--color-line)]/40 px-1.5 py-0.5 text-[length:var(--type-micro)] text-[color:var(--color-graphite)]/60 sm:inline">
            ESC
          </kbd>
        </div>

        {/* Results */}
        {matched.length > 0 ? (
          <ul
            ref={listRef}
            id="quick-open-listbox"
            className="max-h-[360px] overflow-y-auto py-2"
            role="listbox"
            aria-label="ผลลัพธ์การค้นหา"
          >
            {matched.map((item, i) => (
              <li key={item.id} role="option" aria-selected={i === selectedIndex}>
                <button
                  type="button"
                  onClick={() => navigate(item)}
                  onMouseEnter={() => setSelectedIndex(i)}
                  className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                    i === selectedIndex
                      ? "bg-[var(--color-bronze-dark)]/10"
                      : "hover:bg-[var(--color-white)]"
                  }`}
                >
                  {item.external ? (
                    <ExternalLinkIcon className="ds-icon ds-icon-sm shrink-0 text-[color:var(--color-graphite)]/60" />
                  ) : (
                    <SourceIcon className="ds-icon ds-icon-sm shrink-0 text-[color:var(--color-graphite)]/60" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-ink)]">
                        {highlight(item.thaiTitle || item.title)}
                      </span>
                      {item.badge ? (
                        <span className="shrink-0 text-[length:var(--type-micro)] text-[color:var(--color-graphite)]/50">
                          {item.badge}
                        </span>
                      ) : null}
                    </div>
                    {item.description ? (
                      <p className="mt-0.5 truncate text-[length:var(--type-caption)] text-[color:var(--color-graphite)]/60">
                        {highlight(item.description)}
                      </p>
                    ) : null}
                  </div>
                  <span className="shrink-0 text-[length:var(--type-micro)] text-[color:var(--color-graphite)]/45">
                    {item.external ? "ภายนอก" : "ไป →"}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="px-4 py-8 text-center text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]/60">
            {query.trim() ? (
              <>
                ไม่พบผลลัพธ์สำหรับ &ldquo;{query.trim()}&rdquo;
                <br />
                <span className="text-[length:var(--type-caption)]">
                  ลองค้นหาแบบละเอียดที่{" "}
                  <a href="/search" className="text-[color:var(--color-bronze-dark)] hover:underline">
                    หน้าค้นหา
                  </a>
                </span>
              </>
            ) : (
              "พิมพ์เพื่อค้นหา - แนวคิด บทความ และหน้าต่าง ๆ"
            )}
          </div>
        )}

        {/* Footer hint */}
        <div className="flex items-center justify-between border-t border-[var(--color-bronze-dark)]/10 px-4 py-2 text-[length:var(--type-micro)] text-[color:var(--color-graphite)]/45">
          <span>
            <kbd className="mr-1 rounded border border-[var(--color-line)]/40 px-1 py-0.5">↑↓</kbd>
            นำทาง{" "}
            <kbd className="ml-1 rounded border border-[var(--color-line)]/40 px-1 py-0.5">↵</kbd>
            เลือก
          </span>
          <span>
            <kbd className="rounded border border-[var(--color-line)]/40 px-1 py-0.5">Esc</kbd>
            ปิด
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
}

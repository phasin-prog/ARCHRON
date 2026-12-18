"use client";

import { useMemo, useState } from "react";
import { useDebounce } from "@/lib/hooks/use-debounce";
import type { ExternalCategory } from "@/lib/content/utils/external-links";
import {
  SearchIcon,
  CloseIcon,
  ExternalLinkIcon,
  BookIcon,
  LinkIcon,
  SchoolIcon,
  GlobeIcon,
  SymbolIcon,
} from "@/components/icons";

function CategoryIcon({ icon }: { icon?: string }) {
  const className = "ds-icon ds-icon-lg shrink-0 text-[color:var(--color-bronze-dark)]";
  if (icon === "menu_book") return <BookIcon className={className} aria-hidden="true" />;
  if (icon === "link") return <LinkIcon className={className} aria-hidden="true" />;
  if (icon === "school") return <SchoolIcon className={className} aria-hidden="true" />;
  if (icon === "public") return <GlobeIcon className={className} aria-hidden="true" />;
  return <SymbolIcon className={className} aria-hidden="true" />;
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function ExternalLinksBrowser({ categories }: { categories: ExternalCategory[] }) {
  const [active, setActive] = useState<string>("all");
  const [query, setQuery] = useState("");

  const debouncedQuery = useDebounce(query, 200);
  const q = debouncedQuery.trim().toLowerCase();

  const hostCache = useMemo(() => {
    const cache = new Map<string, string>();
    for (const cat of categories) {
      for (const item of cat.items) {
        if (!cache.has(item.url)) {
          cache.set(item.url, hostOf(item.url));
        }
      }
    }
    return cache;
  }, [categories]);

  // กรองหมวดและรายการภายในหมวด
  const filtered = useMemo(() => {
    const matchedCats = categories
      .map((cat) => {
        // กรองรายการในแต่ละหมวด
        const matchedItems = cat.items.filter((item) => {
          if (!q) return true;
          const host = hostCache.get(item.url) ?? "";
          const inTitle = item.title.toLowerCase().includes(q);
          const inDesc = item.description.toLowerCase().includes(q);
          const inHost = host.toLowerCase().includes(q);
          const inTags = item.tags.some((t) => t.toLowerCase().includes(q));

          return inTitle || inDesc || inHost || inTags;
        });

        return {
          ...cat,
          items: matchedItems,
        };
      })
      .filter((cat) => cat.items.length > 0); // โชว์เฉพาะหมวดที่มีไอเท็มที่แมตช์

    // กรองตามฟิลเตอร์แท็บ
    if (active === "all") return matchedCats;
    return matchedCats.filter((c) => c.id === active);
  }, [categories, active, q, hostCache]);

  // นับจำนวนรวม
  const totalItemsCount = useMemo(() => {
    return filtered.reduce((acc, cat) => acc + cat.items.length, 0);
  }, [filtered]);

  const chip = (on: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-[length:var(--type-caption)] transition-colors duration-200 cursor-pointer ${
      on
        ? "border-[var(--color-bronze-dark)]/50 bg-[var(--color-bronze-dark)]/10 text-[color:var(--color-bronze-dark)]"
        : "border-[var(--color-ink)]/12 text-[color:var(--color-graphite)] hover:border-[var(--color-ink)]/25 hover:text-[color:var(--color-ink)]"
    }`;

  return (
    <div className="mt-8 space-y-6">
      {/* แท่งค้นหา */}
      <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-ink)]/12 bg-[var(--color-white)]/60 px-4 py-2.5 focus-within:border-[var(--color-bronze-dark)]/40 focus-within:ring-1 focus-within:ring-[var(--color-bronze-dark)]/20 transition-colors">
        <SearchIcon className="ds-icon text-[color:var(--color-bronze-dark)]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ค้นหาแหล่งข้อมูลภายนอก ชื่อหน่วยงาน แท็ก หรือเว็บไซต์..."
          aria-label="ค้นหาแหล่งข้อมูลภายนอก"
          className="w-full bg-transparent text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] focus-visible:outline-none placeholder:text-[color:var(--color-graphite)]/50"
        />
        {query ? (
          <button type="button" onClick={() => setQuery("")} aria-label="ล้างคำค้น" className="rounded-[var(--radius-md)] p-1 text-[color:var(--color-graphite)] hover:text-[color:var(--color-bronze-dark)] hover:bg-[var(--color-white)] focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/40 focus-visible:outline-none">
            <CloseIcon className="ds-icon ds-icon-sm" />
          </button>
        ) : null}
      </div>

      {/* ฟิลเตอร์หมวด */}
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setActive("all")} className={chip(active === "all")}>
          ทั้งหมด
        </button>
        {categories.map((c) => {
          // นับจำนวนไอเท็มก่อนกรองข้อความ เพื่อหรี่สีปุ่มหากไม่มีรายการตามหมวดเลย
          const hasItems = c.items.length > 0;
          return (
            <button
              key={c.id}
              type="button"
              disabled={!hasItems}
              onClick={() => setActive(c.id)}
              className={chip(active === c.id)}
            >
              {c.thaiLabel}
            </button>
          );
        })}
      </div>

      {/* แสดงผลรายการ */}
      {totalItemsCount === 0 ? (
        <div className="rounded-[var(--radius-md)] border border-[var(--color-ink)]/10 bg-[var(--color-white)]/30 p-12 text-center text-[color:var(--color-graphite)]/50">
          ไม่พบแหล่งข้อมูลภายนอกที่ตรงกับการค้นหาของคุณ
        </div>
      ) : (
        <div key={active} className="route-fade mt-10 space-y-14">
          {filtered.map((cat) => (
            <section key={cat.id} aria-labelledby={`cat-${cat.id}`}>
              <h2
                id={`cat-${cat.id}`}
                className="flex items-center gap-2.5 border-b border-[var(--color-line)]/20 pb-3 font-serif text-[length:var(--type-h3)] text-[color:var(--color-ink)]"
              >
                <CategoryIcon icon={cat.icon} />
                {cat.thaiLabel}
                <span className="text-[length:var(--type-body)] text-[color:var(--color-graphite)]/50">({cat.enLabel})</span>
                <span className="ml-auto text-[length:var(--type-body-sm)] font-normal text-[color:var(--color-graphite)]/40">
                  {cat.items.length} แหล่ง
                </span>
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((item) => {
                  const host = hostCache.get(item.url) ?? "";
                  return (
                    <a
                      key={item.url}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="archron-card group relative flex flex-col justify-between overflow-hidden p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-bronze-dark)]/45"
                    >
                      <div>
                        {/* host + external icon */}
                        <div className="flex items-center justify-between gap-3">
                          {host ? (
                            <span className="inline-flex min-w-0 items-center gap-1.5 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]/55">
                              <GlobeIcon className="ds-icon ds-icon-xs shrink-0 text-[color:var(--color-bronze-dark)]/70" aria-hidden="true" />
                              <span className="truncate">{host}</span>
                            </span>
                          ) : (
                            <span />
                          )}
                          <ExternalLinkIcon className="shrink-0 ds-icon ds-icon-sm text-[color:var(--color-graphite)]/40 transition-colors group-hover:text-[color:var(--color-bronze-dark)]" />
                        </div>

                        <h3 className="mt-3 font-serif text-[length:var(--type-body-lg)] leading-ds-h3 text-[color:var(--color-ink)] transition-colors group-hover:text-[color:var(--color-bronze-dark)]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[length:var(--type-caption)] leading-ds-body text-[color:var(--color-ink)]/85">
                          {item.description}
                        </p>

                        {item.tags.length > 0 ? (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {item.tags.map((t) => (
                              <span
                                key={t}
                                className="rounded bg-[var(--color-ink)]/[0.02] px-1.5 py-0.5 font-mono text-[length:var(--type-micro)] uppercase tracking-[0.06em] text-[color:var(--color-graphite)]/60 border border-[var(--color-line)]/10"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        ) : null}

                        {item.checkedAt && (
                          <span className="mt-3 text-[length:var(--type-micro)] font-mono text-[color:var(--color-graphite)]/40 block">
                            ตรวจสอบล่าสุดเมื่อ: {item.checkedAt}
                          </span>
                        )}
                      </div>

                      <span className="mt-5 flex items-center gap-1.5 border-t border-[var(--color-ink)]/8 pt-3 text-[length:var(--type-caption)] font-semibold text-[color:var(--color-bronze-dark)]">
                        เปิดลิงก์ภายนอก
                        <ExternalLinkIcon className="ds-icon ds-icon-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

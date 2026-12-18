"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CONCEPT_FAMILIES,
  type ConceptFamily,
} from "@/lib/content/core/seeds/concept-roots";
import { ArrowRightIcon, SearchIcon } from "@/components/icons";

type ActiveDetail = {
  badge: string;
  title: string;
  thai: string;
  etymology: string;
  desc: string;
  lineage: string;
  href: string;
};

function findInitialSelection(initialFocus?: string): {
  familyId: string | null;
  slug: string;
} {
  if (initialFocus) {
    for (const fam of CONCEPT_FAMILIES) {
      if (fam.id === initialFocus || fam.root.slug === initialFocus) {
        return { familyId: fam.id, slug: fam.root.slug };
      }
      for (const br of fam.branches) {
        if (br.slug === initialFocus) {
          return { familyId: fam.id, slug: br.slug };
        }
        for (const ch of br.children) {
          if (ch.slug === initialFocus) {
            return { familyId: fam.id, slug: ch.slug };
          }
        }
      }
    }
  }
  return {
    familyId: null, // Default: แสดงหน้าคั่นแบบ Card Design ก่อน
    slug: CONCEPT_FAMILIES[0].root.slug,
  };
}

function getActiveDetail(fam: ConceptFamily, selectedSlug: string): ActiveDetail {
  for (const br of fam.branches) {
    if (br.slug === selectedSlug) {
      return {
        badge: `แขนงหลัก · ${br.relation}`,
        title: br.title,
        thai: br.thai,
        etymology: br.etymology ?? `สืบทอดจาก ${fam.root.title}`,
        desc: br.desc,
        lineage: `${fam.root.title} → ${br.title}`,
        href: br.href,
      };
    }
    for (const ch of br.children) {
      if (ch.slug === selectedSlug) {
        return {
          badge: `แนวคิดสืบสาน · ${ch.relation}`,
          title: ch.title,
          thai: ch.thai,
          etymology: ch.etymology ?? `ต่อยอดจากแขนง ${br.title}`,
          desc: ch.desc,
          lineage: `${fam.root.title} → ${br.title} → ${ch.title}`,
          href: ch.href,
        };
      }
    }
  }

  return {
    badge: "รากแนวคิดต้นทาง (Origin Root)",
    title: fam.root.title,
    thai: fam.root.thai,
    etymology: fam.root.etymology,
    desc: fam.root.desc,
    lineage: `${fam.founder.label} · ${fam.sourceBook.label}`,
    href: fam.root.href,
  };
}

function countFamilyNodes(fam: ConceptFamily): number {
  const childCount = fam.branches.reduce((acc, b) => acc + b.children.length, 0);
  return 1 + fam.branches.length + childCount;
}

export function ConceptRootsTree({ initialFocus }: { initialFocus?: string }) {
  const router = useRouter();
  const initial = useMemo(() => findInitialSelection(initialFocus), [initialFocus]);
  const [familyId, setFamilyId] = useState<string | null>(initial.familyId);
  const [selectedSlug, setSelectedSlug] = useState(initial.slug);
  const [query, setQuery] = useState("");

  const family = useMemo(
    () => (familyId ? CONCEPT_FAMILIES.find((f) => f.id === familyId) ?? null : null),
    [familyId]
  );

  const activeDetail = useMemo(
    () => (family ? getActiveDetail(family, selectedSlug) : null),
    [family, selectedSlug]
  );

  const q = query.trim().toLowerCase();
  const isMatch = (text: string) => (q ? text.toLowerCase().includes(q) : false);

  const openFamily = (fam: ConceptFamily) => {
    setFamilyId(fam.id);
    setSelectedSlug(fam.root.slug);
    setQuery("");
    router.replace(`/constellation?focus=${fam.id}`, { scroll: false });
  };

  const backToHub = () => {
    setFamilyId(null);
    setQuery("");
    router.replace("/constellation", { scroll: false });
  };

  // ── Stage 1: Card Design Landing Gate (หน้าคั่นก่อนเข้าผังตระกูล) ─────────
  if (!family || !activeDetail) {
    const filteredFamilies = CONCEPT_FAMILIES.filter((fam) => {
      if (!q) return true;
      const hay = [
        fam.name,
        fam.founder.label,
        fam.root.title,
        fam.root.thai,
        ...fam.branches.flatMap((b) => [b.title, b.thai, ...b.children.map((c) => `${c.title} ${c.thai}`)]),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    return (
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]">
            เลือก <strong className="text-[color:var(--color-ink)]">ตระกูลแนวคิดหลัก</strong> ด้านล่างเพื่อเปิดดูแผนผังสายตระกูลและรากที่มา
          </p>
          <div className="relative w-full sm:w-72">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 ds-icon ds-icon-sm -translate-y-1/2 text-[color:var(--color-graphite)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาตระกูลหรือรากแนวคิด..."
              aria-label="ค้นหาตระกูลแนวคิด"
              className="w-full rounded-full border border-[var(--color-line)] bg-[var(--color-white)] py-2 pl-9 pr-4 text-[length:var(--type-caption)] text-[color:var(--color-ink)] placeholder:text-[color:var(--color-graphite)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
            />
          </div>
        </div>

        {filteredFamilies.length === 0 ? (
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-10 text-center">
            <p className="font-serif text-[length:var(--type-body)] font-medium text-[color:var(--color-ink)]">
              ไม่พบตระกูลแนวคิดที่ตรงกับคำค้นหา
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 rounded-full bg-[var(--color-bronze-dark)] px-4 py-2 text-[length:var(--type-caption)] font-medium text-[color:var(--color-paper)]"
            >
              แสดงตระกูลทั้งหมด
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredFamilies.map((fam) => {
              const totalNodes = countFamilyNodes(fam);
              return (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => openFamily(fam)}
                  className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--color-bronze)]/60 hover:bg-[var(--color-paper)] "
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[var(--color-bronze)]/15 px-2.5 py-0.5 text-[length:var(--type-micro)] font-semibold text-[color:var(--color-bronze-dark)]">
                        Origin Root
                      </span>
                      <span className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
                        {totalNodes} แนวคิดในสาย
                      </span>
                    </div>

                    <h2 className="mt-4 font-serif text-[length:var(--type-h3)] font-semibold text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
                      {fam.root.title}
                    </h2>
                    <p className="mt-1 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)]">{fam.root.thai}</p>
                    <p className="mt-1 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">{fam.name}</p>

                    <p className="mt-3 line-clamp-2 text-[length:var(--type-body-sm)] leading-ds-body text-[color:var(--color-ink)]">
                      {fam.root.desc}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {fam.branches.map((br) => (
                        <span
                          key={br.slug}
                          className="rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] px-2.5 py-0.5 text-[length:var(--type-micro)] text-[color:var(--color-graphite)]"
                        >
                          {br.title}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--color-line)]/60 pt-4 text-[length:var(--type-caption)]">
                    <span className="text-[color:var(--color-graphite)] truncate max-w-[60%]">
                      {fam.founder.label}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[color:var(--color-bronze-dark)]">
                      ดูสายตระกูล <ArrowRightIcon className="ds-icon ds-icon-xs" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // ── Stage 2: Selected Family Lineage Tree + Inspector ────────────────────
  return (
    <div className="space-y-6">
      {/* Top Bar: Back to Card Hub + Family Switcher + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={backToHub}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-line)] bg-[var(--color-white)] px-3.5 py-1.5 text-[length:var(--type-caption)] font-medium text-[color:var(--color-ink)] transition-colors hover:border-[var(--color-bronze-dark)] hover:text-[color:var(--color-bronze-dark)]"
          >
            ← กลับไปเลือกตระกูลทั้งหมด
          </button>
          <span className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)] hidden sm:inline">|</span>
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="สลับตระกูลแนวคิด">
            {CONCEPT_FAMILIES.map((f) => {
              const active = f.id === family.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => openFamily(f)}
                  className={`rounded-full border px-3 py-1.5 text-[length:var(--type-caption)] font-medium transition-colors ${
                    active
                      ? "border-[var(--color-bronze)] bg-[var(--color-bronze)]/15 text-[color:var(--color-ink)]"
                      : "border-[var(--color-line)] bg-[var(--color-white)] text-[color:var(--color-graphite)] hover:border-[var(--color-bronze-dark)]/40 hover:text-[color:var(--color-ink)]"
                  }`}
                >
                  {f.root.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative w-full sm:w-60">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 ds-icon ds-icon-sm -translate-y-1/2 text-[color:var(--color-graphite)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาในสายตระกูล..."
            aria-label="ค้นหาแนวคิดในตระกูล"
            className="w-full rounded-full border border-[var(--color-line)] bg-[var(--color-white)] py-1.5 pl-9 pr-4 text-[length:var(--type-caption)] text-[color:var(--color-ink)] placeholder:text-[color:var(--color-graphite)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
          />
        </div>
      </div>

      {/* Main Split: 3-Tier Lineage Tree + Side Inspector */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 sm:p-6 space-y-6">
          {/* Founder & Source Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-line)]/60 pb-3 text-[length:var(--type-caption)]">
            <div className="flex flex-wrap items-center gap-2">
              {family.founder.href ? (
                <Link
                  href={family.founder.href}
                  className="inline-flex items-center gap-1 rounded-full bg-thinker/10 px-2.5 py-0.5 font-medium text-thinker hover:underline"
                >
                  ผู้วางรากฐาน: {family.founder.label}
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-thinker/10 px-2.5 py-0.5 font-medium text-thinker">
                  ผู้วางรากฐาน: {family.founder.label}
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-book/10 px-2.5 py-0.5 font-medium text-book">
                ตำราหลัก: {family.sourceBook.label}
              </span>
            </div>
            <span className="text-[color:var(--color-graphite)]">สายตระกูล 3 ระดับ</span>
          </div>

          {/* Tier 1: Origin Root */}
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => setSelectedSlug(family.root.slug)}
              className={`w-full max-w-md rounded-[var(--radius-lg)] border-2 p-4 text-center transition-all ${
                selectedSlug === family.root.slug
                  ? "border-[var(--color-bronze)] bg-[var(--color-bronze)]/10 "
                  : "border-[var(--color-bronze)]/40 bg-[var(--color-paper)] hover:border-[var(--color-bronze)]"
              } ${isMatch(family.root.title + family.root.thai) ? "ring-2 ring-[var(--color-bronze-dark)]" : ""}`}
            >
              <span className="text-[length:var(--type-caption)] font-semibold text-[color:var(--color-bronze-dark)]">
                1. รากแนวคิดต้นทาง (Origin Root)
              </span>
              <div className="mt-1 font-serif text-[length:var(--type-body-lg)] font-semibold text-[color:var(--color-ink)]">
                {family.root.title}
              </div>
              <div className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">{family.root.thai}</div>
            </button>

            <svg viewBox="0 0 400 36" className="h-8 w-full max-w-md" aria-hidden="true">
              <line x1="200" y1="0" x2="200" y2="16" stroke="var(--color-bronze)" strokeWidth="1.5" />
              <line x1="100" y1="16" x2="300" y2="16" stroke="var(--color-bronze-dark)" strokeWidth="1.5" />
              <line x1="100" y1="16" x2="100" y2="36" stroke="var(--color-bronze-dark)" strokeWidth="1.5" />
              <line x1="300" y1="16" x2="300" y2="36" stroke="var(--color-bronze-dark)" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Tier 2 & 3: Core Branches & Derived Concepts */}
          <div className="grid gap-4 md:grid-cols-2">
            {family.branches.map((br) => {
              const brSel = selectedSlug === br.slug;
              return (
                <div
                  key={br.slug}
                  className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-paper)] p-4 space-y-3"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(br.slug)}
                    className={`w-full rounded-[var(--radius-md)] border p-3 text-left transition-all ${
                      brSel
                        ? "border-[var(--color-bronze-dark)] bg-[var(--color-bronze-dark)]/10"
                        : "border-[var(--color-line)] bg-[var(--color-white)] hover:border-[var(--color-bronze-dark)]/50"
                    } ${isMatch(br.title + br.thai) ? "ring-2 ring-[var(--color-bronze-dark)]" : ""}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[length:var(--type-caption)] font-semibold text-[color:var(--color-bronze-dark)]">2. แขนงหลัก</span>
                      <span className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
                        {br.children.length} แนวคิดสืบสาน
                      </span>
                    </div>
                    <div className="mt-1 font-serif text-[length:var(--type-body)] font-semibold text-[color:var(--color-ink)]">
                      {br.title}
                    </div>
                    <div className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">{br.thai}</div>
                  </button>

                  {/* Tier 3 Children */}
                  <div className="space-y-2 border-l-2 border-[var(--color-bronze-dark)]/30 pl-3">
                    {br.children.map((ch) => {
                      const chSel = selectedSlug === ch.slug;
                      return (
                        <button
                          key={ch.slug}
                          type="button"
                          onClick={() => setSelectedSlug(ch.slug)}
                          className={`w-full rounded-[var(--radius-md)] border p-2.5 text-left transition-all ${
                            chSel
                              ? "border-[var(--color-bronze-dark)] bg-[var(--color-bronze-dark)]/10"
                              : "border-[var(--color-line)] bg-[var(--color-white)] hover:border-[var(--color-bronze-dark)]/50"
                          } ${isMatch(ch.title + ch.thai) ? "ring-2 ring-[var(--color-bronze-dark)]" : ""}`}
                        >
                          <div className="font-serif text-[length:var(--type-body-sm)] font-semibold text-[color:var(--color-ink)]">
                            {ch.title}
                          </div>
                          <div className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">{ch.thai}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Side Inspector Card */}
        <aside className="lg:col-span-4 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-[var(--color-bronze-dark)]/10 px-3 py-1 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)]">
              {activeDetail.badge}
            </span>
            <div>
              <h2 className="font-serif text-[length:var(--type-h3)] font-semibold text-[color:var(--color-ink)]">
                {activeDetail.title}
              </h2>
              <p className="mt-0.5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-bronze-dark)]">{activeDetail.thai}</p>
            </div>
            <div className="rounded-[var(--radius-lg)] bg-[var(--color-paper)] p-3.5 space-y-1.5 text-[length:var(--type-caption)]">
              <div>
                <strong className="text-[color:var(--color-ink)]">สายตระกูล: </strong>
                <span className="text-[color:var(--color-graphite)]">{activeDetail.lineage}</span>
              </div>
              <div>
                <strong className="text-[color:var(--color-ink)]">รากศัพท์ / ที่มา: </strong>
                <span className="text-[color:var(--color-graphite)]">{activeDetail.etymology}</span>
              </div>
            </div>
            <p className="text-[length:var(--type-body-sm)] leading-ds-body text-[color:var(--color-ink)]">{activeDetail.desc}</p>
          </div>

          <div className="border-t border-[var(--color-line)] pt-4">
            <Link
              href={activeDetail.href}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-bronze-dark)] px-5 py-2.5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-paper)] transition-opacity hover:opacity-95"
            >
              เปิดอ่านเนื้อหาฉบับเต็ม
              <ArrowRightIcon className="ds-icon ds-icon-sm" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

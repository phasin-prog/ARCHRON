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
          <p className="text-sm text-text-secondary">
            เลือก <strong className="text-text-heading">ตระกูลแนวคิดหลัก</strong> ด้านล่างเพื่อเปิดดูแผนผังสายตระกูลและรากที่มา
          </p>
          <div className="relative w-full sm:w-72">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 ds-icon ds-icon-sm -translate-y-1/2 text-text-secondary" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาตระกูลหรือรากแนวคิด..."
              aria-label="ค้นหาตระกูลแนวคิด"
              className="w-full rounded-full border border-border bg-bg-card py-2 pl-9 pr-4 text-xs text-text-heading placeholder:text-text-secondary focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {filteredFamilies.length === 0 ? (
          <div className="rounded-2xl border border-border bg-bg-card p-10 text-center">
            <p className="font-serif text-base font-medium text-text-heading">
              ไม่พบตระกูลแนวคิดที่ตรงกับคำค้นหา
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 rounded-full bg-accent px-4 py-2 text-xs font-medium text-text-inverse"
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
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-bg-card p-6 text-left transition-all hover:-translate-y-0.5 hover:border-premium/60 hover:bg-bg-elevated hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-premium/15 px-2.5 py-0.5 text-[length:var(--type-micro)] font-semibold uppercase tracking-wider text-premium">
                        Origin Root
                      </span>
                      <span className="text-xs text-text-secondary">
                        {totalNodes} แนวคิดในสาย
                      </span>
                    </div>

                    <h2 className="mt-4 font-serif text-2xl font-bold text-text-heading group-hover:text-accent">
                      {fam.root.title}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-accent">{fam.root.thai}</p>
                    <p className="mt-1 text-xs text-text-secondary">{fam.name}</p>

                    <p className="mt-3 line-clamp-2 text-sm leading-ds-body text-text-body">
                      {fam.root.desc}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {fam.branches.map((br) => (
                        <span
                          key={br.slug}
                          className="rounded-full border border-border bg-bg px-2.5 py-0.5 text-[length:var(--type-micro)] text-text-secondary"
                        >
                          {br.title}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4 text-xs">
                    <span className="text-text-secondary truncate max-w-[60%]">
                      {fam.founder.label}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-accent">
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
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-card px-3.5 py-1.5 text-xs font-medium text-text-heading transition-colors hover:border-accent hover:text-accent"
          >
            ← กลับไปเลือกตระกูลทั้งหมด
          </button>
          <span className="text-xs text-text-secondary hidden sm:inline">|</span>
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
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-premium bg-premium/15 text-text-heading"
                      : "border-border bg-bg-card text-text-secondary hover:border-accent/40 hover:text-text-heading"
                  }`}
                >
                  {f.root.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative w-full sm:w-60">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 ds-icon ds-icon-sm -translate-y-1/2 text-text-secondary" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาในสายตระกูล..."
            aria-label="ค้นหาแนวคิดในตระกูล"
            className="w-full rounded-full border border-border bg-bg-card py-1.5 pl-9 pr-4 text-xs text-text-heading placeholder:text-text-secondary focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Main Split: 3-Tier Lineage Tree + Side Inspector */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 rounded-2xl border border-border bg-bg-card p-5 sm:p-6 space-y-6">
          {/* Founder & Source Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3 text-xs">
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
            <span className="text-text-secondary">สายตระกูล 3 ระดับ</span>
          </div>

          {/* Tier 1: Origin Root */}
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => setSelectedSlug(family.root.slug)}
              className={`w-full max-w-md rounded-xl border-2 p-4 text-center transition-all ${
                selectedSlug === family.root.slug
                  ? "border-premium bg-premium/10 shadow-sm"
                  : "border-premium/40 bg-bg hover:border-premium"
              } ${isMatch(family.root.title + family.root.thai) ? "ring-2 ring-accent" : ""}`}
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-premium">
                1. รากแนวคิดต้นทาง (Origin Root)
              </span>
              <div className="mt-1 font-serif text-lg font-bold text-text-heading">
                {family.root.title}
              </div>
              <div className="text-xs text-text-secondary">{family.root.thai}</div>
            </button>

            <svg viewBox="0 0 400 36" className="h-8 w-full max-w-md" aria-hidden="true">
              <line x1="200" y1="0" x2="200" y2="16" stroke="var(--color-premium)" strokeWidth="1.5" />
              <line x1="100" y1="16" x2="300" y2="16" stroke="var(--color-accent)" strokeWidth="1.5" />
              <line x1="100" y1="16" x2="100" y2="36" stroke="var(--color-accent)" strokeWidth="1.5" />
              <line x1="300" y1="16" x2="300" y2="36" stroke="var(--color-accent)" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Tier 2 & 3: Core Branches & Derived Concepts */}
          <div className="grid gap-4 md:grid-cols-2">
            {family.branches.map((br) => {
              const brSel = selectedSlug === br.slug;
              return (
                <div
                  key={br.slug}
                  className="rounded-xl border border-border bg-bg p-4 space-y-3"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(br.slug)}
                    className={`w-full rounded-lg border p-3 text-left transition-all ${
                      brSel
                        ? "border-accent bg-accent/10"
                        : "border-border bg-bg-card hover:border-accent/50"
                    } ${isMatch(br.title + br.thai) ? "ring-2 ring-accent" : ""}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-accent">2. แขนงหลัก</span>
                      <span className="text-xs text-text-secondary">
                        {br.children.length} แนวคิดสืบสาน
                      </span>
                    </div>
                    <div className="mt-1 font-serif text-base font-bold text-text-heading">
                      {br.title}
                    </div>
                    <div className="text-xs text-text-secondary">{br.thai}</div>
                  </button>

                  {/* Tier 3 Children */}
                  <div className="space-y-2 border-l-2 border-accent/30 pl-3">
                    {br.children.map((ch) => {
                      const chSel = selectedSlug === ch.slug;
                      return (
                        <button
                          key={ch.slug}
                          type="button"
                          onClick={() => setSelectedSlug(ch.slug)}
                          className={`w-full rounded-lg border p-2.5 text-left transition-all ${
                            chSel
                              ? "border-accent bg-accent/10"
                              : "border-border bg-bg-card hover:border-accent/50"
                          } ${isMatch(ch.title + ch.thai) ? "ring-2 ring-accent" : ""}`}
                        >
                          <div className="font-serif text-sm font-semibold text-text-heading">
                            {ch.title}
                          </div>
                          <div className="text-xs text-text-secondary">{ch.thai}</div>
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
        <aside className="lg:col-span-4 rounded-2xl border border-border bg-bg-card p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
              {activeDetail.badge}
            </span>
            <div>
              <h2 className="font-serif text-2xl font-bold text-text-heading">
                {activeDetail.title}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-accent">{activeDetail.thai}</p>
            </div>
            <div className="rounded-xl bg-bg-elevated p-3.5 space-y-1.5 text-xs">
              <div>
                <strong className="text-text-heading">สายตระกูล: </strong>
                <span className="text-text-secondary">{activeDetail.lineage}</span>
              </div>
              <div>
                <strong className="text-text-heading">รากศัพท์ / ที่มา: </strong>
                <span className="text-text-secondary">{activeDetail.etymology}</span>
              </div>
            </div>
            <p className="text-sm leading-ds-body text-text-body">{activeDetail.desc}</p>
          </div>

          <div className="border-t border-border pt-4">
            <Link
              href={activeDetail.href}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-text-inverse transition-opacity hover:opacity-95"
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

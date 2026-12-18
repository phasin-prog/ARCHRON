"use client";

import { useState, useMemo, memo } from "react";
import type { ContentEntry } from "@/types/content";
import { disciplineMeta, type DisciplineKey } from "@/components/discipline-meta";
import Link from "next/link";
import {
  ArrowRightIcon,
  TrendingUpIcon,
  ClockIcon,
  DiscoverIcon,
  ShuffleIcon,
} from "@/components/icons";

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
  return "philosophy";
}

const ExploreEntryCard = memo(function ExploreEntryCard({ entry }: { entry: ContentEntry }) {
  const discKey = frameworkToDiscipline(entry.framework);
  const meta = disciplineMeta(discKey);
  const href = entry.contentType === "concept" ? `/concepts/${entry.slug}` : `/articles/${entry.slug}`;
  return (
    <Link
      href={href}
      className="archron-card group relative flex flex-col justify-between p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-bronze-dark)]/50 border-t-2"
      style={{ borderTopColor: meta.accent } as React.CSSProperties}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 text-[length:var(--type-micro)] font-medium tracking-wider text-[color:var(--color-graphite)]">
          <span className="uppercase" style={{ color: meta.accent }}>
            {entry.framework ?? entry.contentType}
          </span>
          <span className="rounded bg-[var(--color-white)]/80 px-2 py-0.5 text-[length:var(--type-micro)] text-[color:var(--color-graphite)]">
            {entry.contentType === "concept" ? "แนวคิด" : "บทความ"}
          </span>
        </div>
        <h3 className="font-serif text-[length:var(--type-body-lg)] leading-ds-h3 text-[color:var(--color-ink)] transition-colors group-hover:text-[color:var(--color-bronze-dark)]">
          {entry.title}
        </h3>
        {entry.subtitle && (
          <p className="line-clamp-2 text-[length:var(--type-caption)] leading-ds-body text-[color:var(--color-graphite)]">
            {entry.subtitle}
          </p>
        )}
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-[var(--color-ink)]/10 pt-3 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
        <span>{entry.mainThinkers?.[0] ?? "ARCHRON"}</span>
        <span className="inline-flex items-center gap-1 text-[color:var(--color-bronze-dark)] opacity-80 group-hover:opacity-100 transition-opacity">
          อ่านต่อ
          <ArrowRightIcon className="ds-icon ds-icon-xs transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
});

type ExploreTab = "trending" | "latest" | "popular" | "random";

export function ExploreHub({ entries }: { entries: ContentEntry[] }) {
  const [activeTab, setActiveTab] = useState<ExploreTab>("trending");
  const [randomSeed, setRandomSeed] = useState<number>(0);

  // คัดแยกตาม Tab
  const displayedEntries = useMemo(() => {
    if (entries.length === 0) return [];
    
    if (activeTab === "latest") {
      return [...entries].sort((a, b) => {
        const da = a.updatedAt || a.publishedAt || "";
        const db = b.updatedAt || b.publishedAt || "";
        return db.localeCompare(da);
      });
    }

    if (activeTab === "popular") {
      // คัดสรรเนื้อหาหลักหรือแนวคิดลึกซึ้ง
      return entries.filter((e) => e.difficulty === "intermediate" || e.difficulty === "advanced");
    }

    if (activeTab === "random") {
    // สุ่มสับเปลี่ยนรายการจากข้อมูลที่มีอยู่
      const shuffled = [...entries];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.sin(randomSeed + i * 9999) * 10000) % (i + 1);
        const absJ = Math.abs(j);
        const temp = shuffled[i];
        shuffled[i] = shuffled[absJ];
        shuffled[absJ] = temp;
      }
      return shuffled.slice(0, 12);
    }

    // Default: trending (กระแสยอดนิยม)
    return entries.slice(0, 18);
  }, [entries, activeTab, randomSeed]);

  const handleRandomize = () => {
    setRandomSeed(Date.now());
  };

  return (
    <div className="space-y-8">
      {/* ส่วนควบคุม Tabs และ ปุ่มสุ่ม */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--color-ink)]/10 pb-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="หมวดหมู่การสำรวจ">
          {[
            { id: "trending", label: "รายการในคลัง", Icon: TrendingUpIcon },
            { id: "latest", label: "ปรับปรุงล่าสุด", Icon: ClockIcon },
            { id: "popular", label: "เนื้อหาอ่านลึก", Icon: DiscoverIcon },
            { id: "random", label: "สุ่มรายการ", Icon: ShuffleIcon },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            const TabIcon = tab.Icon;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveTab(tab.id as ExploreTab);
                  if (tab.id === "random") handleRandomize();
                }}
                className={`inline-flex items-center gap-2 rounded-[var(--radius-md)] px-4 py-2.5 text-[length:var(--type-body-sm)] font-medium transition-all ${
                  isActive
                    ? "bg-[var(--color-bronze-dark)]/15 text-[color:var(--color-bronze-dark)] border border-[var(--color-bronze-dark)]/45 "
                    : "bg-[var(--color-white)]/40 text-[color:var(--color-graphite)] hover:bg-[var(--color-white)] hover:text-[color:var(--color-ink)] border border-transparent"
                }`}
              >
                <TabIcon className="ds-icon ds-icon-sm shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === "random" && (
          <button
            onClick={handleRandomize}
            className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-bronze-dark)]/30 bg-[var(--color-white)] px-3.5 py-2 text-[length:var(--type-caption)] text-[color:var(--color-bronze-dark)] hover:bg-[var(--color-bronze-dark)]/10 transition-colors self-start sm:self-auto"
          >
            <ShuffleIcon className="ds-icon ds-icon-xs shrink-0" aria-hidden="true" />
            <span>สุ่มรายการอีกครั้ง</span>
          </button>
        )}
      </div>

      {/* คำอธิบายประจำ Tab */}
      <div className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
        {activeTab === "trending" && "รายการที่แสดงจากคลังความรู้ ARCHRON"}
        {activeTab === "latest" && "เรียงตามวันที่ปรับปรุงหรือเผยแพร่"}
        {activeTab === "popular" && "รายการระดับกลางและระดับสูง"}
        {activeTab === "random" && "สุ่มรายการจากคลังเพื่อเปลี่ยนหัวข้อที่กำลังอ่าน"}
      </div>

      {/* Grid การ์ดความรู้ */}
      {displayedEntries.length === 0 ? (
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-ink)]/10 bg-[var(--color-white)]/30 p-12 text-center text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]">
          ยังไม่มีข้อมูลในหมวดหมู่นี้
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedEntries.map((e) => (
            <ExploreEntryCard key={e.slug} entry={e} />
          ))}
        </div>
      )}
    </div>
  );
}

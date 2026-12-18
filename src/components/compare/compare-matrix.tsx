"use client";

import { useState, useMemo } from "react";
import type { ContentEntry } from "@/types/content";
import { disciplineMeta, type DisciplineKey } from "@/components/discipline-meta";
import { contentEntryHref, isLibraryEntry } from "@/lib/content/routing";
import Link from "next/link";
import { PersonIcon, SchoolIcon, SymbolIcon, ArrowRightIcon } from "@/components/icons";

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

export function CompareMatrix({ entries }: { entries: ContentEntry[] }) {
  const libraryEntries = useMemo(() => entries.filter(isLibraryEntry), [entries]);
  const [slugA, setSlugA] = useState<string>(() => libraryEntries[0]?.slug ?? "");
  const [slugB, setSlugB] = useState<string>(
    () => libraryEntries[1]?.slug ?? libraryEntries[0]?.slug ?? "",
  );
  const [searchFilter, setSearchFilter] = useState<string>("");

  const itemA = useMemo(
    () => libraryEntries.find((entry) => entry.slug === slugA),
    [libraryEntries, slugA],
  );
  const itemB = useMemo(
    () => libraryEntries.find((entry) => entry.slug === slugB),
    [libraryEntries, slugB],
  );

  const filteredOptions = useMemo(() => {
    if (!searchFilter.trim()) return libraryEntries;
    const q = searchFilter.trim().toLowerCase();
    return libraryEntries.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        (e.subtitle && e.subtitle.toLowerCase().includes(q)) ||
        (e.framework && e.framework.toLowerCase().includes(q))
    );
  }, [libraryEntries, searchFilter]);

  const renderColumn = (item?: ContentEntry, sideLabel?: string, onSelect?: (slug: string) => void, currentSlug?: string) => {
    if (!item) return <div className="p-8 text-center text-[color:var(--color-graphite)]">กรุณาเลือกมโนทัศน์หรือบทความเพื่อเปรียบเทียบ</div>;

    const discKey = frameworkToDiscipline(item.framework);
    const meta = disciplineMeta(discKey);
    const href = contentEntryHref(item);

    return (
      <div className="archron-panel relative flex flex-col justify-between p-6 sm:p-8 space-y-6">
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-[3px] rounded-t"
          style={{ backgroundColor: meta.accent }}
        />

        {/* ตัวเลือกเปลี่ยนหัวข้อ */}
        <div className="border-b border-[var(--color-ink)]/10 pb-4">
          <label htmlFor={`compare-select-${currentSlug}`} className="block text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80 mb-2">
            {sideLabel}
          </label>
          <select
            id={`compare-select-${currentSlug}`}
            value={currentSlug}
            onChange={(e) => onSelect?.(e.target.value)}
            className="w-full rounded-[var(--radius-md)] border border-[var(--color-ink)]/20 bg-[var(--color-white)] px-3 py-2 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] outline-none focus:border-[var(--color-bronze-dark)]"
          >
            {libraryEntries.map((e) => (
              <option key={e.slug} value={e.slug}>
                {e.title} ({e.framework ?? e.contentType})
              </option>
            ))}
          </select>
        </div>

        {/* ข้อมูลประจำตัว Identity */}
        <div className="space-y-2">
          <span className="text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80" style={{ color: meta.accent }}>
            {item.framework ?? item.contentType}
          </span>
          <h2 className="font-serif text-[length:var(--type-h3)] text-[color:var(--color-ink)]">{item.title}</h2>
          {item.subtitle && <p className="text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]">{item.subtitle}</p>}
        </div>

        {/* ตารางเปรียบเทียบบริบท Context & Relationship */}
        <dl className="grid grid-cols-1 gap-4 rounded-[var(--radius-md)] bg-[var(--color-white)]/40 p-4 text-[length:var(--type-caption)]">
          <div>
            <dt className="flex items-center gap-1.5 font-semibold text-[color:var(--color-graphite)]">
              <span style={{ color: meta.accent }}>
                <PersonIcon className="ds-icon ds-icon-sm" />
              </span>
              นักคิดหลัก
            </dt>
            <dd className="mt-1 text-[color:var(--color-ink)]">{item.mainThinkers?.join(", ") || "ไม่ระบุเฉพาะเจาะจง"}</dd>
          </div>

          <div>
            <dt className="flex items-center gap-1.5 font-semibold text-[color:var(--color-graphite)]">
              <span style={{ color: meta.accent }}>
                <SchoolIcon className="ds-icon ds-icon-sm" />
              </span>
              สำนักคิด / กรอบแนวคิด
            </dt>
            <dd className="mt-1 text-[color:var(--color-ink)]">{item.school ?? item.framework ?? "ทั่วไป"}</dd>
          </div>

          <div>
            <dt className="font-semibold text-[color:var(--color-graphite)]">ระดับการอ่าน</dt>
            <dd className="mt-1 uppercase text-[color:var(--color-bronze-dark)]">{item.difficulty}</dd>
          </div>
        </dl>

        {/* เนื้อหาข้อความสรุป */}
        <div className="space-y-2 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-ink)]">
          <h3 className="text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80">คำอธิบายโดยย่อ</h3>
          <p className="line-clamp-6">{item.visualExplanation ?? item.technicalMeaning ?? "อ่านฉบับเต็มเพื่อดูรายละเอียดของรายการนี้"}</p>
        </div>

        {/* ปุ่มไปหน้าอ่านฉบับเต็ม */}
        <div className="pt-4 border-t border-[var(--color-ink)]/10">
          <Link
            href={href}
            className="inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-bronze-dark)]/40 bg-[var(--color-bronze-dark)]/10 px-4 py-2.5 text-[length:var(--type-body-sm)] font-semibold text-[color:var(--color-bronze-dark)] transition-colors hover:bg-[var(--color-bronze-dark)]/20"
          >
            อ่านฉบับเต็ม
            <ArrowRightIcon className="ds-icon ds-icon-sm" />
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* ส่วนกรองคำค้นหาในเมนูเปรียบเทียบ */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-[var(--radius-lg)] bg-[var(--color-white)]/30 p-4 border border-[var(--color-ink)]/10">
        <div className="text-[length:var(--type-body-sm)] text-[color:var(--color-ink)]">
          <span className="font-serif text-[length:var(--type-body)] text-[color:var(--color-bronze-dark)]">เปรียบเทียบรายการในคลัง</span>
          <p className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)] mt-0.5">เลือกสองรายการเพื่อดูข้อมูลที่เหมือนและต่างกัน</p>
        </div>
      </div>

      {/* Grid 2 คอลัมน์เปรียบเทียบ */}
      <div className="grid gap-6 lg:grid-cols-2 items-start">
        {renderColumn(itemA, "รายการที่หนึ่ง", setSlugA, slugA)}
        {renderColumn(itemB, "รายการที่สอง", setSlugB, slugB)}
      </div>
    </div>
  );
}

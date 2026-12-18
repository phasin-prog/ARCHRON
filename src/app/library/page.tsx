import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getAllDisciplines, getPublishedLibraryEntries } from "@/lib/content/core/loader";
import { LibraryBrowser } from "@/components/library/library-browser";
import { Breadcrumb } from "@/components/breadcrumb";
import { ArrowRightIcon } from "@/components/icons";
import { EXPLORE_LINKS } from "@/lib/navigation/site-map";

export const metadata: Metadata = {
  title: "คลังความรู้ (Library) | ARCHRON",
  description: "สำรวจบทความ แนวคิด หนังสือ เส้นทางการอ่าน และแหล่งอ้างอิงทั้งหมดในคลังความรู้ ARCHRON",
};

export const revalidate = 300;

export default function LibraryPage() {
  const entries = getPublishedLibraryEntries();
  const disciplines = getAllDisciplines();

  return (
    <main className="mx-auto max-w-[var(--container-main)] px-5 py-10 sm:px-8 lg:px-12">
      <Breadcrumb items={[{ label: "หน้าแรก", href: "/" }, { label: "คลังความรู้" }]} />
      <header className="mt-4 mb-8 border-b border-[var(--color-line)] pb-6">
        <p className="ds-num text-[length:var(--type-caption)] font-medium uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
          Knowledge Library
        </p>
        <h1 className="mt-2 text-[length:var(--type-h1)] font-semibold tracking-[-0.025em] text-[color:var(--color-ink)] sm:text-[length:var(--type-h1)]">
          คลังความรู้ ARCHRON
        </h1>
        <p className="mt-2 max-w-2xl text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
          รวบรวมบทความ แนวคิด หนังสือ นักปราชญ์ และแหล่งอ้างอิงที่เผยแพร่แล้ว
          สามารถกรองตามศาสตร์ ประเภทเนื้อหา หัวข้อ และระดับความซับซ้อนได้ทันที
        </p>
      </header>

      <nav aria-label="สำรวจคลังความรู้เพิ่มเติม" className="mb-8">
        <h2 className="text-[length:var(--type-caption)] font-semibold uppercase tracking-[0.08em] text-[color:var(--color-bronze-dark)]">
          สำรวจคลังความรู้
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {EXPLORE_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                title={item.description}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--color-line)] bg-[var(--color-white)] px-3.5 py-1.5 text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite)] transition-colors hover:border-[var(--color-bronze)] hover:text-[color:var(--color-ink)]"
              >
                {item.label}
                <ArrowRightIcon className="ds-icon ds-icon-xs" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Suspense fallback={<div className="h-64 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)]" />}>
        <LibraryBrowser entries={entries} disciplines={disciplines} />
      </Suspense>
    </main>
  );
}

import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllDisciplines, getPublishedLibraryEntries } from "@/lib/content/core/loader";
import { LibraryBrowser } from "@/components/library/library-browser";
import { Breadcrumb } from "@/components/breadcrumb";

export const metadata: Metadata = {
  title: "คลังความรู้ (Library) — ARCHRON",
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
        <p className="ds-num text-[12px] font-medium uppercase tracking-[0.06em] text-[var(--color-bronze-dark)]">
          Knowledge Library
        </p>
        <h1 className="mt-2 text-[32px] font-semibold tracking-[-0.025em] text-[var(--color-ink)] sm:text-[40px]">
          คลังความรู้ ARCHRON
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-[1.7] text-[var(--color-graphite)]">
          รวบรวมบทความ แนวคิด หนังสือ นักปราชญ์ และแหล่งอ้างอิงที่เผยแพร่แล้ว
          สามารถกรองตามศาสตร์ ประเภทเนื้อหา หัวข้อ และระดับความซับซ้อนได้ทันที
        </p>
      </header>

      <Suspense fallback={<div className="h-64 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)]" />}>
        <LibraryBrowser entries={entries} disciplines={disciplines} />
      </Suspense>
    </main>
  );
}

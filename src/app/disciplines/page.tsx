import type { Metadata } from "next";
import Link from "next/link";
import { getAllDisciplines, getPublishedLibraryEntries } from "@/lib/content/core/loader";
import { Breadcrumb } from "@/components/breadcrumb";
import { ArrowRightIcon, SchoolIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "แขนงวิชา (Disciplines) | ARCHRON",
  description: "ภาพรวม 9 แขนงศาสตร์ที่ ARCHRON ศึกษา พร้อมขอบเขตการศึกษาและจำนวนเนื้อหาในคลังความรู้",
};

export const revalidate = 300;

export default function DisciplinesPage() {
  const disciplines = getAllDisciplines();
  const entries = getPublishedLibraryEntries();

  return (
    <main className="mx-auto max-w-[var(--container-main)] px-5 py-10 sm:px-8 lg:px-12">
      <Breadcrumb items={[{ label: "หน้าแรก", href: "/" }, { label: "แขนงวิชา" }]} />
      <header className="mt-4 border-b border-[var(--color-line)] pb-6">
        <p className="ds-num text-[length:var(--type-caption)] font-medium uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
          Disciplines of Human Inquiry
        </p>
        <h1 className="mt-2 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
          แขนงวิชา ({disciplines.length} ศาสตร์)
        </h1>
        <p className="mt-3 max-w-2xl font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-graphite)]">
          ศาสตร์แต่ละแขนงคือเลนส์ในการมองธรรมชาติมนุษย์
          เลือกดูขอบเขตการศึกษา หัวข้อสำคัญ และเนื้อหาในคลังความรู้ที่เกี่ยวข้องได้จากแต่ละศาสตร์
        </p>
      </header>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {disciplines.map((discipline) => {
          const count = entries.filter((e) => (e.discipline ?? []).includes(discipline.slug)).length;
          return (
            <Link
              key={discipline.slug}
              href={`/disciplines/${discipline.slug}`}
              className="group flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
            >
              <span className="ds-icon-label text-[length:var(--type-micro)] font-medium uppercase tracking-[0.06em] leading-ds-caption text-[color:var(--color-bronze-dark)]">
                <SchoolIcon className="ds-icon ds-icon-xs" />
                {discipline.enTitle}
              </span>
              <h2 className="mt-3 font-serif text-[length:var(--type-h3)] font-semibold leading-ds-h3 text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
                {discipline.thaiTitle}
              </h2>
              <p className="mt-2 line-clamp-3 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
                {discipline.summary}
              </p>
              <span className="ds-num mt-4 inline-flex items-center gap-1.5 text-[length:var(--type-caption)] font-medium leading-ds-caption text-[color:var(--color-bronze-dark)]">
                {count} รายการในคลัง
                <ArrowRightIcon className="ds-icon ds-icon-xs" />
              </span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}

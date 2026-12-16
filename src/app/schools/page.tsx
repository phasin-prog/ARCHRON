import type { Metadata } from "next";
import Link from "next/link";
import { getPublicSchools } from "@/lib/content/publishing/public-source";
import { disciplineMeta } from "@/components/discipline-meta";
import { SchoolIcon, ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "สำนักคิด | ARCHRON",
  description: "ไดเรกทอรีสำนักคิดและนักปราชญ์ของแต่ละสายธารปัญญาในคลังความรู้ ARCHRON",
};

export const revalidate = 300;

// PRD §07 School System - ไดเรกทอรีสำนักคิด (ข้อมูลจาก seed ผ่าน public-source cache)
export default async function SchoolsPage() {
  const schools = await getPublicSchools();

  return (
    <main className="tpl-reference pb-24 pt-14">
      <header className="max-w-[var(--container-article-header)]">
        <p className="ds-num text-[length:var(--type-micro)] font-medium tracking-[0.08em] text-[color:var(--color-bronze-dark)] uppercase">
          Schools of Thought
        </p>
        <h1 className="ds-balance mt-3 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
          สำนักคิด
        </h1>
        <p className="mt-4 max-w-[var(--container-longform)] font-serif text-[length:var(--type-body-lg)] leading-ds-body-lg text-[color:var(--color-graphite)]">
          สายธารปัญญาและนักปราชญ์ผู้ก่อตั้ง - แต่ละสำนักคือเลนส์ในการมองธรรมชาติมนุษย์ที่ต่างกัน
          เปิดดูรายละเอียดและผลงานชิ้นสำคัญของแต่ละสำนักได้จากที่นี่
        </p>
      </header>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {schools.map((school) => {
          const meta = school.field ? disciplineMeta(school.field) : null;
          const Icon = meta?.Icon ?? SchoolIcon;
          return (
            <Link
              key={school.id}
              href={`/schools/${school.id}`}
              className="group flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
            >
              <span className="ds-icon-label text-[length:var(--type-micro)] font-medium leading-ds-caption text-[color:var(--color-bronze-dark)]">
                <Icon className="ds-icon ds-icon-xs" />
                {meta?.label ?? "สำนักคิด"}
              </span>
              <h2 className="mt-3 font-serif text-[length:var(--type-h3)] font-semibold leading-ds-h3 text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
                {school.nameTh}
              </h2>
              <p className="mt-1 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-stone)]">
                {school.nameEn}
              </p>
              {school.description ? (
                <p className="mt-3 line-clamp-3 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
                  {school.description}
                </p>
              ) : null}
              <span className="ds-num mt-4 inline-flex items-center gap-1.5 text-[length:var(--type-caption)] font-medium leading-ds-caption text-[color:var(--color-bronze-dark)]">
                {school.thinkers.length} นักปราชญ์
                <ArrowRightIcon className="ds-icon ds-icon-xs" />
              </span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}

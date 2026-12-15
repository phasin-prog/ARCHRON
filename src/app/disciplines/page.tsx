import Link from "next/link";
import type { Metadata } from "next";
import { getAllDisciplines } from "@/lib/content/core/loader";
import { Breadcrumb } from "@/components/breadcrumb";
import { ArrowRightIcon, SchoolIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "ศาสตร์วิชา (Disciplines) — ARCHRON",
  description: "สำรวจ 9 แขนงศาสตร์หลักที่ ARCHRON ใช้ในการศึกษาความเข้าใจมนุษย์",
};

export default function DisciplinesPage() {
  const disciplines = getAllDisciplines();

  return (
    <main className="mx-auto max-w-[var(--container-main)] px-5 py-10 sm:px-8 lg:px-12">
      <Breadcrumb items={[{ label: "หน้าแรก", href: "/" }, { label: "ศาสตร์วิชา" }]} />
      <header className="mt-4 mb-10 border-b border-[var(--color-line)] pb-6">
        <p className="ds-num text-[length:var(--type-caption)] font-medium uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
          Knowledge Hierarchy
        </p>
        <h1 className="mt-2 text-[length:var(--type-h1)] font-semibold tracking-[-0.025em] text-[color:var(--color-ink)] sm:text-[length:var(--type-h1)]">
          ศาสตร์วิชาใน ARCHRON
        </h1>
        <p className="mt-2 max-w-2xl text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
          ARCHRON จัดระบบองค์ความรู้ตามศาสตร์หลัก 9 แขนง เพื่อให้เห็นทั้งขอบเขตเฉพาะทางและความเชื่อมโยงข้ามศาสตร์
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {disciplines.map((d) => (
          <Link
            key={d.slug}
            href={`/disciplines/${d.slug}`}
            className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6 transition-colors hover:border-[var(--color-bronze)]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="ds-num text-[length:var(--type-caption)] font-medium uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
                  {d.enTitle}
                </span>
                <SchoolIcon className="ds-icon text-[var(--color-stone)] group-hover:text-[var(--color-bronze-dark)]" />
              </div>
              <h2 className="mt-2 font-serif text-[length:var(--type-h4)] font-semibold text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
                {d.thaiTitle}
              </h2>
              <p className="mt-2 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">{d.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {d.keyTopics.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="rounded-[var(--radius-sm)] border border-[var(--color-line)] bg-[var(--color-paper)] px-2 py-0.5 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)]">
              ศึกษาศาสตร์นี้ <ArrowRightIcon className="ds-icon ds-icon-sm" />
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}

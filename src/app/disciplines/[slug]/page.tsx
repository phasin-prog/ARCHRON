import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAllDisciplines,
  getPrdDisciplineBySlug,
  getPublishedLibraryEntries,
} from "@/lib/content/core/loader";
import { contentEntryHref } from "@/lib/content/routing";
import { Breadcrumb } from "@/components/breadcrumb";
import { ArrowRightIcon } from "@/components/icons";
import { OpticalFocusEngine } from "@/components/reading/optical-focus-engine";

export function generateStaticParams() {
  return getAllDisciplines().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const discipline = getPrdDisciplineBySlug(slug);
  if (!discipline) return { title: "ไม่พบศาสตร์วิชา | ARCHRON" };
  return {
    title: `${discipline.thaiTitle} (${discipline.enTitle}) | ARCHRON`,
    description: discipline.summary,
  };
}

export default async function DisciplineDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const discipline = getPrdDisciplineBySlug(slug);
  if (!discipline) notFound();

  const relatedEntries = getPublishedLibraryEntries()
    .filter((e) => (e.discipline ?? []).includes(discipline.slug))
    .slice(0, 6);

  const relatedDisciplines = discipline.relatedDisciplines
    .map((s) => getPrdDisciplineBySlug(s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <main className="tpl-content py-10 space-y-10">
      <Breadcrumb
        items={[
          { label: "หน้าแรก", href: "/" },
          { label: "ศาสตร์วิชา", href: "/disciplines" },
          { label: discipline.thaiTitle },
        ]}
      />

      {/* 1-2. Discipline Title & Introduction */}
      <header className="rounded-2xl border border-border bg-bg-card p-6 sm:p-8">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
          {discipline.enTitle}
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-text-heading sm:text-4xl">
          {discipline.thaiTitle}
        </h1>
        <p className="mt-4 text-base leading-ds-body text-text-body">
          {discipline.introduction}
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 3. Scope of Study */}
        <section className="rounded-2xl border border-border bg-bg-card p-6">
          <h2 className="font-heading text-xl font-semibold text-text-heading">
            ขอบเขตการศึกษา (Scope of Study)
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-text-body">
            {discipline.scopeOfStudy.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Major Branches */}
        <section className="rounded-2xl border border-border bg-bg-card p-6">
          <h2 className="font-heading text-xl font-semibold text-text-heading">
            สาขาหลัก (Major Branches)
          </h2>
          <div className="mt-4 space-y-3">
            {discipline.majorBranches.map((branch) => (
              <div key={branch.name} className="rounded-xl border border-border/60 bg-bg p-3.5">
                <h3 className="font-serif text-sm font-semibold text-text-heading">
                  {branch.name}
                </h3>
                <p className="mt-1 text-xs text-text-secondary">{branch.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* 5. Key Topics */}
        <section className="rounded-2xl border border-border bg-bg-card p-6">
          <h2 className="font-heading text-lg font-semibold text-text-heading">
            หัวข้อสำคัญ (Key Topics)
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {discipline.keyTopics.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-border bg-bg px-3 py-1 text-xs font-medium text-text-body"
              >
                {topic}
              </span>
            ))}
          </div>
        </section>

        {/* 6. Important Concepts */}
        <section className="rounded-2xl border border-border bg-bg-card p-6">
          <h2 className="font-heading text-lg font-semibold text-text-heading">
            แนวคิดหลัก (Important Concepts)
          </h2>
          <ul className="mt-4 space-y-2">
            {discipline.importantConcepts.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/concepts/${c.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                >
                  {c.label}
                  <ArrowRightIcon className="ds-icon ds-icon-xs" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* 7-8. Major Theories & Key Authors */}
        <section className="rounded-2xl border border-border bg-bg-card p-6 space-y-4">
          <div>
            <h2 className="font-heading text-lg font-semibold text-text-heading">
              ทฤษฎีสำคัญ (Major Theories)
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-text-body">
              {discipline.majorTheories.map((t) => (
                <li key={t}>• {t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading text-base font-semibold text-text-heading">
              นักคิดหลัก (Key Authors)
            </h3>
            <p className="mt-1 text-sm text-text-secondary">
              {discipline.keyAuthors.join(" · ")}
            </p>
          </div>
        </section>
      </div>

      {/* 9. Recommended Reading */}
      <section className="rounded-2xl border border-border bg-bg-card p-6">
        <h2 className="font-heading text-xl font-semibold text-text-heading">
          หนังสือและเอกสารแนะนำ (Recommended Reading)
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {discipline.recommendedReading.map((book) => (
            <div key={book.title} className="rounded-xl border border-border/60 bg-bg p-4">
              <p className="font-serif text-base font-semibold text-text-heading">{book.title}</p>
              <p className="mt-0.5 text-xs text-accent">{book.author}</p>
              {book.note && <p className="mt-2 text-xs text-text-secondary">{book.note}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Related Library Entries */}
      {relatedEntries.length > 0 && (
        <section>
          <div className="flex items-baseline justify-between">
            <h2 className="font-heading text-xl font-semibold text-text-heading">
              เนื้อหาในคลังที่เกี่ยวข้อง
            </h2>
            <Link
              href={`/library?discipline=${discipline.slug}`}
              className="inline-flex items-center gap-1 text-sm text-accent hover:underline"
            >
              ดูทั้งหมดใน Library <ArrowRightIcon className="ds-icon ds-icon-sm" />
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedEntries.map((entry) => (
              <Link
                key={entry.slug}
                href={contentEntryHref(entry)}
                className="rounded-xl border border-border bg-bg-card p-5 transition-colors hover:border-accent/40 hover:bg-bg-elevated"
              >
                <h3 className="font-serif text-base font-semibold text-text-heading">
                  {entry.title}
                </h3>
                {entry.shortDescription && (
                  <p className="mt-1.5 line-clamp-2 text-xs text-text-secondary">
                    {entry.shortDescription}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 10. Related Disciplines */}
      {relatedDisciplines.length > 0 && (
        <section className="rounded-2xl border border-border bg-bg-card p-6">
          <h2 className="font-heading text-lg font-semibold text-text-heading">
            ศาสตร์ที่เชื่อมโยงกัน (Related Disciplines)
          </h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {relatedDisciplines.map((rd) => (
              <Link
                key={rd.slug}
                href={`/disciplines/${rd.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/5 px-4 py-1.5 text-sm font-medium text-accent transition-colors hover:bg-accent/15"
              >
                {rd.thaiTitle} ({rd.enTitle})
              </Link>
            ))}
          </div>
        </section>
      )}
      <OpticalFocusEngine containerSelector="main" />
    </main>
  );
}

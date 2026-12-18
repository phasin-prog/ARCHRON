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

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-serif text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
      {children}
    </h2>
  );
}

export default async function DisciplineDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const discipline = getPrdDisciplineBySlug(slug);
  if (!discipline) notFound();

  const disciplineEntries = getPublishedLibraryEntries().filter((e) =>
    (e.discipline ?? []).includes(discipline.slug),
  );
  const relatedEntries = disciplineEntries.slice(0, 6);

  const relatedDisciplines = discipline.relatedDisciplines
    .map((s) => getPrdDisciplineBySlug(s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <main className="mx-auto max-w-[var(--container-main)] px-5 py-10 sm:px-8 lg:px-12">
      <Breadcrumb
        items={[
          { label: "หน้าแรก", href: "/" },
          { label: "แขนงวิชา", href: "/disciplines" },
          { label: discipline.thaiTitle },
        ]}
      />

      {/* Editorial Header - single focal region, hairline closure instead of boxed card */}
      <header className="mt-4 border-b border-[var(--color-line)] pb-6">
        <p className="ds-num text-[length:var(--type-caption)] font-medium uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
          {discipline.enTitle}
        </p>
        <h1 className="ds-balance mt-2 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
          {discipline.thaiTitle}
        </h1>
        <p className="mt-4 max-w-[var(--container-longform)] font-serif text-[length:var(--type-body-lg)] leading-ds-body-lg text-[color:var(--color-graphite)]">
          {discipline.introduction}
        </p>
        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[length:var(--type-caption)]">
          <div className="flex items-baseline gap-2">
            <dt className="text-[color:var(--color-graphite)]">สาขาหลัก</dt>
            <dd className="ds-num font-medium text-[color:var(--color-ink)]">{discipline.majorBranches.length}</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="text-[color:var(--color-graphite)]">หัวข้อสำคัญ</dt>
            <dd className="ds-num font-medium text-[color:var(--color-ink)]">{discipline.keyTopics.length}</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="text-[color:var(--color-graphite)]">เนื้อหาในคลัง</dt>
            <dd className="ds-num font-medium text-[color:var(--color-ink)]">
              {disciplineEntries.length}
            </dd>
          </div>
        </dl>
      </header>

      <div className="mt-10 space-y-10">
        {/* Scope & Branches - two columns on hairline axis, no nested boxes */}
        <div className="grid gap-8 lg:grid-cols-2">
          <section>
            <SectionHeading>ขอบเขตการศึกษา</SectionHeading>
            <ul className="mt-4 space-y-3 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-ink)]">
              {discipline.scopeOfStudy.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-bronze)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionHeading>สาขาหลัก</SectionHeading>
            <ul className="mt-4 divide-y divide-[var(--color-line)]">
              {discipline.majorBranches.map((branch) => (
                <li key={branch.name} className="py-3 first:pt-0 last:pb-0">
                  <h3 className="font-serif text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
                    {branch.name}
                  </h3>
                  <p className="mt-1 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
                    {branch.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Topics, Concepts, Theories - 3-column metadata grid */}
        <div className="grid gap-8 border-t border-[var(--color-line)] pt-8 md:grid-cols-3">
          <section>
            <SectionHeading>หัวข้อสำคัญ</SectionHeading>
            <div className="mt-4 flex flex-wrap gap-2">
              {discipline.keyTopics.map((topic) => (
                <span
                  key={topic}
                  className="inline-flex min-h-[36px] items-center rounded-full border border-[var(--color-line)] bg-[var(--color-white)] px-3 py-1 text-[length:var(--type-caption)] font-medium text-[color:var(--color-ink)]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading>แนวคิดหลัก</SectionHeading>
            <ul className="mt-3 space-y-1">
              {discipline.importantConcepts.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/concepts/${c.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-bronze-dark)] hover:underline"
                  >
                    {c.label}
                    <ArrowRightIcon className="ds-icon ds-icon-xs" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionHeading>ทฤษฎีสำคัญ</SectionHeading>
            <ul className="mt-4 space-y-2 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-ink)]">
              {discipline.majorTheories.map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-bronze)]" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-[var(--color-line)] pt-4">
              <h3 className="text-[length:var(--type-caption)] font-semibold text-[color:var(--color-ink)]">
                นักคิดหลัก
              </h3>
              <p className="mt-1 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
                {discipline.keyAuthors.join(" · ")}
              </p>
            </div>
          </section>
        </div>

        {/* Recommended Reading - hairline list rows */}
        <section className="border-t border-[var(--color-line)] pt-8">
          <SectionHeading>หนังสือและเอกสารแนะนำ</SectionHeading>
          <ul className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {discipline.recommendedReading.map((book) => (
              <li key={book.title} className="border-b border-[var(--color-line)]/70 pb-4 last:border-b-0 sm:last:border-b">
                <p className="font-serif text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
                  {book.title}
                </p>
                <p className="mt-0.5 text-[length:var(--type-caption)] text-[color:var(--color-bronze-dark)]">
                  {book.author}
                </p>
                {book.note ? (
                  <p className="mt-1.5 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
                    {book.note}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        {/* Related Library Entries */}
        {relatedEntries.length > 0 ? (
          <section>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--color-line)] pb-3">
              <SectionHeading>เนื้อหาในคลังที่เกี่ยวข้อง</SectionHeading>
              <Link
                href={`/library?discipline=${discipline.slug}`}
                className="inline-flex min-h-[44px] items-center gap-1 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)] hover:underline"
              >
                ดูทั้งหมดในคลังความรู้ <ArrowRightIcon className="ds-icon ds-icon-xs" />
              </Link>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedEntries.map((entry) => (
                <Link
                  key={entry.slug}
                  href={contentEntryHref(entry)}
                  className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 transition-colors duration-150 hover:border-[var(--color-bronze)]"
                >
                  <h3 className="font-serif text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
                    {entry.title}
                  </h3>
                  {entry.shortDescription ? (
                    <p className="mt-1.5 line-clamp-2 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
                      {entry.shortDescription}
                    </p>
                  ) : null}
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {/* Related Disciplines */}
        {relatedDisciplines.length > 0 ? (
          <section className="border-t border-[var(--color-line)] pt-8">
            <SectionHeading>ศาสตร์ที่เชื่อมโยงกัน</SectionHeading>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {relatedDisciplines.map((rd) => (
                <Link
                  key={rd.slug}
                  href={`/disciplines/${rd.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--color-bronze)]/40 bg-[var(--color-white)] px-4 py-1.5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-bronze-dark)] transition-colors duration-150 hover:border-[var(--color-bronze)] hover:bg-[var(--color-paper)]"
                >
                  {rd.thaiTitle} ({rd.enTitle})
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      <OpticalFocusEngine containerSelector="main" />
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicSchools } from "@/lib/content/publishing/public-source";
import { disciplineMeta } from "@/components/discipline-meta";
import { SchoolIcon, PersonIcon } from "@/components/icons";
import { OpticalFocusEngine } from "@/components/reading/optical-focus-engine";

export const revalidate = 300;

export async function generateStaticParams() {
  const schools = await getPublicSchools();
  return schools.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const schools = await getPublicSchools();
  const school = schools.find((s) => s.id === slug);
  if (!school) return { title: "ไม่พบสำนักคิด | ARCHRON" };
  return {
    title: `${school.nameTh} (${school.nameEn}) | ARCHRON`,
    description: school.description ?? `สำนักคิด ${school.nameTh} และนักปราชญ์ในสายนี้`,
  };
}

// PRD §07 School System - รายละเอียดสำนักคิด: ประวัติ, แก่นความคิด, นักปราชญ์
export default async function SchoolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const schools = await getPublicSchools();
  const school = schools.find((s) => s.id === slug);
  if (!school) notFound();

  const meta = school.field ? disciplineMeta(school.field) : null;
  const MetaIcon = meta?.Icon ?? SchoolIcon;

  return (
    <main className="tpl-reference pb-24 pt-14">
      <nav aria-label="เส้นทางนำทาง" className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-stone)]">
        <Link href="/" className="rounded-[var(--radius-sm)] px-1.5 py-1 transition-colors hover:text-[color:var(--color-ink)]">หน้าแรก</Link>
        <span aria-hidden="true">→</span>
        <Link href="/schools" className="rounded-[var(--radius-sm)] px-1.5 py-1 transition-colors hover:text-[color:var(--color-ink)]">สำนักคิด</Link>
        <span aria-hidden="true">→</span>
        <span aria-current="page" className="px-1.5 py-1 text-[color:var(--color-ink)]">{school.nameTh}</span>
      </nav>

      <header className="mt-8 max-w-[var(--container-article-header)]">
        <p className="ds-num inline-flex items-center gap-1.5 text-[length:var(--type-micro)] font-medium tracking-[0.08em] text-[color:var(--color-bronze-dark)] uppercase">
          <MetaIcon className="ds-icon ds-icon-sm" />
          {meta?.label ?? "สำนักคิด"} · {school.nameEn}
        </p>
        <h1 className="ds-balance mt-3 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
          {school.nameTh}
        </h1>
        {school.description ? (
          <p className="mt-4 font-serif text-[length:var(--type-body-lg)] leading-ds-body-lg text-[color:var(--color-graphite)]">
            {school.description}
          </p>
        ) : null}
      </header>

      {school.history ? (
        <section className="mt-10 max-w-[var(--container-longform)]" aria-label="ประวัติสำนักคิด">
          <h2 className="border-b border-[var(--color-line)] pb-2.5 text-[length:var(--type-h2)] font-semibold leading-ds-heading text-[color:var(--color-ink)]">
            ประวัติความเป็นมา
          </h2>
          <p className="mt-4 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-ink)]">
            {school.history}
          </p>
        </section>
      ) : null}

      {school.keyIdeas && school.keyIdeas.length > 0 ? (
        <section className="mt-10 max-w-[var(--container-longform)]" aria-label="แก่นความคิดหลัก">
          <h2 className="border-b border-[var(--color-line)] pb-2.5 text-[length:var(--type-h2)] font-semibold leading-ds-heading text-[color:var(--color-ink)]">
            แก่นความคิดหลัก
          </h2>
          <div className="mt-4 space-y-3">
            {school.keyIdeas.map((idea) => (
              <div key={idea.title} className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] p-4">
                <h3 className="font-serif text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">{idea.title}</h3>
                <p className="mt-1 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">{idea.description}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-10" aria-label="นักปราชญ์ในสำนัก">
        <h2 className="border-b border-[var(--color-line)] pb-2.5 text-[length:var(--type-h2)] font-semibold leading-ds-heading text-[color:var(--color-ink)]">
          นักปราชญ์ในสำนัก ({school.thinkers.length})
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {school.thinkers.map((thinker) => (
            <article
              key={thinker.nameEn}
              className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5"
            >
              <span className="ds-icon-label text-[length:var(--type-micro)] font-medium leading-ds-caption text-[color:var(--color-bronze-dark)]">
                <PersonIcon className="ds-icon ds-icon-xs" />
                {thinker.era}
              </span>
              <h3 className="mt-3 font-serif text-[length:var(--type-h3)] font-semibold leading-ds-h3 text-[color:var(--color-ink)]">
                {thinker.nameTh}
              </h3>
              <p className="mt-1 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-stone)]">{thinker.nameEn}</p>
              {thinker.quote ? (
                <blockquote className="mt-3 border-s-2 border-[var(--color-bronze)] ps-3 font-serif text-[length:var(--type-body-sm)] italic leading-ds-body-sm text-[color:var(--color-graphite)]">
                  “{thinker.quote}”
                </blockquote>
              ) : null}
              {thinker.masterpieces.length > 0 ? (
                <p className="ds-num mt-3 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
                  ผลงานสำคัญ: {thinker.masterpieces.join(" · ")}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </section>
      <OpticalFocusEngine containerSelector="main" />
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getPublicReadingSetBySlug } from "@/lib/content/publishing/public-source";
import { calculateReadingSetEstimatedMinutes } from "@/lib/content/core/seeds/reading-sets";
import { difficultyMeta } from "@/lib/content/core/cosmology";
import { generatePageMetadata } from "@/lib/content/seo/metadata";
import { articleLd, breadcrumbLd, organizationLd } from "@/lib/content/seo/structured-data";
import { contentEntryHref } from "@/lib/content/routing";
import type { DiscriminatedEntry } from "@/types/content";
import { Breadcrumb } from "@/components/breadcrumb";
import { ArrowRightIcon, ClockIcon } from "@/components/icons";
import { OpticalFocusEngine } from "@/components/reading/optical-focus-engine";

export const dynamicParams = true;
export const revalidate = 300;

export async function generateStaticParams() {
  return [
    { slug: "foundations-of-jungian-psychology" },
    { slug: "path-to-individuation" },
    { slug: "understanding-the-concept" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const set = await getPublicReadingSetBySlug(slug);
  if (!set) return { title: "ไม่พบซีรีส์ | ARCHRON" };
  return generatePageMetadata(set as DiscriminatedEntry);
}

const STEP_TYPE_LABEL: Record<string, string> = {
  concept: "แนวคิด",
  article: "บทความ",
  person: "นักคิด",
};

export default async function ReadingSetDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const set = await getPublicReadingSetBySlug(slug);

  if (!set) {
    notFound();
  }

  const diffMeta = difficultyMeta(set.difficulty ?? "beginner");
  const estimatedMinutes = calculateReadingSetEstimatedMinutes(set);
  const difficultyLabel =
    set.difficulty === "beginner"
      ? "ระดับเริ่มต้น"
      : set.difficulty === "intermediate"
        ? "ระดับกลาง"
        : "ระดับสูง";

  const ldJson = {
    "@context": "https://schema.org",
    "@graph": [
      organizationLd(),
      breadcrumbLd([
        { name: "หน้าแรก", href: "/" },
        { name: "คลังความรู้", href: "/library" },
        { name: set.title, href: `/reading-sets/${set.slug}` },
      ]),
      articleLd(set as DiscriminatedEntry),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }} />
      <main className="mx-auto max-w-[var(--container-longform)] px-5 pb-24 pt-10 sm:px-8">
        <Breadcrumb
          items={[
            { label: "หน้าแรก", href: "/" },
            { label: "คลังความรู้", href: "/library" },
            { label: set.title },
          ]}
        />

        <header className="mt-4 border-b border-[var(--color-line)] pb-6">
          <div className="flex flex-wrap items-center gap-3">
            {set.framework ? (
              <span className="text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite)]">
                {set.framework}
              </span>
            ) : null}
            <span
              className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[length:var(--type-caption)] font-medium"
              style={{
                color: diffMeta.accent,
                backgroundColor: `${diffMeta.accent}14`,
                borderColor: `${diffMeta.accent}33`,
                borderWidth: "1px",
              }}
            >
              {difficultyLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
              <ClockIcon className="ds-icon ds-icon-xs" />
              ประมาณ {estimatedMinutes} นาที
            </span>
          </div>

          <h1 className="ds-balance mt-3 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
            {set.title}
          </h1>

          {set.shortDescription ? (
            <p className="mt-4 font-serif text-[length:var(--type-body-lg)] leading-ds-body-lg text-[color:var(--color-graphite)]">
              {set.shortDescription}
            </p>
          ) : null}
        </header>

        {/* Reading path - connected sequence with one continuous spine */}
        <section className="mt-8" aria-label="เส้นทางการอ่าน">
          <div className="flex items-baseline justify-between border-b border-[var(--color-line)] pb-3">
            <h2 className="font-serif text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
              เส้นทางการอ่าน
            </h2>
            <span className="ds-num text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
              {set.steps.length} ขั้นตอน
            </span>
          </div>

          <ol className="mt-5 space-y-0">
            {set.steps.map((step, idx) => {
              const isLast = idx === set.steps.length - 1;
              const href = contentEntryHref({ contentType: step.type, slug: step.slug });

              return (
                <li key={step.slug} className="relative flex gap-4 pb-5 last:pb-0">
                  {!isLast ? (
                    <span
                      aria-hidden="true"
                      className="absolute left-[15px] top-[34px] bottom-0 w-px bg-[var(--color-line)]"
                    />
                  ) : null}

                  <span
                    aria-hidden="true"
                    className="ds-num relative z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full border border-[var(--color-bronze)]/50 bg-[var(--color-paper)] font-mono text-[length:var(--type-micro)] font-semibold text-[color:var(--color-bronze-dark)]"
                  >
                    {idx + 1}
                  </span>

                  <Link
                    href={href}
                    className="group -my-2 flex min-h-[44px] flex-1 items-center rounded-[var(--radius-md)] px-3 py-2 transition-colors duration-150 hover:bg-[var(--color-white)]"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite)]">
                        {STEP_TYPE_LABEL[step.type] ?? step.type}
                      </span>
                      <span className="mt-0.5 block font-serif text-[length:var(--type-body-lg)] font-medium leading-ds-h4 text-[color:var(--color-ink)] transition-colors group-hover:text-[color:var(--color-bronze-dark)]">
                        {step.title}
                      </span>
                    </span>
                    <ArrowRightIcon className="ds-icon ds-icon-sm shrink-0 text-[color:var(--color-graphite)] transition-colors group-hover:text-[color:var(--color-bronze-dark)]" />
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        {set.bodyMarkdown ? (
          <section className="mt-10 border-t border-[var(--color-line)] pt-8">
            <div className="md-body">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{set.bodyMarkdown}</ReactMarkdown>
            </div>
          </section>
        ) : null}

        <section className="mt-10 border-t border-[var(--color-line)] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-graphite)]">
              เริ่มต้นเส้นทางนี้ได้เลย - เลือกขั้นตอนแรกเพื่อเริ่มเรียนรู้
            </p>
            {set.steps.length > 0 ? (
              <Link
                href={contentEntryHref({
                  contentType: set.steps[0].type,
                  slug: set.steps[0].slug,
                })}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-ink)] px-5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-paper)] transition-colors hover:bg-[var(--color-graphite)]"
              >
                เริ่มขั้นตอนที่ 1
                <ArrowRightIcon className="ds-icon ds-icon-sm" />
              </Link>
            ) : null}
          </div>
        </section>
      </main>
      <OpticalFocusEngine containerSelector="main" />
    </>
  );
}

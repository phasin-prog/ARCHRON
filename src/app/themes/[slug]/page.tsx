import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicEntrySummaries } from "@/lib/content/publishing/public-source";
import { THEMES, themeByKey, entriesForTheme } from "@/lib/content/core/seeds/themes";
import { contentTypeMeta } from "@/lib/content/core/cosmology";
import { breadcrumbLd, organizationLd } from "@/lib/content/seo/structured-data";
import { EmptyState } from "@/components/empty-state";
import { ArrowRightIcon } from "@/components/icons";
import { OpticalFocusEngine } from "@/components/reading/optical-focus-engine";

export const dynamicParams = true;
export const revalidate = 300;

export function generateStaticParams() {
  return THEMES.map((t) => ({ slug: t.key }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const theme = themeByKey(slug);
  return {
    title: theme ? `${theme.label} - แก่นเรื่อง | ARCHRON` : "ไม่พบแก่นเรื่อง | ARCHRON",
    description: theme?.description,
  };
}

function entryHref(contentType: string | undefined, slug: string): string {
  return contentType === "article" ? `/articles/${slug}` : `/concepts/${slug}`;
}

export default async function ThemePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const theme = themeByKey(slug);
  if (!theme) notFound();

  const entries = await getPublicEntrySummaries();
  const matched = entriesForTheme(entries, theme.key);

  const ldJson = {
    "@context": "https://schema.org",
    "@graph": [
      organizationLd(),
      breadcrumbLd([
        { name: "หน้าแรก", href: "/" },
        { name: "คลังความรู้", href: "/library" },
        { name: theme.label, href: `/themes/${theme.key}` },
      ]),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }} />
      <main className="tpl-reference pb-24 pt-10">
        <nav aria-label="เส้นทางนำทาง" className="flex flex-wrap items-center gap-1 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
          <Link href="/" className="inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] px-2 transition-colors hover:text-[color:var(--color-bronze-dark)] focus-visible:ring-1 focus-visible:ring-[var(--color-bronze-dark)]/60 focus-visible:outline-none">หน้าแรก</Link>
          <ArrowRightIcon className="ds-icon ds-icon-sm" />
          <Link href="/library" className="inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] px-2 transition-colors hover:text-[color:var(--color-bronze-dark)] focus-visible:ring-1 focus-visible:ring-[var(--color-bronze-dark)]/60 focus-visible:outline-none">คลังความรู้</Link>
          <ArrowRightIcon className="ds-icon ds-icon-sm" />
          <span className="px-2 py-1.5 text-[color:var(--color-ink)]">{theme.label}</span>
        </nav>

        <header className="scroll-reveal mt-4 border-b border-[var(--color-line)] pb-6">
          <p className="ds-num text-[length:var(--type-caption)] font-medium uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
            Theme
          </p>
          <h1 className="ds-balance mt-2 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
            {theme.label}
          </h1>
          <p className="mt-4 max-w-[var(--container-longform)] font-serif text-[length:var(--type-body-lg)] leading-ds-body-lg text-[color:var(--color-graphite)]">
            {theme.description}
          </p>
          <p className="ds-num mt-3 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
            รวม {matched.length} รายการที่พูดถึงแก่นเรื่องนี้ ข้ามศาสตร์
          </p>
        </header>

        <section className="scroll-reveal mt-8">
          {matched.length === 0 ? (
            <EmptyState
              icon="category"
              title="ยังไม่มีเนื้อหาเผยแพร่ภายใต้แก่นเรื่องนี้"
              description={`เนื้อหาจะปรากฏเมื่อมีบทความ/แนวคิดติดแท็กแก่นเรื่อง "${theme.label}"`}
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {matched.map((e) => {
                const meta = contentTypeMeta(e.contentType);
                return (
                  <Link
                    key={e.slug}
                    href={entryHref(e.contentType, e.slug)}
                    className="archron-card group flex min-h-[44px] flex-col p-6"
                  >
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[length:var(--type-micro)] font-medium"
                      style={{ backgroundColor: `${meta.accent}1f`, color: meta.accent }}
                    >
                      {meta.label}
                    </span>
                    <h2 className="mt-2 font-serif text-[length:var(--type-h4)] text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
                      {e.mainTerm ?? e.title}
                    </h2>
                    {e.shortDescription ? (
                      <p className="mt-2 text-[length:var(--type-body-sm)] leading-ds-body text-[color:var(--color-ink)]">
                        {e.shortDescription}
                      </p>
                    ) : null}
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        <div className="mt-12">
          <Link
            href="/library"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-bronze-dark)] hover:underline"
          >
            กลับคลังความรู้
          </Link>
        </div>
    </main>
    <OpticalFocusEngine containerSelector="main" />
    </>
  );
}

import Link from "next/link";
import { HomeSearch } from "@/components/home-search";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { ArrowRightIcon, SchoolIcon } from "@/components/icons";
import {
  getAllDisciplines,
  getFeaturedLibraryEntries,
  getPublishedLibraryEntries,
} from "@/lib/content/core/loader";
import { contentEntryHref } from "@/lib/content/routing";
import { contentTypeMeta } from "@/lib/content/core/cosmology";
import { resolveIconElement } from "@/lib/content/core/icon-map";

export const revalidate = 300;

export default function HomePage() {
  const allEntries = getPublishedLibraryEntries();
  const publishedSlugs = allEntries.map((e) => e.slug);
  const featured = getFeaturedLibraryEntries(3);
  const disciplines = getAllDisciplines().slice(0, 6);

  return (
    <main className="bg-[var(--color-paper)] text-[var(--color-ink)]">
      {/* 1. Editorial Hero + Direct 4-Theme Switcher */}
      <section className="border-b border-[var(--color-line)] py-14 sm:py-20">
        <div className="mx-auto max-w-[var(--container-main)] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-[680px]">
              <p className="ds-num text-[12px] font-medium uppercase tracking-[0.06em] text-[var(--color-bronze-dark)]">
                School of Human Inquiry
              </p>
              <h1 className="mt-3 font-serif text-[36px] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--color-ink)] sm:text-[52px]">
                Nature gives us Being.
                <br />
                Choice writes our Story.
              </h1>
              <p className="mt-4 font-serif text-[17px] leading-[1.8] text-[var(--color-graphite)] sm:text-[19px] sm:leading-[1.85]">
                ห้องสมุดวิชาการเพื่อความเข้าใจมนุษย์ — สงบ เป็นระบบ และตรวจสอบแหล่งที่มาได้
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/library"
                  className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-ink)] px-5 text-[14px] font-medium text-[var(--color-paper)] transition-colors hover:bg-[var(--color-graphite)]"
                >
                  เข้าสู่คลังความรู้
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/learning"
                  className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-5 text-[14px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-bronze)]"
                >
                  เส้นทางการเรียนรู้
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Direct 1-click Theme Switcher on Home */}
            <div className="shrink-0">
              <ThemeSwitcher />
            </div>
          </div>

          <div className="mt-10 max-w-[680px]">
            <HomeSearch publishedSlugs={publishedSlugs} />
          </div>
        </div>
      </section>

      {/* 2. Featured Knowledge (Max 3 cards — low cognitive load) */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-[var(--container-main)] px-5 py-12 sm:px-8 lg:px-12">
          <div className="flex items-baseline justify-between border-b border-[var(--color-line)] pb-3">
            <h2 className="text-[22px] font-semibold tracking-[-0.015em] text-[var(--color-ink)] sm:text-[24px]">
              องค์ความรู้แนะนำ
            </h2>
            <Link
              href="/library"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--color-bronze-dark)] hover:underline"
            >
              ดูทั้งหมด <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {featured.map((entry) => {
              const meta = contentTypeMeta(entry.contentType);
              return (
                <Link
                  key={`${entry.contentType}:${entry.slug}`}
                  href={contentEntryHref(entry)}
                  className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 transition-colors hover:border-[var(--color-bronze)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="ds-num inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-bronze)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-bronze-dark)]">
                        {resolveIconElement(meta.icon, { className: "h-3.5 w-3.5" })}
                        {meta.label}
                      </span>
                      {entry.readingTime && (
                        <span className="ds-num text-[12px] text-[var(--color-stone)]">
                          {entry.readingTime} นาที
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-serif text-[18px] font-semibold leading-[1.45] text-[var(--color-ink)] group-hover:text-[var(--color-bronze-dark)]">
                      {entry.thaiName ? `${entry.thaiName} (${entry.title})` : entry.title}
                    </h3>
                    {(entry.summary || entry.shortDescription) && (
                      <p className="mt-2 line-clamp-2 text-[14px] leading-[1.7] text-[var(--color-graphite)]">
                        {entry.summary || entry.shortDescription}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Explore Disciplines (Concise 6-item index) */}
      <section className="mx-auto max-w-[var(--container-main)] px-5 pb-16 sm:px-8 lg:px-12">
        <div className="flex items-baseline justify-between border-b border-[var(--color-line)] pb-3">
          <h2 className="text-[22px] font-semibold tracking-[-0.015em] text-[var(--color-ink)] sm:text-[24px]">
            ศาสตร์วิชาหลัก
          </h2>
          <Link
            href="/disciplines"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--color-bronze-dark)] hover:underline"
          >
            ดูทั้งหมด <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((d) => (
            <Link
              key={d.slug}
              href={`/disciplines/${d.slug}`}
              className="group flex items-start justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 transition-colors hover:border-[var(--color-bronze)]"
            >
              <div>
                <p className="ds-num text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--color-bronze-dark)]">
                  {d.enTitle}
                </p>
                <h3 className="mt-1 font-serif text-[18px] font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-bronze-dark)]">
                  {d.thaiTitle}
                </h3>
              </div>
              <SchoolIcon className="h-4 w-4 shrink-0 text-[var(--color-stone)] group-hover:text-[var(--color-bronze-dark)]" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

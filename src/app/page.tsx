import Link from "next/link";
import { Suspense } from "react";
import { RecentlyViewed } from "@/components/recently-viewed";
import { RecentlyViewedSkeleton } from "@/components/skeleton";
import { HomeSearch } from "@/components/home-search";
import { ArrowRightIcon, BookIcon, ConceptIcon, PathIcon, SchoolIcon } from "@/components/icons";
import {
  getAllDisciplines,
  getFeaturedLibraryEntries,
  getLatestLibraryEntries,
  getPublishedLearningPaths,
  getPublishedLibraryEntries,
} from "@/lib/content/core/loader";
import { contentEntryHref } from "@/lib/content/routing";
import { contentTypeMeta } from "@/lib/content/core/cosmology";
import { resolveIconElement } from "@/lib/content/core/icon-map";

const THAI_MONTHS_SHORT = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
function formatDate(iso: string | undefined): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return `${d.getDate()} ${THAI_MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`;
}

export const revalidate = 300;

function HeroSection() {
  return (
    <section className="border-b border-[var(--color-line)] bg-[var(--color-paper)] py-16 sm:py-20">
      <div className="mx-auto max-w-[var(--container-main)] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[760px]">
          <p className="ds-num text-[12px] font-medium uppercase tracking-[0.06em] text-[var(--color-bronze-dark)]">
            School of Human Inquiry
          </p>
          <h1 className="mt-3 font-serif text-[36px] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--color-ink)] sm:text-[52px]">
            Nature gives us Being.
            <br />
            Choice writes our Story.
          </h1>
          <p className="mt-5 font-serif text-[18px] leading-[1.8] text-[var(--color-graphite)] sm:text-[19px]">
            ห้องสมุดดิจิทัลและพื้นที่เรียนรู้เพื่อความเข้าใจมนุษย์ — ออกแบบในฐานะพื้นที่ศึกษาที่สงบ ปราศจากเสียงรบกวน เพื่อให้ความคิดได้ทำงานอย่างต่อเนื่อง
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/library"
              className="ds-num inline-flex h-12 items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-ink)] px-5 text-[15px] font-medium text-[var(--color-paper)] transition-colors hover:bg-[var(--color-graphite)]"
            >
              เข้าสู่คลังความรู้
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/learning"
              className="ds-num inline-flex h-12 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-5 text-[15px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-bronze)]"
            >
              เริ่มเส้นทางการเรียนรู้
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function IntroAndSearch({ publishedSlugs }: { publishedSlugs: string[] }) {
  return (
    <section className="mx-auto max-w-[var(--container-main)] px-5 pt-10 sm:px-8 lg:px-12">
      <div className="max-w-[720px]">
        <HomeSearch publishedSlugs={publishedSlugs} />
      </div>
      <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6 sm:p-8">
        <h2 className="text-[20px] font-semibold text-[var(--color-ink)]">
          ARCHRON คืออะไร?
        </h2>
        <p className="mt-2 font-serif text-[16px] leading-[1.8] text-[var(--color-graphite)]">
          พื้นที่ดิจิทัลสำหรับศึกษา ค้นคว้า และจัดระบบองค์ความรู้เกี่ยวกับมนุษย์ ความคิด พฤติกรรม และสังคม
          โดยเชื่อมโยงบทความ แนวคิด หนังสือ บทเรียน และแหล่งอ้างอิงเข้าด้วยกันอย่างตรวจสอบได้
        </p>
      </div>
    </section>
  );
}

export default function HomePage() {
  const allEntries = getPublishedLibraryEntries();
  const publishedSlugs = allEntries.map((e) => e.slug);
  const featured = getFeaturedLibraryEntries(6);
  const latest = getLatestLibraryEntries(6);
  const disciplines = getAllDisciplines();
  const learningPaths = getPublishedLearningPaths();

  return (
    <main>
      {/* 1-2. Hero Section */}
      <HeroSection />

      {/* 3. Search & Introduction to ARCHRON */}
      <IntroAndSearch publishedSlugs={publishedSlugs} />

      {/* 4. Featured Knowledge */}
      {featured.length > 0 && (
        <section className="tpl-content mt-16">
          <div className="flex items-baseline justify-between">
            <h2 className="font-heading text-2xl font-semibold text-text-heading">
              องค์ความรู้แนะนำ (Featured Knowledge)
            </h2>
            <Link
              href="/library"
              className="inline-flex items-center gap-1 text-sm text-accent hover:text-accent-hover"
            >
              ดูทั้งหมดใน Library <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((entry) => {
              const meta = contentTypeMeta(entry.contentType);
              return (
                <Link
                  key={`${entry.contentType}:${entry.slug}`}
                  href={contentEntryHref(entry)}
                  className="group rounded-xl border border-border bg-bg-card p-5 transition-colors hover:border-accent/35 hover:bg-bg-elevated"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                      {resolveIconElement(meta.icon, { className: "h-3 w-3" })}
                      {meta.label}
                    </span>
                    {entry.readingTime && (
                      <span className="text-xs text-text-secondary">{entry.readingTime} นาที</span>
                    )}
                  </div>
                  <h3 className="mt-3 font-serif text-base font-semibold text-text-heading transition-colors group-hover:text-accent">
                    {entry.thaiName ? `${entry.thaiName} (${entry.title})` : entry.title}
                  </h3>
                  {(entry.summary || entry.shortDescription) && (
                    <p className="mt-2 line-clamp-2 text-sm text-text-secondary">
                      {entry.summary || entry.shortDescription}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. Explore Disciplines */}
      <section className="tpl-content mt-20">
        <div className="flex items-baseline justify-between">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-text-heading">
              สำรวจตามศาสตร์วิชา (Disciplines)
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              9 แขนงศาสตร์หลักที่เชื่อมโยงความเข้าใจเรื่องมนุษย์
            </p>
          </div>
          <Link
            href="/disciplines"
            className="inline-flex items-center gap-1 text-sm text-accent hover:text-accent-hover"
          >
            ดูทั้ง 9 ศาสตร์ <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((d) => (
            <Link
              key={d.slug}
              href={`/disciplines/${d.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-border bg-bg-card p-5 transition-colors hover:border-accent/35 hover:bg-bg-elevated"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-accent">
                    {d.enTitle}
                  </span>
                  <SchoolIcon className="h-4 w-4 text-text-secondary group-hover:text-accent" />
                </div>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-text-heading group-hover:text-accent">
                  {d.thaiTitle}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-text-secondary">{d.summary}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-accent">
                เข้าสู่หน้าศาสตร์ <ArrowRightIcon className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Learning Paths */}
      <section className="tpl-content mt-20">
        <div className="flex items-baseline justify-between">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-text-heading">
              เส้นทางการเรียนรู้ (Learning Paths)
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              ศึกษาตามลำดับขั้น พร้อมบทเรียน แบบฝึกหัด และแฟลชการ์ดทบทวน
            </p>
          </div>
          <Link
            href="/learning"
            className="inline-flex items-center gap-1 text-sm text-accent hover:text-accent-hover"
          >
            เข้าสู่ศูนย์การเรียนรู้ <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {learningPaths.map((lp) => (
            <Link
              key={lp.slug}
              href={`/learning/paths/${lp.slug}`}
              className="group rounded-xl border border-border bg-bg-card p-6 transition-colors hover:border-accent/35 hover:bg-bg-elevated"
            >
              <div className="flex items-center justify-between text-xs text-text-secondary">
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-0.5 font-medium text-accent">
                  <PathIcon className="h-3.5 w-3.5" />
                  Learning Path
                </span>
                <span>~{lp.estimatedHours} ชั่วโมง</span>
              </div>
              <h3 className="mt-3 font-serif text-lg font-semibold text-text-heading group-hover:text-accent">
                {lp.title}
              </h3>
              <p className="mt-2 text-sm text-text-secondary line-clamp-2">{lp.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. Latest Publications */}
      {latest.length > 0 && (
        <section className="tpl-content mt-20">
          <div className="flex items-baseline justify-between">
            <h2 className="font-heading text-2xl font-semibold text-text-heading">
              เผยแพร่ล่าสุด (Latest Publications)
            </h2>
            <Link
              href="/library?sort=latest"
              className="inline-flex items-center gap-1 text-sm text-accent hover:text-accent-hover"
            >
              ดูทั้งหมด <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((entry) => {
              const meta = contentTypeMeta(entry.contentType);
              return (
                <Link
                  key={`latest:${entry.contentType}:${entry.slug}`}
                  href={contentEntryHref(entry)}
                  className="group rounded-xl border border-border bg-bg-card p-5 transition-colors hover:border-accent/35 hover:bg-bg-elevated"
                >
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                    {resolveIconElement(meta.icon, { className: "h-3 w-3" })}
                    {meta.label}
                  </span>
                  <h3 className="mt-3 font-serif text-base font-semibold text-text-heading group-hover:text-accent">
                    {entry.title}
                  </h3>
                  {(entry.shortDescription || entry.summary) && (
                    <p className="mt-2 line-clamp-2 text-sm text-text-secondary">
                      {entry.shortDescription || entry.summary}
                    </p>
                  )}
                  <p className="mt-3 text-xs text-text-secondary">
                    อัปเดตล่าสุด · {formatDate(entry.updatedAt ?? entry.publishedAt) ?? "คลังความรู้"}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 8. Featured Collections & Tools */}
      <section className="tpl-content mt-20">
        <h2 className="font-heading text-2xl font-semibold text-text-heading">
          เครื่องมือและคลังพิเศษ (Featured Collections)
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/constellation"
            className="group rounded-xl border border-border bg-bg-card p-5 transition-colors hover:border-accent/35 hover:bg-bg-elevated"
          >
            <ConceptIcon className="h-5 w-5 text-accent" />
            <h3 className="mt-3 font-serif text-base font-semibold text-text-heading group-hover:text-accent">
              รากแนวคิด (ตระกูลแนวคิด)
            </h3>
            <p className="mt-1 text-xs text-text-secondary">สำรวจสายตระกูลและการสืบทอดจากรากต้นทาง</p>
          </Link>
          <Link
            href="/compare"
            className="group rounded-xl border border-border bg-bg-card p-5 transition-colors hover:border-accent/35 hover:bg-bg-elevated"
          >
            <BookIcon className="h-5 w-5 text-accent" />
            <h3 className="mt-3 font-serif text-base font-semibold text-text-heading group-hover:text-accent">
              เปรียบเทียบแนวคิด
            </h3>
            <p className="mt-1 text-xs text-text-secondary">ตารางเปรียบเทียบทฤษฎีและกรอบคิดข้ามสำนัก</p>
          </Link>
          <Link
            href="/learning/flashcards"
            className="group rounded-xl border border-border bg-bg-card p-5 transition-colors hover:border-accent/35 hover:bg-bg-elevated"
          >
            <PathIcon className="h-5 w-5 text-accent" />
            <h3 className="mt-3 font-serif text-base font-semibold text-text-heading group-hover:text-accent">
              แฟลชการ์ดทบทวน
            </h3>
            <p className="mt-1 text-xs text-text-secondary">ทบทวนความรู้ด้วยระบบ Spaced Repetition</p>
          </Link>
          <Link
            href="/guide"
            className="group rounded-xl border border-border bg-bg-card p-5 transition-colors hover:border-accent/35 hover:bg-bg-elevated"
          >
            <SchoolIcon className="h-5 w-5 text-accent" />
            <h3 className="mt-3 font-serif text-base font-semibold text-text-heading group-hover:text-accent">
              Jungian Type Analysis
            </h3>
            <p className="mt-1 text-xs text-text-secondary">บริการอ่านแนวโน้มโครงสร้าง Ego ตามกรอบจุง</p>
          </Link>
        </div>
      </section>

      {/* Recently Viewed (preserved) */}
      <Suspense fallback={<RecentlyViewedSkeleton />}>
        <RecentlyViewed />
      </Suspense>

      {/* 9. About ARCHRON */}
      <section className="tpl-content mt-20 mb-16">
        <div className="rounded-2xl border border-border bg-bg-card p-8 sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-semibold text-text-heading">
                เกี่ยวกับ ARCHRON
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-body sm:text-base">
                เป้าหมายของ ARCHRON ไม่ใช่เพียงการกระจายข้อมูล แต่คือการจัดระเบียบองค์ความรู้
                แยกแยะข้อเท็จจริงออกจากการตีความ และเปิดพื้นที่ให้ผู้เรียนพัฒนาความเข้าใจด้วยตนเองอย่างอิสระ
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-text-heading transition-colors hover:border-accent hover:text-accent"
              >
                อ่านเพิ่มเติม
              </Link>
              <Link
                href="/my-learning"
                className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-5 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent/20"
              >
                การเรียนและบันทึกของฉัน
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

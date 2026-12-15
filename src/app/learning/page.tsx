import Link from "next/link";
import type { Metadata } from "next";
import {
  getPublishedCourses,
  getPublishedLearningPaths,
} from "@/lib/content/core/loader";
import { FLASHCARD_SEEDS } from "@/lib/content/core/seeds/learning";
import { Breadcrumb } from "@/components/breadcrumb";
import { ArrowRightIcon, BookIcon, PathIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "ศูนย์การเรียนรู้ (Learning) — ARCHRON",
  description: "เส้นทางการเรียนรู้ คอร์ส บทเรียน แบบฝึกหัด และแฟลชการ์ดทบทวนความเข้าใจ",
};

export default function LearningHomePage() {
  const paths = getPublishedLearningPaths();
  const courses = getPublishedCourses();

  return (
    <main className="mx-auto max-w-[var(--container-main)] px-5 py-10 space-y-12 sm:px-8 lg:px-12">
      <Breadcrumb items={[{ label: "หน้าแรก", href: "/" }, { label: "การเรียนรู้" }]} />

      <header className="flex flex-col justify-between gap-4 border-b border-[var(--color-line)] pb-6 md:flex-row md:items-end">
        <div>
          <p className="ds-num text-[length:var(--type-caption)] font-medium uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
            Structured Learning Environment
          </p>
          <h1 className="mt-2 text-[length:var(--type-h1)] font-semibold tracking-[-0.025em] text-[color:var(--color-ink)] sm:text-[length:var(--type-h1)]">
            ระบบการเรียนรู้ ARCHRON
          </h1>
          <p className="mt-2 max-w-2xl text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
            เรียนรู้เป็นลำดับขั้นตั้งแต่พื้นฐานสู่การประยุกต์ใช้ พร้อมแบบฝึกหัดตรวจสอบความเข้าใจและแฟลชการ์ดแบบ Spaced Repetition
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/learning/flashcards"
            className="ds-num inline-flex h-10 items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-ink)] px-4 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-paper)] transition-colors hover:bg-[var(--color-graphite)]"
          >
            ทบทวนแฟลชการ์ด ({FLASHCARD_SEEDS.length}+)
            <ArrowRightIcon className="ds-icon ds-icon-sm" />
          </Link>
          <Link
            href="/my-learning"
            className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-4 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-ink)] transition-colors hover:border-[var(--color-bronze)]"
          >
            ความก้าวหน้าของฉัน
          </Link>
        </div>
      </header>

      {/* Learning Paths */}
      <section>
        <h2 className="text-[length:var(--type-h3)] font-semibold tracking-[-0.015em] text-[color:var(--color-ink)]">
          เส้นทางการเรียนรู้ (Learning Paths)
        </h2>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {paths.map((lp) => (
            <Link
              key={lp.slug}
              href={`/learning/paths/${lp.slug}`}
              className="group rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6 transition-colors hover:border-[var(--color-bronze)]"
            >
              <div className="ds-num flex items-center justify-between text-[length:var(--type-caption)] text-[color:var(--color-stone)]">
                <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-bronze)] px-2 py-0.5 font-medium text-[var(--color-bronze-dark)]">
                  <PathIcon className="ds-icon ds-icon-xs" />
                  Learning Path
                </span>
                <span>~{lp.estimatedHours} ชั่วโมง · {lp.courseSlugs.length} หลักสูตร</span>
              </div>
              <h3 className="mt-3 font-serif text-[length:var(--type-h4)] font-semibold text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
                {lp.title}
              </h3>
              <p className="mt-2 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">{lp.description}</p>
              <ul className="mt-4 space-y-1 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
                {lp.objectives.slice(0, 2).map((obj) => (
                  <li key={obj}>• {obj}</li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </section>

      {/* Courses */}
      <section>
        <h2 className="font-heading text-2xl font-semibold text-text-heading">
          หลักสูตรทั้งหมด (Courses)
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {courses.map((course) => {
            const lessonCount = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
            return (
              <Link
                key={course.slug}
                href={`/learning/courses/${course.slug}`}
                className="group rounded-2xl border border-border bg-bg-card p-6 transition-colors hover:border-accent/40 hover:bg-bg-elevated"
              >
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-0.5 font-medium text-accent">
                    <BookIcon className="ds-icon ds-icon-xs" />
                    Course
                  </span>
                  <span>{course.modules.length} หน่วย · {lessonCount} บทเรียน · {course.estimatedMinutes} นาที</span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold text-text-heading group-hover:text-accent">
                  {course.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary">{course.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
                  เข้าสู่หลักสูตร <ArrowRightIcon className="ds-icon ds-icon-sm" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

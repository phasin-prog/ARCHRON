import type { Metadata } from "next";
import Link from "next/link";
import {
  getPublishedCourses,
  getPublishedLearningPaths,
} from "@/lib/content/core/loader";
import { Breadcrumb } from "@/components/breadcrumb";
import { ArrowRightIcon, PathIcon, ScholarIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "เส้นทางการเรียนรู้ (Learning) | ARCHRON",
  description: "เส้นทางการเรียนรู้ หลักสูตร และบทเรียนแบบมีลำดับ พร้อมแฟลชการ์ดทบทวนความรู้",
};

const DIFFICULTY_LABEL: Record<string, string> = {
  beginner: "ผู้เริ่มต้น",
  intermediate: "ระดับกลาง",
  advanced: "อ่านลึก",
};

export default function LearningPage() {
  const paths = getPublishedLearningPaths();
  const courses = getPublishedCourses();

  return (
    <main className="mx-auto max-w-[var(--container-main)] px-5 py-10 sm:px-8 lg:px-12">
      <Breadcrumb items={[{ label: "หน้าแรก", href: "/" }, { label: "การเรียนรู้" }]} />
      <header className="mt-4 border-b border-[var(--color-line)] pb-6">
        <p className="ds-num text-[length:var(--type-caption)] font-medium uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
          Learning Paths &amp; Courses
        </p>
        <h1 className="mt-2 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
          เส้นทางการเรียนรู้
        </h1>
        <p className="mt-3 max-w-2xl font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-graphite)]">
          เรียนอย่างมีลำดับจากเส้นทางการเรียนรู้และหลักสูตรที่จัดเตรียมไว้
          พร้อมแบบฝึกหัดระหว่างบทเรียนและแฟลชการ์ดสำหรับทบทวนด้วยตนเอง
        </p>
      </header>

      <section className="mt-10">
        <div className="flex items-baseline justify-between border-b border-[var(--color-line)] pb-3">
          <h2 className="flex items-center gap-2 text-[length:var(--type-h3)] font-semibold leading-ds-heading text-[color:var(--color-ink)]">
            <PathIcon className="ds-icon ds-icon-sm text-[color:var(--color-bronze-dark)]" />
            เส้นทางการเรียนรู้ ({paths.length})
          </h2>
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {paths.map((path) => (
            <Link
              key={path.slug}
              href={`/learning/paths/${path.slug}`}
              className="group flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
            >
              <span className="ds-num text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)]">
                {DIFFICULTY_LABEL[path.difficulty] ?? path.difficulty} · ~{path.estimatedHours} ชั่วโมง · {path.courseSlugs.length} หลักสูตร
              </span>
              <h3 className="mt-2 font-serif text-[length:var(--type-h3)] font-semibold leading-ds-h3 text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
                {path.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
                {path.description}
              </p>
              <span className="ds-num mt-4 inline-flex items-center gap-1.5 text-[length:var(--type-caption)] font-medium leading-ds-caption text-[color:var(--color-bronze-dark)]">
                เปิดเส้นทางการเรียนรู้
                <ArrowRightIcon className="ds-icon ds-icon-xs" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-baseline justify-between border-b border-[var(--color-line)] pb-3">
          <h2 className="flex items-center gap-2 text-[length:var(--type-h3)] font-semibold leading-ds-heading text-[color:var(--color-ink)]">
            <ScholarIcon className="ds-icon ds-icon-sm text-[color:var(--color-bronze-dark)]" />
            หลักสูตร ({courses.length})
          </h2>
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {courses.map((course) => {
            const lessonCount = course.modules.reduce((acc, mod) => acc + mod.lessons.length, 0);
            return (
              <Link
                key={course.slug}
                href={`/learning/courses/${course.slug}`}
                className="group flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
              >
                <span className="ds-num text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)]">
                  {course.modules.length} หน่วย · {lessonCount} บทเรียน · ~{course.estimatedMinutes} นาที
                </span>
                <h3 className="mt-2 font-serif text-[length:var(--type-h3)] font-semibold leading-ds-h3 text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
                  {course.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
                  {course.description}
                </p>
                <span className="ds-num mt-4 inline-flex items-center gap-1.5 text-[length:var(--type-caption)] font-medium leading-ds-caption text-[color:var(--color-bronze-dark)]">
                  เปิดหลักสูตร
                  <ArrowRightIcon className="ds-icon ds-icon-xs" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
          <div>
            <h2 className="font-serif text-[length:var(--type-body-lg)] font-semibold leading-ds-h3 text-[color:var(--color-ink)]">
              แฟลชการ์ดทบทวนความรู้
            </h2>
            <p className="mt-1 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
              ทบทวนแนวคิดสำคัญด้วยระบบทบทวนแบบเว้นช่วง ทำงานและบันทึกผลในเครื่องของคุณ
            </p>
          </div>
          <Link
            href="/learning/flashcards"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-paper)] px-4 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-bronze-dark)] transition-colors hover:border-[var(--color-bronze)]"
          >
            เปิดแฟลชการ์ด
            <ArrowRightIcon className="ds-icon ds-icon-xs" />
          </Link>
        </div>
      </section>
    </main>
  );
}

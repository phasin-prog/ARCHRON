import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { findLessonBySlug, getPublishedCourses } from "@/lib/content/core/loader";
import { Breadcrumb } from "@/components/breadcrumb";
import { MarkdownRenderer } from "@/components/reading/markdown-renderer";
import { LessonInteractive } from "@/components/learning/lesson-interactive";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { OpticalFocusEngine } from "@/components/reading/optical-focus-engine";

export function generateStaticParams() {
  const params: { slug: string }[] = [];
  for (const course of getPublishedCourses()) {
    for (const mod of course.modules) {
      for (const lesson of mod.lessons) {
        if (lesson.status === "published") {
          params.push({ slug: lesson.slug });
        }
      }
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const found = findLessonBySlug(slug);
  if (!found) return { title: "ไม่พบบทเรียน | ARCHRON" };
  return {
    title: `${found.lesson.title} | ARCHRON Learning`,
    description: found.lesson.summary,
  };
}

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const found = findLessonBySlug(slug);
  if (!found) notFound();

  const { course, moduleTitle, lesson, prevSlug, nextSlug } = found;

  return (
    <main className="mx-auto max-w-[var(--container-main)] px-5 py-10 sm:px-8 lg:px-12">
      <Breadcrumb
        items={[
          { label: "หน้าแรก", href: "/" },
          { label: "การเรียนรู้", href: "/learning" },
          { label: course.title, href: `/learning/courses/${course.slug}` },
          { label: lesson.title },
        ]}
      />

      <div className="mx-auto max-w-[var(--container-longform)]">
        <header className="mt-4 border-b border-[var(--color-line)] pb-6">
          <p className="text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)]">
            {moduleTitle} · ประมาณ {lesson.estimatedMinutes} นาที
          </p>
          <h1 className="ds-balance mt-2 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
            {lesson.title}
          </h1>
          <p className="mt-4 font-serif text-[length:var(--type-body-lg)] leading-ds-body-lg text-[color:var(--color-graphite)]">
            {lesson.summary}
          </p>
        </header>

        <article className="mt-8 md-body">
          <MarkdownRenderer content={lesson.bodyMarkdown} />
        </article>

        {lesson.references.length > 0 ? (
          <section className="mt-10 border-t border-[var(--color-line)] pt-6">
            <h2 className="font-serif text-[length:var(--type-body-lg)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
              แหล่งอ้างอิงประกอบบทเรียน
            </h2>
            <ol className="mt-4 space-y-2.5 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
              {lesson.references.map((ref, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="ds-num shrink-0 font-medium text-[color:var(--color-bronze-dark)]">
                    {i + 1}.
                  </span>
                  <span>
                    {ref.author ? `${ref.author} - ` : ""}
                    <span className="text-[color:var(--color-ink)]">{ref.title}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        <div className="mt-10">
          <LessonInteractive
            lessonSlug={lesson.slug}
            courseSlug={course.slug}
            exercises={lesson.exercises}
          />
        </div>

        {/* Previous / Next Lesson Navigation */}
        <nav
          aria-label="นำทางระหว่างบทเรียน"
          className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-line)] pt-6"
        >
          {prevSlug ? (
            <Link
              href={`/learning/lessons/${prevSlug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-4 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-ink)] transition-colors hover:border-[var(--color-bronze)]"
            >
              <ArrowLeftIcon className="ds-icon ds-icon-sm" />
              บทเรียนก่อนหน้า
            </Link>
          ) : (
            <Link
              href={`/learning/courses/${course.slug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-4 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)] transition-colors hover:border-[var(--color-bronze)] hover:text-[color:var(--color-ink)]"
            >
              <ArrowLeftIcon className="ds-icon ds-icon-sm" />
              กลับสู่ภาพรวมหลักสูตร
            </Link>
          )}

          {nextSlug ? (
            <Link
              href={`/learning/lessons/${nextSlug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-ink)] px-4 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-paper)] transition-colors hover:bg-[var(--color-graphite)]"
            >
              บทเรียนถัดไป
              <ArrowRightIcon className="ds-icon ds-icon-sm" />
            </Link>
          ) : null}
        </nav>
      </div>

      <OpticalFocusEngine containerSelector=".md-body" />
    </main>
  );
}

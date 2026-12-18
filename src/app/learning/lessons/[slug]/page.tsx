import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { findLessonBySlug, getPublishedCourses } from "@/lib/content/core/loader";
import { Breadcrumb } from "@/components/breadcrumb";
import { MarkdownRenderer } from "@/components/reading/markdown-renderer";
import { LessonInteractive } from "@/components/learning/lesson-interactive";
import { ArrowRightIcon } from "@/components/icons";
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
    <main className="tpl-content py-10 space-y-8">
      <Breadcrumb
        items={[
          { label: "หน้าแรก", href: "/" },
          { label: "การเรียนรู้", href: "/learning" },
          { label: course.title, href: `/learning/courses/${course.slug}` },
          { label: lesson.title },
        ]}
      />

      <header className="rounded-2xl border border-border bg-bg-card p-6 sm:p-8">
        <p className="text-xs font-medium text-accent">
          {moduleTitle} · ~{lesson.estimatedMinutes} นาที
        </p>
        <h1 className="mt-2 font-heading text-2xl font-bold text-text-heading sm:text-3xl">
          {lesson.title}
        </h1>
        <p className="mt-2 text-sm text-text-secondary sm:text-base">{lesson.summary}</p>
      </header>

      <article className="rounded-2xl border border-border bg-bg-card p-6 sm:p-8">
        <div className="prose-archron max-w-[720px] mx-auto">
          <MarkdownRenderer content={lesson.bodyMarkdown} />
        </div>
      </article>

      {lesson.references.length > 0 && (
        <section className="rounded-2xl border border-border bg-bg-card p-6">
          <h2 className="font-heading text-lg font-semibold text-text-heading">
            แหล่งอ้างอิงประกอบบทเรียน
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-text-secondary">
            {lesson.references.map((ref, i) => (
              <li key={i}>
                • {ref.author ? `${ref.author} - ` : ""}
                <span className="text-text-heading">{ref.title}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <LessonInteractive
        lessonSlug={lesson.slug}
        courseSlug={course.slug}
        exercises={lesson.exercises}
      />

      {/* Previous / Next Lesson Navigation */}
      <nav className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        {prevSlug ? (
          <Link
            href={`/learning/lessons/${prevSlug}`}
            className="rounded-full border border-border px-5 py-2 text-sm text-text-heading hover:border-accent hover:text-accent"
          >
            ← บทเรียนก่อนหน้า
          </Link>
        ) : (
          <Link
            href={`/learning/courses/${course.slug}`}
            className="rounded-full border border-border px-5 py-2 text-sm text-text-secondary hover:text-accent"
          >
            ← กลับสู่ภาพรวมหลักสูตร
          </Link>
        )}

        {nextSlug && (
          <Link
            href={`/learning/lessons/${nextSlug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2 text-sm font-medium text-text-inverse"
          >
            บทเรียนถัดไป <ArrowRightIcon className="ds-icon ds-icon-sm" />
          </Link>
        )}
      </nav>
      <OpticalFocusEngine containerSelector=".prose-archron" />
    </main>
  );
}

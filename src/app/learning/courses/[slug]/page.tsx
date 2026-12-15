import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCourseBySlug, getPublishedCourses } from "@/lib/content/core/loader";
import { Breadcrumb } from "@/components/breadcrumb";
import { ArrowRightIcon } from "@/components/icons";

export function generateStaticParams() {
  return getPublishedCourses().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "ไม่พบหลักสูตร — ARCHRON" };
  return {
    title: `${course.title} — ARCHRON Learning`,
    description: course.description,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <main className="tpl-content py-10 space-y-8">
      <Breadcrumb
        items={[
          { label: "หน้าแรก", href: "/" },
          { label: "การเรียนรู้", href: "/learning" },
          { label: course.title },
        ]}
      />

      <header className="rounded-2xl border border-border bg-bg-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary">
          <span className="rounded-full bg-accent/10 px-3 py-1 font-medium text-accent">
            Course
          </span>
          <span>• {course.modules.length} หน่วยการเรียน</span>
          <span>• {totalLessons} บทเรียน</span>
          <span>• ~{course.estimatedMinutes} นาที</span>
        </div>
        <h1 className="mt-3 font-heading text-3xl font-bold text-text-heading">
          {course.title}
        </h1>
        <p className="mt-3 text-base text-text-body">{course.description}</p>

        <div className="mt-6">
          <h2 className="font-heading text-base font-semibold text-text-heading">
            สิ่งที่ผู้เรียนจะได้รับ (Learning Objectives)
          </h2>
          <ul className="mt-2 space-y-1.5 text-sm text-text-body">
            {course.objectives.map((obj) => (
              <li key={obj}>• {obj}</li>
            ))}
          </ul>
        </div>
      </header>

      <section className="space-y-5">
        <h2 className="font-heading text-xl font-semibold text-text-heading">
          โครงสร้างบทเรียน (Modules & Lessons)
        </h2>
        {course.modules.map((mod) => (
          <div key={mod.id} className="rounded-2xl border border-border bg-bg-card p-6">
            <h3 className="font-serif text-lg font-semibold text-text-heading">{mod.title}</h3>
            <p className="mt-1 text-sm text-text-secondary">{mod.description}</p>
            <div className="mt-4 space-y-2.5">
              {mod.lessons.map((lesson, idx) => (
                <Link
                  key={lesson.slug}
                  href={`/learning/lessons/${lesson.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-border/70 bg-bg p-4 transition-colors hover:border-accent/40 hover:bg-bg-elevated"
                >
                  <div>
                    <p className="text-xs text-accent">
                      บทเรียนที่ {idx + 1} · {lesson.estimatedMinutes} นาที
                      {lesson.exercises.length > 0 && ` · ${lesson.exercises.length} แบบฝึกหัด`}
                    </p>
                    <p className="mt-0.5 font-serif text-base font-medium text-text-heading group-hover:text-accent">
                      {lesson.title}
                    </p>
                  </div>
                  <ArrowRightIcon className="ds-icon ds-icon-sm text-text-secondary group-hover:text-accent" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}

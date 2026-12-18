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
  if (!course) return { title: "ไม่พบหลักสูตร | ARCHRON" };
  return {
    title: `${course.title} | ARCHRON Learning`,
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
    <main className="mx-auto max-w-[var(--container-main)] px-5 py-10 sm:px-8 lg:px-12">
      <Breadcrumb
        items={[
          { label: "หน้าแรก", href: "/" },
          { label: "การเรียนรู้", href: "/learning" },
          { label: course.title },
        ]}
      />

      <header className="mt-4 border-b border-[var(--color-line)] pb-6">
        <p className="ds-num text-[length:var(--type-caption)] font-medium uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
          Course
        </p>
        <h1 className="ds-balance mt-2 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
          {course.title}
        </h1>
        <p className="mt-4 max-w-[var(--container-longform)] font-serif text-[length:var(--type-body-lg)] leading-ds-body-lg text-[color:var(--color-graphite)]">
          {course.description}
        </p>
        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[length:var(--type-caption)]">
          <div className="flex items-baseline gap-2">
            <dt className="text-[color:var(--color-graphite)]">หน่วยการเรียน</dt>
            <dd className="ds-num font-medium text-[color:var(--color-ink)]">{course.modules.length}</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="text-[color:var(--color-graphite)]">บทเรียน</dt>
            <dd className="ds-num font-medium text-[color:var(--color-ink)]">{totalLessons}</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="text-[color:var(--color-graphite)]">เวลาเรียนประมาณ</dt>
            <dd className="ds-num font-medium text-[color:var(--color-ink)]">{course.estimatedMinutes} นาที</dd>
          </div>
        </dl>
      </header>

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="font-serif text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
            สิ่งที่ผู้เรียนจะได้รับ
          </h2>
          <ul className="mt-4 space-y-3 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-ink)]">
            {course.objectives.map((obj) => (
              <li key={obj} className="flex items-start gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-bronze)]" aria-hidden="true" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-[var(--color-line)] pt-8">
          <h2 className="font-serif text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
            โครงสร้างบทเรียน
          </h2>
          <div className="mt-6 space-y-8">
            {course.modules.map((mod, modIdx) => (
              <section key={mod.id} aria-labelledby={`module-${mod.id}`}>
                <div className="flex items-baseline gap-3">
                  <span className="ds-num text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)]">
                    {String(modIdx + 1).padStart(2, "0")}
                  </span>
                  <h3
                    id={`module-${mod.id}`}
                    className="font-serif text-[length:var(--type-body-lg)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]"
                  >
                    {mod.title}
                  </h3>
                </div>
                <p className="mt-1 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
                  {mod.description}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {mod.lessons.map((lesson, idx) => (
                    <li key={lesson.slug}>
                      <Link
                        href={`/learning/lessons/${lesson.slug}`}
                        className="group flex min-h-[44px] items-center justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-4 py-3 transition-colors duration-150 hover:border-[var(--color-bronze)]"
                      >
                        <div>
                          <p className="text-[length:var(--type-caption)] text-[color:var(--color-bronze-dark)]">
                            บทเรียนที่ {idx + 1} · {lesson.estimatedMinutes} นาที
                            {lesson.exercises.length > 0 ? ` · ${lesson.exercises.length} แบบฝึกหัด` : ""}
                          </p>
                          <p className="mt-0.5 font-serif text-[length:var(--type-body)] font-medium leading-ds-h4 text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
                            {lesson.title}
                          </p>
                        </div>
                        <ArrowRightIcon className="ds-icon ds-icon-sm shrink-0 text-[color:var(--color-graphite)] group-hover:text-[color:var(--color-bronze-dark)]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

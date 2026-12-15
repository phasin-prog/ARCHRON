import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getCourseBySlug,
  getLearningPathBySlug,
  getPublishedLearningPaths,
} from "@/lib/content/core/loader";
import { Breadcrumb } from "@/components/breadcrumb";
import { ArrowRightIcon } from "@/components/icons";

export function generateStaticParams() {
  return getPublishedLearningPaths().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const path = getLearningPathBySlug(slug);
  if (!path) return { title: "ไม่พบเส้นทางการเรียนรู้ — ARCHRON" };
  return {
    title: `${path.title} — ARCHRON Learning`,
    description: path.description,
  };
}

export default async function LearningPathDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const path = getLearningPathBySlug(slug);
  if (!path) notFound();

  const courses = path.courseSlugs
    .map((cs) => getCourseBySlug(cs))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <main className="tpl-content py-10 space-y-8">
      <Breadcrumb
        items={[
          { label: "หน้าแรก", href: "/" },
          { label: "การเรียนรู้", href: "/learning" },
          { label: path.title },
        ]}
      />

      <header className="rounded-2xl border border-border bg-bg-card p-6 sm:p-8">
        <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          Learning Path · ~{path.estimatedHours} ชั่วโมง
        </span>
        <h1 className="mt-3 font-heading text-3xl font-bold text-text-heading">
          {path.title}
        </h1>
        <p className="mt-3 text-base text-text-body">{path.description}</p>

        <div className="mt-6">
          <h2 className="font-heading text-base font-semibold text-text-heading">
            วัตถุประสงค์การเรียนรู้ (Learning Objectives)
          </h2>
          <ul className="mt-2 space-y-1.5 text-sm text-text-body">
            {path.objectives.map((obj) => (
              <li key={obj}>• {obj}</li>
            ))}
          </ul>
        </div>
      </header>

      <section>
        <h2 className="font-heading text-xl font-semibold text-text-heading">
          ลำดับหลักสูตรในเส้นทางนี้
        </h2>
        <div className="mt-4 space-y-4">
          {courses.map((course, idx) => (
            <Link
              key={course.slug}
              href={`/learning/courses/${course.slug}`}
              className="group flex flex-col justify-between gap-4 rounded-2xl border border-border bg-bg-card p-6 transition-colors hover:border-accent/40 hover:bg-bg-elevated sm:flex-row sm:items-center"
            >
              <div>
                <span className="text-xs font-medium text-accent">
                  หลักสูตรที่ {idx + 1} · {course.estimatedMinutes} นาที
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-text-heading group-hover:text-accent">
                  {course.title}
                </h3>
                <p className="mt-1.5 text-sm text-text-secondary">{course.description}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-text-inverse">
                เริ่มเรียน <ArrowRightIcon className="ds-icon ds-icon-sm" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

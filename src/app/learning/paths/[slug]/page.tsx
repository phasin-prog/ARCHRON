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

const DIFFICULTY_LABEL: Record<string, string> = {
  beginner: "ผู้เริ่มต้น",
  intermediate: "ระดับกลาง",
  advanced: "อ่านลึก",
  "source-note": "บันทึกอ้างอิง",
};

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
  if (!path) return { title: "ไม่พบเส้นทางการเรียนรู้ | ARCHRON" };
  return {
    title: `${path.title} | ARCHRON Learning`,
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
    <main className="mx-auto max-w-[var(--container-main)] px-5 py-10 sm:px-8 lg:px-12">
      <Breadcrumb
        items={[
          { label: "หน้าแรก", href: "/" },
          { label: "การเรียนรู้", href: "/learning" },
          { label: path.title },
        ]}
      />

      <header className="mt-4 border-b border-[var(--color-line)] pb-6">
        <p className="ds-num text-[length:var(--type-caption)] font-medium uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
          Learning Path
        </p>
        <h1 className="ds-balance mt-2 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
          {path.title}
        </h1>
        <p className="mt-4 max-w-[var(--container-longform)] font-serif text-[length:var(--type-body-lg)] leading-ds-body-lg text-[color:var(--color-graphite)]">
          {path.description}
        </p>
        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[length:var(--type-caption)]">
          <div className="flex items-baseline gap-2">
            <dt className="text-[color:var(--color-graphite)]">ระดับ</dt>
            <dd className="font-medium text-[color:var(--color-ink)]">
              {DIFFICULTY_LABEL[path.difficulty] ?? path.difficulty}
            </dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="text-[color:var(--color-graphite)]">เวลาเรียนประมาณ</dt>
            <dd className="ds-num font-medium text-[color:var(--color-ink)]">{path.estimatedHours} ชั่วโมง</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="text-[color:var(--color-graphite)]">หลักสูตรในเส้นทาง</dt>
            <dd className="ds-num font-medium text-[color:var(--color-ink)]">{courses.length}</dd>
          </div>
        </dl>
      </header>

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="font-serif text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
            วัตถุประสงค์การเรียนรู้
          </h2>
          <ul className="mt-4 space-y-3 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-ink)]">
            {path.objectives.map((obj) => (
              <li key={obj} className="flex items-start gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-bronze)]" aria-hidden="true" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-[var(--color-line)] pt-8">
          <h2 className="font-serif text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
            ลำดับหลักสูตรในเส้นทางนี้
          </h2>
          <ol className="mt-5 space-y-3">
            {courses.map((course, idx) => (
              <li key={course.slug}>
                <Link
                  href={`/learning/courses/${course.slug}`}
                  className="group flex min-h-[44px] flex-col justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 transition-colors duration-150 hover:border-[var(--color-bronze)] sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-4">
                    <span className="ds-num mt-0.5 shrink-0 text-[length:var(--type-h4)] font-semibold text-[color:var(--color-bronze-dark)]/70">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[length:var(--type-caption)] text-[color:var(--color-bronze-dark)]">
                        หลักสูตร · {course.estimatedMinutes} นาที
                      </p>
                      <h3 className="mt-1 font-serif text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
                        {course.title}
                      </h3>
                      <p className="mt-1.5 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
                        {course.description}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 self-start text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)] sm:self-auto">
                    เปิดหลักสูตร
                    <ArrowRightIcon className="ds-icon ds-icon-sm" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}

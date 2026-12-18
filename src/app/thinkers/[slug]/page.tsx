import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Thinker, School } from "@/lib/content/core/seeds/schools";
import { SCHOOLS } from "@/lib/content/core/seeds/schools";
import { getPublicEntries, getPublicSchools } from "@/lib/content/publishing/public-source";
import { disciplineMeta } from "@/components/discipline-meta";
import { InternalConceptLink } from "@/components/reading/internal-concept-link";
import { breadcrumbLd, organizationLd } from "@/lib/content/seo/structured-data";
import { ArrowRightIcon } from "@/components/icons";
import { OpticalFocusEngine } from "@/components/reading/optical-focus-engine";

const mdComponents: Components = {
  a({ href, children }) {
    const h = typeof href === "string" ? href : "";
    const m = h.match(/^\/concepts\/([^/#?]+)/);
    if (m) {
      const label = typeof children === "string" ? children : String(children ?? "");
      return <InternalConceptLink slug={m[1]} label={label} />;
    }
    if (/^https?:\/\//.test(h)) {
      return (
        <a href={h} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    return <a href={h}>{children}</a>;
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

function findThinkerAndSchool(slug: string, schools: School[]): { thinker: Thinker; school: School } | null {
  for (const s of schools) {
    const t = s.thinkers.find((x) => x.nameEn.toLowerCase().replace(/\s+/g, "-") === slug);
    if (t) {
      return { thinker: t, school: s };
    }
  }
  return null;
}

export const revalidate = 300;

export async function generateStaticParams() {
  const [schools, allEntries] = await Promise.all([
    getPublicSchools(),
    getPublicEntries(),
  ]);
  const params: { slug: string }[] = [];
  for (const s of schools) {
    for (const t of s.thinkers) {
      const hasRelated = allEntries.some((e) => {
        if (e.status !== "published") return false;
        const mainThinkers = "mainThinkers" in e ? e.mainThinkers : undefined;
        return (
          mainThinkers?.includes(t.nameEn) ||
          mainThinkers?.includes(t.nameTh) ||
          e.bodyMarkdown?.includes(t.nameTh) ||
          e.bodyMarkdown?.includes(t.nameEn)
        );
      });
      if (hasRelated) {
        params.push({ slug: t.nameEn.toLowerCase().replace(/\s+/g, "-") });
      }
    }
  }
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const schools = await getPublicSchools();
  const res = findThinkerAndSchool(slug, schools);
  if (!res) return { title: "ไม่พบข้อมูลนักคิด | ARCHRON" };
  return {
    title: `ประวัตินักปราชญ์: ${res.thinker.nameTh} (${res.thinker.nameEn}) | ARCHRON`,
    description: res.thinker.bio || `ประวัติ ผลงาน และความสัมพันธ์เชิงปรัชญาของ ${res.thinker.nameTh}`,
  };
}

export default async function ThinkerDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const schools = await getPublicSchools();
  const res = findThinkerAndSchool(slug, schools);
  if (!res) notFound();

  const { thinker: t, school: s } = res;
  const meta = disciplineMeta(s.field);

  const bioContent = t.bio;
  const bioIsMarkdown = false;

  const ldJson = {
    "@context": "https://schema.org",
    "@graph": [
      organizationLd(),
      breadcrumbLd([
        { name: "หน้าแรก", href: "/" },
        { name: "นักปราชญ์", href: "/thinkers" },
        { name: t.nameTh, href: `/thinkers/${slug}` },
      ]),
    ],
  };

  const allEntries = await getPublicEntries();
  const relatedEntries = allEntries.filter(
    (e) => {
      if (e.status !== "published") return false;
      const mainThinkers = "mainThinkers" in e ? e.mainThinkers : undefined;
      return (
        mainThinkers?.includes(t.nameEn) ||
        mainThinkers?.includes(t.nameTh) ||
        e.bodyMarkdown?.includes(t.nameTh) ||
        e.bodyMarkdown?.includes(t.nameEn)
      );
    },
  );

  // ป้องกันหน้าเปล่า: ถ้านักคิดไม่มีงานเขียนหรือเนื้อหาเกี่ยวข้องเลย ให้แสดง 404 (notFound)
  if (relatedEntries.length === 0) {
    notFound();
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }} />
      <main className="atmo-biography px-4 sm:px-6 pb-24 pt-10">
      <div className="tpl-reference">
        <nav aria-label="เส้นทางนำทาง" className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
          <ol className="flex flex-wrap items-center gap-1">
            <li className="inline-flex items-center gap-0.5">
              <Link href="/" className="rounded px-2 py-1.5 transition-colors hover:text-[color:var(--color-bronze-dark)] focus-visible:ring-1 focus-visible:ring-[var(--color-bronze-dark)]/60 focus-visible:outline-none">หน้าแรก</Link>
              <ArrowRightIcon className="ds-icon ds-icon-sm" />
            </li>
            <li className="inline-flex items-center gap-0.5">
              <Link href="/thinkers" className="rounded px-2 py-1.5 transition-colors hover:text-[color:var(--color-bronze-dark)] focus-visible:ring-1 focus-visible:ring-[var(--color-bronze-dark)]/60 focus-visible:outline-none">นักปราชญ์</Link>
              <ArrowRightIcon className="ds-icon ds-icon-sm" />
            </li>
            <li className="px-2 py-1.5 text-[color:var(--color-ink)]" aria-current="page">{t.nameTh}</li>
          </ol>
        </nav>

        <header
          className="mt-8 rounded-[var(--radius-md)] border border-[var(--color-line)]/40 bg-[var(--color-white)]/20 p-8 relative overflow-hidden"
          style={{ "--discipline-accent": meta.accent } as CSSProperties}
        >
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 h-44 w-44 rounded-full blur-[80px]"
            style={{ backgroundColor: "color-mix(in srgb, var(--discipline-accent) 12%, transparent)" }}
          />

          <div className="relative z-10">
            <span className="text-[length:var(--type-caption)] font-semibold tracking-wider text-[color:var(--color-bronze-dark)]/80 block mb-1">
              นักปราชญ์ / ผู้สร้างสรรค์แนวคิด
            </span>
            <h1 className="font-serif text-[length:var(--type-h1)] font-semibold text-[color:var(--color-ink)] md:text-[length:var(--type-h1)]">
              {t.nameTh}
            </h1>
            <p className="mt-1 text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]/60">
              {t.nameEn} · {t.era} · สังกัดสำนัก{" "}
              <span className="text-[color:var(--color-ink)]">
                {s.nameTh} ({s.nameEn})
              </span>
            </p>
          </div>

          {t.quote && (
            <blockquote className="mt-8 border-l border-[var(--color-bronze-dark)]/50 pl-5 font-serif text-[length:var(--type-body-lg)] italic leading-ds-body-sm text-[color:var(--color-bronze-dark)]">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
          )}
        </header>

        <section className="mt-12">
          <h2 className="font-serif text-[length:var(--type-h3)] font-semibold text-[color:var(--color-ink)] border-b border-[var(--color-line)]/20 pb-3">
            ประวัติและชีวิตเบื้องต้น
          </h2>
          {bioContent ? (
            bioIsMarkdown ? (
              <div className="md-body mt-6">
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
                  {bioContent}
                </ReactMarkdown>
              </div>
            ) : (
              <p className="mt-6 text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-ink)] whitespace-pre-line">
                {bioContent}
              </p>
            )
          ) : (
            <p className="mt-6 text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-ink)] whitespace-pre-line">
              - ไม่มีข้อมูลประวัติชีวิตเพิ่มเติมในขณะนี้ -
            </p>
          )}
        </section>

        {t.relationships && (
          <section className="mt-12">
            <h2 className="font-serif text-[length:var(--type-h3)] font-semibold text-[color:var(--color-ink)] border-b border-[var(--color-line)]/20 pb-3">
              ความสัมพันธ์และอิทธิพลทางความคิด
            </h2>
            <p className="mt-6 text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-ink)] whitespace-pre-line">
              {t.relationships}
            </p>
          </section>
        )}

        <section className="mt-12">
          <h2 className="font-serif text-[length:var(--type-h3)] font-semibold text-[color:var(--color-ink)] border-b border-[var(--color-line)]/20 pb-3">
            ผลงานและเอกสารวิชาการสำคัญ
          </h2>
          <div className="archron-panel mt-6 p-6">
            <ul className="space-y-3">
              {t.masterpieces.map((m) => (
                <li key={m} className="flex items-start gap-2.5 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-ink)]">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {t.timeline && t.timeline.length > 0 && (
          <section className="mt-12">
            <h2 className="font-serif text-[length:var(--type-h3)] font-semibold text-[color:var(--color-ink)] border-b border-[var(--color-line)]/20 pb-3">
              เส้นเวลาชีวิต
            </h2>
            <div className="mt-6 relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-[var(--color-line)]/30" />
              
              <div className="space-y-6">
                {t.timeline.map((event, idx) => (
                  <div key={idx} className="relative pl-10">
                    <div className="absolute left-2.5 top-1.5 h-3 w-3 rounded-full border-2 border-[var(--color-bronze-dark)] bg-[var(--color-paper)]" />
                    
                    <div className="archron-panel p-4">
                      <span className="text-[length:var(--type-caption)] font-semibold text-[color:var(--color-bronze-dark)]/80">
                        {event.year}
                      </span>
                      <h3 className="mt-1 font-serif text-[length:var(--type-body)] font-medium text-[color:var(--color-ink)]">
                        {event.title}
                      </h3>
                      {event.description && (
                        <p className="mt-2 text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]/70 leading-ds-body">
                          {event.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {(() => {
          const relatedThinkers = schools
            .flatMap((sch) => sch.thinkers.map((th) => ({ ...th, schoolId: sch.id, schoolNameTh: sch.nameTh })))
            .filter((other) => {
              if (other.nameEn === t.nameEn) return false;
              return (
                other.schoolId === s.id ||
                t.relationships?.includes(other.nameEn) ||
                other.relationships?.includes(t.nameEn)
              );
            })
            .slice(0, 4);
          
          if (relatedThinkers.length === 0) return null;
          
          return (
            <section className="mt-12">
              <h2 className="font-serif text-[length:var(--type-h3)] font-semibold text-[color:var(--color-ink)] border-b border-[var(--color-line)]/20 pb-3">
                นักคิดที่เกี่ยวข้อง
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {relatedThinkers.map((other) => {
                  const otherSlug = other.nameEn.toLowerCase().replace(/\s+/g, "-");
                  return (
                    <Link
                      key={other.nameEn}
                      href={`/thinkers/${otherSlug}`}
                      className="archron-card p-4 transition-all hover:border-[var(--color-bronze-dark)]/45"
                    >
                      <h3 className="font-serif text-[length:var(--type-body)] font-medium text-[color:var(--color-ink)] hover:text-[color:var(--color-bronze-dark)]">
                        {other.nameTh}
                      </h3>
                      <p className="mt-0.5 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]/55">
                        {other.nameEn} · {other.era}
                      </p>
                      <p className="mt-1 text-[length:var(--type-micro)] text-[color:var(--color-bronze-dark)]/70">
                        สังกัด {other.schoolNameTh}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })()}

        <section className="mt-16">
          <h2 className="font-serif text-[length:var(--type-h3)] font-semibold text-[color:var(--color-ink)] border-b border-[var(--color-line)]/20 pb-3">
            งานเขียนและแนวคิดที่เกี่ยวข้องในระบบ
          </h2>
          {relatedEntries.length === 0 ? (
            <p className="mt-6 rounded-[var(--radius-md)] border border-[var(--color-ink)]/10 bg-[var(--color-white)]/20 p-8 text-center text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]/60">
              ยังไม่มีงานเขียนหรือคำอธิบายคำศัพท์วิชาการในคลังสำหรับ {t.nameTh}
            </p>
          ) : (
            <div className="mt-6 space-y-4">
              {relatedEntries.map((e) => (
                <Link
                  key={e.slug}
                  href={e.contentType === "article" ? `/articles/${e.slug}` : `/concepts/${e.slug}`}
                  className="flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-line)]/30 bg-[var(--color-white)]/20 p-5 transition-colors hover:bg-[var(--color-white)]/50 hover:border-[var(--color-bronze-dark)]/25"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-[var(--color-bronze-dark)]/10 px-2 py-0.5 text-[length:var(--type-micro)] font-semibold text-[color:var(--color-bronze-dark)] mb-1">
                      {e.contentType === "article" ? "บทความ" : "คลังแนวคิด"}
                    </span>
                    <h3 className="font-serif text-[length:var(--type-body)] text-[color:var(--color-ink)] hover:text-[color:var(--color-bronze-dark)]">
                      {e.title}
                    </h3>
                    <p className="mt-1 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]/60 line-clamp-1">
                      {e.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
    <OpticalFocusEngine containerSelector="main" />
    </>
  );
}

// หน้าอ่าน Unified (articles/concepts) — ใช้ ReadingToc + ReadingDock (ดูไฟล์ในโฟลเดอร์เดียวกัน)
import type { ComponentType, ReactNode } from "react";
import Link from "next/link";
import type { ContentEntry, RelationType, SourceItem, Difficulty } from "@/types/content";
import { ReadingDocumentContent } from "@/components/reading/reading-document-content";
import { InternalConceptLink } from "@/components/reading/internal-concept-link";
import { conceptTitle } from "@/lib/content/core/registry";
import {
  SourceRefIcon,
  RootIcon,
  AuthorPenIcon,
  CalendarIcon,
  ClockIcon,
  PersonIcon,
  SchoolIcon,
  ConceptIcon,
  ArrowRightIcon,
  KnowledgeHubIcon,
  CloseIcon,
  BookmarkIcon,
  LinkIcon,
} from "@/components/icons";
import { Tooltip } from "@/components/tooltip";
import { ContentCardList } from "@/components/content-card";
import { ReadingToc } from "@/components/reading/reading-toc";
import { ReadingDock } from "@/components/reading/reading-dock";
import { ReadingExperienceSuite } from "@/components/reading/reading-experience-suite";
import { CollapsibleSidebar } from "@/components/reading/collapsible-sidebar";
import { ReadingProgress } from "@/components/reading/reading-progress";
import { ScrollProgressBar } from "@/components/reading/scroll-progress-bar";
import { ViewCounter } from "@/components/reading/view-counter";
import { ReadCompletionTracker } from "@/components/reading/read-completion-tracker";
import { FontSizeControl } from "@/components/reading/font-size-control";
import { themesForEntry } from "@/lib/content/core/seeds/themes";
import { getPublicEntries } from "@/lib/content/publishing/public-source";
import { getBacklinksForConcept } from "@/lib/content/reading/related";

type Section = "articles" | "concepts" | "books";

const SECTION_LABEL: Record<Section, string> = {
  articles: "บทความ",
  concepts: "คลังแนวคิด",
  books: "หนังสือ",
};

const RELATION_LABEL: Record<RelationType, string> = {
  prerequisite: "ควรอ่านก่อน",
  related: "เกี่ยวข้องโดยตรง",
  "contrasts-with": "เปรียบเทียบ / ต่าง",
  "part-of": "เป็นส่วนหนึ่งของ",
  "source-of": "แหล่งที่มา",
  "used-in": "ถูกใช้ใน",
  "influenced-by": "ได้รับอิทธิพลจาก",
};

const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  beginner: "ผู้เริ่มต้น",
  intermediate: "ระดับกลาง",
  advanced: "อ่านลึก",
  "source-note": "บันทึกอ้างอิง",
};

const DIFFICULTY_HINT: Record<Difficulty, string> = {
  beginner: "เหมาะกับผู้เริ่มต้น ไม่ต้องมีพื้นฐานมาก่อน",
  intermediate: "ควรคุ้นเคยกับแนวคิดที่เกี่ยวข้องบ้าง",
  advanced: "อ่านเชิงลึก เหมาะกับผู้ที่คุ้นเคยกับศัพท์เฉพาะแล้ว",
  "source-note": "บันทึกแหล่งอ้างอิง ไม่ใช่บทความอธิบายเต็ม",
};

const SOURCE_TYPE_LABEL: Record<string, string> = {
  "primary-source": "แหล่งต้นทาง",
  "secondary-source": "งานอธิบาย",
  commentary: "อรรถาธิบาย",
  "editorial-interpretation": "การตีความของเว็บ",
  website: "เว็บไซต์",
  "dictionary-lexicon": "พจนานุกรม / ศัพทานุกรม",
  other: "อื่น ๆ",
};

const MAX_RELATED_INLINE = 6;

// ประมาณเวลาอ่านจากความยาวเนื้อหา (ภาษาไทยไม่เว้นวรรค — ใช้จำนวนอักขระ ~400/นาที)
function readTime(entry: ContentEntry): string {
  const chars =
    (entry.visualExplanation ?? "").length +
    (entry.technicalMeaning ?? "").length +
    (entry.bodyMarkdown ?? "").length;
  return `${Math.max(1, Math.round(chars / 400))} นาที`;
}

function MetaCell({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] p-4">
      <dt className="text-[12px] tracking-[0.04em] text-[var(--color-stone)]">{label}</dt>
      <dd className="ds-num mt-1 text-[14px] leading-snug text-[var(--color-ink)]">{value}</dd>
    </div>
  );
}

function SectionH3({
  icon: Icon,
  children,
  className = "",
}: {
  icon: ComponentType<{ className?: string }>;
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2 className={`flex items-center gap-2.5 border-b border-[var(--color-line)] pb-2.5 text-[21px] font-semibold text-[var(--color-ink)] ${className}`}>
      <Icon className="h-5 w-5 shrink-0 text-[var(--color-bronze-dark)]" />
      <span>{children}</span>
    </h2>
  );
}

// Meta Card — บริบทของแนวคิด: นักคิด · สำนักคิด · รากแนวคิด · เผยแพร่ · แก้ไข · ผู้เขียน
function MetaCard({ entry, readingTime }: { entry: ContentEntry; readingTime: string }) {
  const rootText =
    entry.roots?.etymology ?? entry.languageRoot ?? entry.roots?.historicalUsage ?? null;
  const accentIcon = { color: "var(--accent)" };

  return (
    <div className="archron-panel relative mt-8 overflow-hidden p-5 sm:p-6 border-t-2"
      style={{ borderTopColor: "var(--accent)" }}
    >
      <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {entry.mainThinkers && entry.mainThinkers.length > 0 ? (
          <div className="sm:col-span-2">
            <dt className="flex items-center gap-1.5 text-sm font-medium text-text-secondary/80">
              <span style={accentIcon}><PersonIcon className="h-4 w-4" /></span>
              นักคิดหลัก
            </dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {entry.mainThinkers.map((t) => {
                const thinkerSlug = t.toLowerCase().replace(/\s+/g, "-");
                return (
                  <Link
                    key={t}
                    href={`/thinkers/${thinkerSlug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 text-xs text-accent transition-colors hover:bg-accent/20"
                  >
                    {t}
                  </Link>
                );
              })}
            </dd>
          </div>
        ) : null}

        {entry.school || entry.framework ? (
          <div>
            <dt className="flex items-center gap-1.5 text-sm font-medium text-text-secondary/80">
              <span style={accentIcon}><SchoolIcon className="h-4 w-4" /></span>
              สำนักคิด
            </dt>
            <dd className="mt-1 text-sm text-text-heading">{entry.school ?? entry.framework}</dd>
          </div>
        ) : null}

        {rootText ? (
          <div>
            <dt className="flex items-center gap-1.5 text-sm font-medium text-text-secondary/80">
              <span style={accentIcon}><RootIcon className="h-4 w-4" /></span>
              รากแนวคิด
            </dt>
            <dd className="mt-1 text-sm leading-snug text-text-heading">{rootText}</dd>
          </div>
        ) : null}

        <div>
          <dt className="flex items-center gap-1.5 text-sm font-medium text-text-secondary/80">
            <span style={accentIcon}><AuthorPenIcon className="h-4 w-4" /></span>
            ผู้เขียน
          </dt>
          <dd className="mt-1 text-sm text-text-heading">{entry.author ?? "Archron · Admin"}</dd>
        </div>

        {entry.publishedAt ? (
          <div>
            <dt className="flex items-center gap-1.5 text-sm font-medium text-text-secondary/80">
              <span style={accentIcon}><CalendarIcon className="h-4 w-4" /></span>
              เผยแพร่
            </dt>
            <dd className="mt-1 text-sm text-text-heading">{entry.publishedAt}</dd>
          </div>
        ) : null}

        <div>
          <dt className="flex items-center gap-1.5 text-sm font-medium text-text-secondary/80">
            <span style={accentIcon}><ClockIcon className="h-4 w-4" /></span>
            แก้ไขล่าสุด
          </dt>
          <dd className="mt-1 text-sm text-text-heading">
            {entry.updatedAt ? `${entry.updatedAt} · ` : ""}อ่าน ~ {readingTime}
          </dd>
        </div>
      </dl>
    </div>
  );
}

export async function ReadingPage({
  entry,
  section = "concepts",
  atmosphere = "",
}: {
  entry: ContentEntry;
  section?: Section;
  atmosphere?: string;
}) {
  const relatedInline = entry.relatedConcepts.slice(0, MAX_RELATED_INLINE);
  const hasOverflow = entry.relatedConcepts.length > MAX_RELATED_INLINE;

  const subtitleParts = [entry.thaiName, entry.originalTerm, entry.partOfSpeech].filter(Boolean);
  const themes = themesForEntry(entry);

  // ดึงข้อมูล backlinks สำหรับแสดงในหน้านี้โดยตรง
  const allEntries = await getPublicEntries();
  const backlinks = getBacklinksForConcept(entry.slug, allEntries).filter(
    (a) => a.slug !== entry.slug,
  );

  // ลำดับ ก่อนหน้า/ถัดไป ภายในหมวดเดียวกัน (เรียงใหม่→เก่า) — พาผู้อ่านเดินต่อในคลัง ไม่เป็นทางตัน
  const navType = section === "articles" ? "article" : "concept";
  const navPool = allEntries
    .filter((e) => e.contentType === navType)
    .sort(
      (a, b) =>
        (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "") ||
        a.title.localeCompare(b.title),
    );
  const navIdx = navPool.findIndex((e) => e.slug === entry.slug);
  const prevEntry = navIdx > 0 ? navPool[navIdx - 1] : null;
  const nextEntry =
    navIdx >= 0 && navIdx < navPool.length - 1 ? navPool[navIdx + 1] : null;

  const totalSections = [
    entry.visualExplanation,
    entry.technicalMeaning,
    entry.realWorldExamples,
    entry.bodyMarkdown?.trim(),
    entry.roots?.caution,
    entry.roots && (entry.roots.etymology || entry.roots.historicalUsage || entry.roots.meaningShift),
    entry.references.length > 0,
    entry.relatedConcepts.length > 0,
  ].filter(Boolean).length;

  return (
    <div className={`reading-grid mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_min(760px,100%)_1fr] lg:gap-8${atmosphere ? ` ${atmosphere}` : ""}`}>
      {/* แถบความคืบหน้าการอ่าน (เฉพาะ Mobile ≤ lg) */}
      <div className="lg:hidden">
        <ReadingProgress />
        <ScrollProgressBar totalSections={totalSections} />
      </div>

      {/* Sticky TOC (เฉพาะ lg+ · ซ่อนบนจอเล็ก · ขึ้นเมื่อมีหัวข้อ >= 3) */}
      <aside className="hidden lg:block">
        <CollapsibleSidebar side="left">
          <ReadingToc />
        </CollapsibleSidebar>
      </aside>

      <main id="reading-article" className="relative z-10 w-full tpl-reading pb-24 pt-10 lg:mx-0">
          {/* Breadcrumb + Font Size */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="เส้นทางนำทาง" className="flex w-full flex-wrap items-center gap-x-1 gap-y-0.5 text-[12px] text-[var(--color-stone)] sm:w-auto">
            <Link href="/" className="rounded-[var(--radius-sm)] px-1.5 py-1 transition-colors hover:text-[var(--color-ink)]">หน้าแรก</Link>
            <span className="flex items-center gap-1">
              <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[var(--color-stone)]" />
              <Link href="/library" className="rounded-[var(--radius-sm)] px-1.5 py-1 transition-colors hover:text-[var(--color-ink)]">คลังความรู้</Link>
            </span>
            <span className="flex items-center gap-1">
              <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[var(--color-stone)]" />
              <Link href={`/${section}`} className="rounded-[var(--radius-sm)] px-1.5 py-1 transition-colors hover:text-[var(--color-ink)]">
                {SECTION_LABEL[section]}
              </Link>
            </span>
            <span className="flex min-w-0 items-center gap-1">
              <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[var(--color-stone)]" />
              <span className="truncate rounded-[var(--radius-sm)] px-1.5 py-1 text-[var(--color-ink)] max-w-[16rem] sm:max-w-[24rem]">{entry.mainTerm ?? entry.title}</span>
            </span>
          </nav>
          <FontSizeControl />
        </div>

        {/* Header Zone — Gestalt Proximity & Common Region */}
        <header className="mt-6 border-b border-[var(--color-line)] pb-6">
          <h1 className="font-serif text-[32px] font-semibold leading-[1.3] tracking-[-0.025em] text-[var(--color-ink)] break-words sm:text-[40px]">
            {entry.mainTerm ?? entry.title}
          </h1>

          {entry.shortDescription ? (
            <p className="mt-3 font-serif text-[17px] leading-[1.8] text-[var(--color-graphite)]">{entry.shortDescription}</p>
          ) : null}

          {subtitleParts.length > 0 || entry.ipa || entry.framework ? (
            <p className="mt-3 text-[13px] leading-[1.6] text-[var(--color-stone)]">
              {[
                entry.thaiName ? `ชื่อไทย/แปลไทย: ${entry.thaiName}` : null,
                entry.partOfSpeech ? `ชนิดคำ: ${entry.partOfSpeech}` : null,
                entry.framework ? `กรอบทฤษฎี: ${entry.framework}` : null,
                entry.originalTerm ? `ชื่อเรียกอื่น: ${entry.originalTerm}` : null
              ].filter(Boolean).join(" — ")}
              {entry.ipa ? <span className="text-[var(--color-stone)]"> ({entry.ipa})</span> : null}
            </p>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--color-bronze-dark)]">
              <BookmarkIcon className="h-3.5 w-3.5 shrink-0" />
              <span>บันทึกไปยังประวัติการอ่านแล้ว</span>
            </div>

            {themes.length > 0 ? (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[12px] text-[var(--color-stone)]">แก่นเรื่อง:</span>
                {themes.map((t) => (
                  <Link
                    key={t.key}
                    href={`/themes/${t.key}`}
                    title={t.description}
                    className="inline-flex items-center rounded-[var(--radius-sm)] border border-[var(--color-line)] bg-[var(--color-white)] px-2 py-0.5 text-[12px] text-[var(--color-graphite)] transition-colors hover:border-[var(--color-bronze)] hover:text-[var(--color-ink)]"
                  >
                    {t.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </header>

        {/* Meta Card — บริบทของแนวคิด (นักคิด · สำนัก · ราก · เผยแพร่ · แก้ไข · ผู้เขียน) */}
        <MetaCard entry={entry} readingTime={readTime(entry)} />

        <ReadingDocumentContent entry={entry} />

        {/* ความเข้าใจผิดที่พบบ่อย (Caution) */}
        {entry.roots?.caution ? (
          <section className="mt-12 rounded-[var(--radius-md)] border border-[var(--color-warning)]/40 bg-[var(--color-white)] p-5">
            <h3 className="text-[17px] font-semibold text-[var(--color-warning)]">
              ข้อควรระวัง / ความเข้าใจผิดที่พบบ่อย
            </h3>
            <p className="mt-2 font-serif text-[16px] leading-[1.8] text-[var(--color-ink)]">
              {entry.roots.caution}
            </p>
          </section>
        ) : null}

        {entry.roots && (entry.roots.etymology || entry.roots.historicalUsage || entry.roots.meaningShift) ? (
          <section className="mt-12">
            <SectionH3 icon={RootIcon}>ที่มาของคำและบริบท</SectionH3>
            <ul className="mt-4 space-y-3 font-serif text-[16px] leading-[1.8] text-[var(--color-ink)]">
              {entry.roots.etymology ? (
                <li className="flex gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-bronze)]" aria-hidden="true" />
                  <span><span className="text-[var(--color-stone)]">รากศัพท์: </span>{entry.roots.etymology}</span>
                </li>
              ) : null}
              {entry.roots.historicalUsage ? (
                <li className="flex gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-bronze)]" aria-hidden="true" />
                  <span><span className="text-[var(--color-stone)]">การใช้ในอดีต: </span>{entry.roots.historicalUsage}</span>
                </li>
              ) : null}
              {entry.roots.meaningShift ? (
                <li className="flex gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-bronze)]" aria-hidden="true" />
                  <span><span className="text-[var(--color-stone)]">การเปลี่ยนความหมาย: </span>{entry.roots.meaningShift}</span>
                </li>
              ) : null}
            </ul>
          </section>
        ) : null}

        {/* นำมาจากตำราไหน — เอกสารอ้างอิง */}
        {entry.references.length > 0 ? (
          <section className="mt-12">
            <SectionH3 icon={SourceRefIcon}>นำมาจากตำราไหน</SectionH3>
            <ol className="mt-5 space-y-3">
              {entry.references.map((s: SourceItem, i) => (
                <li
                  key={i}
                  id={`ref-${i + 1}`}
                  className="reference-item text-[14px] leading-[1.7] text-[var(--color-graphite)]"
                >
                  <span className="ds-num mr-2 font-medium text-[var(--color-bronze-dark)]">{i + 1}.</span>
                  <span className="ds-num mr-1.5 text-[12px] text-[var(--color-stone)]">
                    [{SOURCE_TYPE_LABEL[s.sourceType] ?? s.sourceType}]
                  </span>
                  <span className="text-[var(--color-ink)]">{[s.author, s.title].filter(Boolean).join(", ")}</span>
                  {s.year ? <span className="ds-num text-[var(--color-stone)]"> ({s.year})</span> : null}
                  {s.relatedClaim ? (
                    <span className="mt-1 block text-[var(--color-stone)]">รองรับ: {s.relatedClaim}</span>
                  ) : null}
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {/* Ecosystem & Relations Zone — แนวคิดที่เกี่ยวข้อง (เอา LocalGraph ออกแล้ว) */}
        {entry.relatedConcepts.length > 0 ? (
          <section className="mt-12">
            <SectionH3 icon={ConceptIcon}>แนวคิดที่เกี่ยวข้อง</SectionH3>
            <div className="mt-5">
              <ContentCardList
                items={relatedInline.map((rc) => ({
                  slug: rc.conceptSlug,
                  relationType: rc.relationType,
                  reason: rc.reason,
                }))}
              />
            </div>
          </section>
        ) : null}

        {/* CTA — สนับสนุนโครงการ */}
        <aside className="scroll-reveal mt-16 overflow-hidden rounded-md border border-border/30 bg-bg-card/50 p-7 md:p-9">
          <div>
            <span className="text-xs tracking-[0.05em] text-accent">
              สนับสนุน ARCHRON
            </span>
            <h2 className="mt-3 font-serif text-2xl text-text-heading">
              สนับสนุนคลังความรู้ที่คุณกำลังอ่าน
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-text-body">
              ARCHRON เป็นโครงการคลังความรู้อิสระที่ยังเติบโตต่อเนื่อง — ทุกการสนับสนุนช่วยให้เราเขียนและเชื่อมโยงความรู้ได้มากขึ้น
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                href="/support"
                className="inline-flex items-center gap-2 rounded-sm bg-gradient-to-br from-accent to-accent px-6 py-3 text-sm font-semibold text-text-inverse transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
              >
                สนับสนุนโครงการ
                <ArrowRightIcon className="h-[18px] w-[18px]" />
              </Link>
              <Link href="/guide" className="text-sm text-accent hover:underline focus-visible:ring-1 focus-visible:ring-accent/60 focus-visible:outline-none">
                ใช้บริการ Jungian Type Analysis →
              </Link>
            </div>
          </div>
        </aside>

        {/* สถิติผู้เยี่ยมชมต่อบทความ */}
        <div className="mt-12 flex justify-end">
          <ViewCounter slug={entry.slug} title={entry.title} section={section} />
        </div>

        {/* บทความที่ใช้แนวคิดนี้ (Backlinks) — แสดงเฉพาะแนวคิด (concepts) */}
        {section === "concepts" && (
          <section className="mt-12 border-t border-[var(--color-line)] pt-8">
            <h3 className="text-[20px] font-semibold text-[var(--color-ink)]">บทความที่ใช้แนวคิดนี้</h3>
            {backlinks.length === 0 ? (
              <p className="mt-3 text-[14px] text-[var(--color-stone)]">ยังไม่มีบทความอื่นอ้างถึงแนวคิดนี้</p>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {backlinks.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/articles/${a.slug}`}
                      className="font-serif text-[16px] text-[var(--color-ink)] transition-colors hover:text-[var(--color-bronze-dark)]"
                    >
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* ⑬ แถบนำทาง ก่อนหน้า / กลับหน้าหลัก / ถัดไป (สลับตามหมวด บทความ/แนวคิด) */}
        <nav
          aria-label="นำทางระหว่างเนื้อหา"
          className="mt-14 grid grid-cols-1 items-center gap-4 border-t border-[var(--color-line)] pt-8 text-[14px] sm:grid-cols-3 sm:gap-3"
        >
          <div className="justify-self-start">
            {prevEntry ? (
              <Link href={`/${section}/${prevEntry.slug}`} className="group inline-flex flex-col gap-0.5">
                <span className="flex items-center gap-1 text-[13px] font-medium text-[var(--color-stone)]">
                  <ArrowRightIcon className="h-3.5 w-3.5 rotate-180" /> ก่อนหน้า
                </span>
                <span className="font-serif text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-bronze-dark)]">
                  {("mainTerm" in prevEntry ? prevEntry.mainTerm : undefined) ?? prevEntry.title}
                </span>
              </Link>
            ) : null}
          </div>
          <div className="justify-self-center text-center">
            <Link href={`/${section}`} className="text-[var(--color-stone)] transition-colors hover:text-[var(--color-ink)]">
              กลับหน้าหลัก
            </Link>
          </div>
          <div className="justify-self-end text-right">
            {nextEntry ? (
              <Link href={`/${section}/${nextEntry.slug}`} className="group inline-flex flex-col gap-0.5">
                <span className="flex items-center justify-end gap-1 text-[13px] font-medium text-[var(--color-stone)]">
                  ถัดไป <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
                <span className="font-serif text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-bronze-dark)]">
                  {("mainTerm" in nextEntry ? nextEntry.mainTerm : undefined) ?? nextEntry.title}
                </span>
              </Link>
            ) : null}
          </div>
        </nav>

        {/* ตัวติดตาม "อ่านจบ" อัตโนมัติ */}
        <ReadCompletionTracker slug={entry.slug} contentType={entry.contentType} />
      </main>

      <div className="hidden lg:block xl:hidden" aria-hidden="true" />

      {/* ข้อมูลเสริมคอลัมน์ขวา (Gestalt Common Region, 1px line) */}
      <aside className="hidden xl:block">
        <CollapsibleSidebar side="right">
          <div className="space-y-6">
          {entry.relatedConcepts.length > 0 ? (
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
              <h4 className="flex items-center gap-2 text-[15px] font-semibold text-[var(--color-ink)]">
                <KnowledgeHubIcon className="h-4 w-4 text-[var(--color-bronze-dark)]" />
                <span>แนวคิดเชื่อมโยง</span>
              </h4>
              <p className="ds-num mt-1 text-[12px] text-[var(--color-stone)]">เชื่อมโยงกับ {entry.relatedConcepts.length} แนวคิดในคลัง</p>
              <div className="mt-4 space-y-2">
                {entry.relatedConcepts.slice(0, 5).map((rc) => (
                  <Link
                    key={rc.conceptSlug}
                    href={`/concepts/${rc.conceptSlug}`}
                    className="block rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-paper)] p-2.5 text-[12px] text-[var(--color-ink)] transition-colors hover:border-[var(--color-bronze)]"
                  >
                    <div className="font-serif font-medium">{conceptTitle(rc.conceptSlug)}</div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-[var(--color-bronze-dark)]">
                      <span>{RELATION_LABEL[rc.relationType]}</span>
                      <ArrowRightIcon className="h-3 w-3" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          {backlinks.length > 0 ? (
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
              <h4 className="ds-num flex items-center gap-2 text-[15px] font-semibold text-[var(--color-ink)]">
                <LinkIcon className="h-4 w-4 text-[var(--color-bronze-dark)]" />
                <span>อ้างถึงในบทความ ({backlinks.length})</span>
              </h4>
              <ul className="mt-3 space-y-2 text-[13px]">
                {backlinks.slice(0, 5).map((a) => (
                  <li key={a.slug}>
                    <Link href={`/articles/${a.slug}`} className="block truncate text-[var(--color-graphite)] transition-colors hover:text-[var(--color-ink)]">
                      • {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          </div>
        </CollapsibleSidebar>
      </aside>

      {/* แถบเครื่องมือหน้าอ่าน (desktop) */}
      <ReadingDock slug={entry.slug} />
      <ReadingExperienceSuite
        slug={entry.slug}
        title={entry.mainTerm ?? entry.title}
        contentType={entry.contentType}
        href={`/${section}/${entry.slug}`}
      />
    </div>
  );
}

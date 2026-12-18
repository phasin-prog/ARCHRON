// หน้าอ่าน Unified (articles/concepts) - ใช้ ReadingToc + ReadingDock (ดูไฟล์ในโฟลเดอร์เดียวกัน)
import type { ComponentType, ReactNode } from "react";
import Link from "next/link";
import type { ContentEntry, RelationType, SourceItem, Difficulty } from "@/types/content";
import { ReadingDocumentContent } from "@/components/reading/reading-document-content";
import { InternalConceptLink } from "@/components/reading/internal-concept-link";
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
  CloseIcon,
  BookmarkIcon,
  TermIcon,
} from "@/components/icons";
import { Tooltip } from "@/components/tooltip";
import { ContentCardList } from "@/components/content-card";
import { ReadingDock } from "@/components/reading/reading-dock";
import { ReadingMobileBar } from "@/components/reading/reading-mobile-bar";
import { SocraticGate } from "@/components/reading/socratic-gate";
import { CommentSectionGate } from "@/components/reading/comment-section-gate";
import { ReadingExperienceSuite } from "@/components/reading/reading-experience-suite";
import { ReadingProgress } from "@/components/reading/reading-progress";
import { ViewCounter } from "@/components/reading/view-counter";
import { ReadCompletionTracker } from "@/components/reading/read-completion-tracker";
import { FontSizeControl } from "@/components/reading/font-size-control";
import { OpticalFocusEngine } from "@/components/reading/optical-focus-engine";
import { themesForEntry } from "@/lib/content/core/seeds/themes";
import { getPublicEntries } from "@/lib/content/publishing/public-source";
import { getBacklinksForConcept } from "@/lib/content/reading/related";
import { getPublicLexiconTermsByIds } from "@/lib/content/lexicon/public-lexicon";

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

// ประมาณเวลาอ่านจากความยาวเนื้อหา (ภาษาไทยไม่เว้นวรรค - ใช้จำนวนอักขระ ~400/นาที)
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
      <dt className="text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-stone)]">{label}</dt>
      <dd className="ds-num mt-1 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-ink)]">{value}</dd>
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
    <h2 className={`flex items-center gap-2.5 border-b border-[var(--color-line)] pb-2.5 text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)] ${className}`}>
      <Icon className="ds-icon shrink-0 text-[color:var(--color-bronze-dark)]" />
      <span>{children}</span>
    </h2>
  );
}

// Meta Card - บริบทของแนวคิด: นักคิด · สำนักคิด · รากแนวคิด · เผยแพร่ · แก้ไข · ผู้เขียน
function MetaCard({ entry, readingTime }: { entry: ContentEntry; readingTime: string }) {
  const rootText =
    entry.roots?.etymology ?? entry.languageRoot ?? entry.roots?.historicalUsage ?? null;
  const accentIcon = { color: "var(--color-bronze-dark)" };

  return (
    <div className="archron-panel relative mt-8 overflow-hidden p-5 sm:p-6 border-t-2"
      style={{ borderTopColor: "var(--color-bronze)" }}
    >
      <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {entry.mainThinkers && entry.mainThinkers.length > 0 ? (
          <div className="sm:col-span-2">
            <dt className="flex items-center gap-1.5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80">
              <span style={accentIcon}><PersonIcon className="ds-icon ds-icon-sm" /></span>
              นักคิดหลัก
            </dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {entry.mainThinkers.map((t) => {
                const thinkerSlug = t.toLowerCase().replace(/\s+/g, "-");
                return (
                  <Link
                    key={t}
                    href={`/thinkers/${thinkerSlug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--color-bronze-dark)]/25 bg-[var(--color-bronze-dark)]/10 px-2.5 py-0.5 text-[length:var(--type-caption)] text-[color:var(--color-bronze-dark)] transition-colors hover:bg-[var(--color-bronze-dark)]/20"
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
            <dt className="flex items-center gap-1.5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80">
              <span style={accentIcon}><SchoolIcon className="ds-icon ds-icon-sm" /></span>
              สำนักคิด
            </dt>
            <dd className="mt-1 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)]">{entry.school ?? entry.framework}</dd>
          </div>
        ) : null}

        {rootText ? (
          <div>
            <dt className="flex items-center gap-1.5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80">
              <span style={accentIcon}><RootIcon className="ds-icon ds-icon-sm" /></span>
              รากแนวคิด
            </dt>
            <dd className="mt-1 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-ink)]">{rootText}</dd>
          </div>
        ) : null}

        <div>
          <dt className="flex items-center gap-1.5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80">
            <span style={accentIcon}><AuthorPenIcon className="ds-icon ds-icon-sm" /></span>
            ผู้เขียน
          </dt>
          <dd className="mt-1 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)]">{entry.author ?? "Archron · Admin"}</dd>
        </div>

        {entry.publishedAt ? (
          <div>
            <dt className="flex items-center gap-1.5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80">
              <span style={accentIcon}><CalendarIcon className="ds-icon ds-icon-sm" /></span>
              เผยแพร่
            </dt>
            <dd className="mt-1 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)]">{entry.publishedAt}</dd>
          </div>
        ) : null}

        <div>
          <dt className="flex items-center gap-1.5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)]/80">
            <span style={accentIcon}><ClockIcon className="ds-icon ds-icon-sm" /></span>
            แก้ไขล่าสุด
          </dt>
          <dd className="mt-1 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)]">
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
  const linkedLexiconTerms = getPublicLexiconTermsByIds(entry.publicLexiconIds);

  // ดึงข้อมูล backlinks สำหรับแสดงในหน้านี้โดยตรง
  const allEntries = await getPublicEntries();
  const backlinks = getBacklinksForConcept(entry.slug, allEntries).filter(
    (a) => a.slug !== entry.slug,
  );

  // ลำดับ ก่อนหน้า/ถัดไป ภายในหมวดเดียวกัน (เรียงใหม่→เก่า) - พาผู้อ่านเดินต่อในคลัง ไม่เป็นทางตัน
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

  return (
    <div className="mx-auto max-w-[760px] px-5 sm:px-8">
      {/* แถบความคืบหน้าการอ่าน */}
      <ReadingProgress />

      <main id="reading-article" className="relative z-10 w-full pb-24 pt-10">
          {/* Breadcrumb + Font Size */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="เส้นทางนำทาง" className="flex w-full flex-wrap items-center gap-x-1 gap-y-0.5 text-[length:var(--type-caption)] text-[color:var(--color-stone)] sm:w-auto">
            <Link href="/" className="rounded-[var(--radius-sm)] px-1.5 py-1 transition-colors hover:text-[color:var(--color-ink)]">หน้าแรก</Link>
            <span className="flex items-center gap-1">
              <ArrowRightIcon className="ds-icon ds-icon-xs shrink-0 text-[color:var(--color-stone)]" />
              <Link href="/library" className="rounded-[var(--radius-sm)] px-1.5 py-1 transition-colors hover:text-[color:var(--color-ink)]">คลังความรู้</Link>
            </span>
            <span className="flex items-center gap-1">
              <ArrowRightIcon className="ds-icon ds-icon-xs shrink-0 text-[color:var(--color-stone)]" />
              <Link href={`/${section}`} className="rounded-[var(--radius-sm)] px-1.5 py-1 transition-colors hover:text-[color:var(--color-ink)]">
                {SECTION_LABEL[section]}
              </Link>
            </span>
            <span className="flex min-w-0 items-center gap-1">
              <ArrowRightIcon className="ds-icon ds-icon-xs shrink-0 text-[color:var(--color-stone)]" />
              <span className="truncate rounded-[var(--radius-sm)] px-1.5 py-1 text-[color:var(--color-ink)] max-w-[16rem] sm:max-w-[24rem]">{entry.mainTerm ?? entry.title}</span>
            </span>
          </nav>
          <FontSizeControl />
        </div>

        {/* Header Zone - Gestalt Proximity & Common Region */}
        <header className="mt-6 border-b border-[var(--color-line)] pb-6">
          <h1 className="ds-balance font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)] break-words sm:text-[length:var(--type-h1)]">
            {entry.mainTerm ?? entry.title}
          </h1>

          {entry.shortDescription ? (
            <p className="mt-3 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-graphite)]">{entry.shortDescription}</p>
          ) : null}

          {subtitleParts.length > 0 || entry.ipa || entry.framework ? (
            <p className="mt-3 text-[length:var(--type-caption)] leading-ds-body-sm text-[color:var(--color-stone)]">
              {[
                entry.thaiName ? `ชื่อไทย/แปลไทย: ${entry.thaiName}` : null,
                entry.partOfSpeech ? `ชนิดคำ: ${entry.partOfSpeech}` : null,
                entry.framework ? `กรอบทฤษฎี: ${entry.framework}` : null,
                entry.originalTerm ? `ชื่อเรียกอื่น: ${entry.originalTerm}` : null
              ].filter(Boolean).join(" - ")}
              {entry.ipa ? <span className="text-[color:var(--color-stone)]"> ({entry.ipa})</span> : null}
            </p>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)]">
              <BookmarkIcon className="ds-icon ds-icon-xs shrink-0" />
              <span>บันทึกไปยังประวัติการอ่านแล้ว</span>
            </div>

            {themes.length > 0 ? (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[length:var(--type-caption)] text-[color:var(--color-stone)]">แก่นเรื่อง:</span>
                {themes.map((t) => (
                  <Link
                    key={t.key}
                    href={`/themes/${t.key}`}
                    title={t.description}
                    className="inline-flex items-center rounded-[var(--radius-sm)] border border-[var(--color-line)] bg-[var(--color-white)] px-2 py-0.5 text-[length:var(--type-caption)] text-[color:var(--color-graphite)] transition-colors hover:border-[var(--color-bronze)] hover:text-[color:var(--color-ink)]"
                  >
                    {t.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </header>

        {/* Meta Card - บริบทของแนวคิด (นักคิด · สำนัก · ราก · เผยแพร่ · แก้ไข · ผู้เขียน) */}
        <MetaCard entry={entry} readingTime={readTime(entry)} />

        <ReadingDocumentContent entry={entry} />

        {/* Socratic Gate (Vol.04 ขั้น Think) - หยุดคิด/เขียนคำอธิบายเองก่อนอ่านต่อ */}
        <SocraticGate
          slug={entry.slug}
          title={entry.mainTerm ?? entry.title}
          term={entry.mainTerm ?? entry.title}
        />

        {/* ความเข้าใจผิดที่พบบ่อย (Caution) */}
        {entry.roots?.caution ? (
          <section className="mt-12 rounded-[var(--radius-md)] border border-[var(--color-warning)]/40 bg-[var(--color-white)] p-5">
            <h3 className="text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-warning)]">
              ข้อควรระวัง / ความเข้าใจผิดที่พบบ่อย
            </h3>
            <p className="mt-2 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-ink)]">
              {entry.roots.caution}
            </p>
          </section>
        ) : null}

        {entry.roots && (entry.roots.etymology || entry.roots.historicalUsage || entry.roots.meaningShift) ? (
          <section className="mt-12">
            <SectionH3 icon={RootIcon}>ที่มาของคำและบริบท</SectionH3>
            <ul className="mt-4 space-y-3 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-ink)]">
              {entry.roots.etymology ? (
                <li className="flex gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-bronze)]" aria-hidden="true" />
                  <span><span className="text-[color:var(--color-stone)]">รากศัพท์: </span>{entry.roots.etymology}</span>
                </li>
              ) : null}
              {entry.roots.historicalUsage ? (
                <li className="flex gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-bronze)]" aria-hidden="true" />
                  <span><span className="text-[color:var(--color-stone)]">การใช้ในอดีต: </span>{entry.roots.historicalUsage}</span>
                </li>
              ) : null}
              {entry.roots.meaningShift ? (
                <li className="flex gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-bronze)]" aria-hidden="true" />
                  <span><span className="text-[color:var(--color-stone)]">การเปลี่ยนความหมาย: </span>{entry.roots.meaningShift}</span>
                </li>
              ) : null}
            </ul>
          </section>
        ) : null}

        {/* ศัพท์บัญญัติที่เกี่ยวข้อง - ลิงก์ไปยังพจนานุกรมศัพท์บัญญัติ 50 คำ */}
        {linkedLexiconTerms.length > 0 ? (
          <section className="mt-12">
            <SectionH3 icon={TermIcon}>ศัพท์บัญญัติที่เกี่ยวข้อง</SectionH3>
            <ul className="mt-5 space-y-3">
              {linkedLexiconTerms.map((term) => (
                <li
                  key={term.id}
                  className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <Link
                      href={`/lexicon#term-${term.id}`}
                      className="font-serif text-[length:var(--type-body)] font-semibold text-[color:var(--color-ink)] transition-colors hover:text-[color:var(--color-bronze-dark)]"
                    >
                      {term.lemma}
                    </Link>
                    {Object.keys(term.sourceTerms).length > 0 ? (
                      <span className="font-mono text-[length:var(--type-caption)] text-[color:var(--color-stone)]">
                        {Object.entries(term.sourceTerms)
                          .map(([lang, value]) => `${lang.toUpperCase()}: ${value}`)
                          .join(" · ")}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1.5 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
                    {term.definition}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* นำมาจากตำราไหน - เอกสารอ้างอิง */}
        {entry.references.length > 0 ? (
          <section id="reading-references" className="mt-12 scroll-mt-24">
            <SectionH3 icon={SourceRefIcon}>นำมาจากตำราไหน</SectionH3>
            <ol className="mt-5 space-y-3">
              {entry.references.map((s: SourceItem, i) => (
                <li
                  key={i}
                  id={`ref-${i + 1}`}
                  className="reference-item text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]"
                >
                  <span className="ds-num mr-2 font-medium text-[color:var(--color-bronze-dark)]">{i + 1}.</span>
                  <span className="ds-num mr-1.5 text-[length:var(--type-caption)] text-[color:var(--color-stone)]">
                    [{SOURCE_TYPE_LABEL[s.sourceType] ?? s.sourceType}]
                  </span>
                  <span className="text-[color:var(--color-ink)]">{[s.author, s.title].filter(Boolean).join(", ")}</span>
                  {s.year ? <span className="ds-num text-[color:var(--color-stone)]"> ({s.year})</span> : null}
                  {s.relatedClaim ? (
                    <span className="mt-1 block text-[color:var(--color-stone)]">รองรับ: {s.relatedClaim}</span>
                  ) : null}
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {/* Ecosystem & Relations Zone - แนวคิดที่เกี่ยวข้อง (เอา LocalGraph ออกแล้ว) */}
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

        {/* ความคิดเห็น (PRD §07) - ซ่อนตัวเองเมื่อยังไม่ตั้งค่า Clerk */}
        <CommentSectionGate section={section} slug={entry.slug} />

        {/* CTA - สนับสนุนโครงการ (การ์ดเล็ก เชิญเบา ๆ ไม่กดดัน) */}
        <aside className="scroll-reveal mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] px-4 py-3">
          <p className="min-w-0 flex-1 text-[length:var(--type-caption)] leading-ds-body-sm text-[color:var(--color-graphite)]">
            <span className="font-semibold text-[color:var(--color-ink)]">สนับสนุน ARCHRON</span>
            {" - "}คลังความรู้อิสระที่ยังเติบโตต่อเนื่อง หากสะดวก ร่วมสนับสนุนได้
          </p>
          <Link
            href="/support"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-line)] px-3 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
          >
            สนับสนุน
            <ArrowRightIcon className="ds-icon ds-icon-xs" />
          </Link>
        </aside>

        {/* สถิติผู้เยี่ยมชมต่อบทความ */}
        <div className="mt-12 flex justify-end">
          <ViewCounter slug={entry.slug} title={entry.title} section={section} />
        </div>

        {/* บทความที่ใช้แนวคิดนี้ (Backlinks) - แสดงเฉพาะแนวคิด (concepts) */}
        {section === "concepts" && (
          <section className="mt-12 border-t border-[var(--color-line)] pt-8">
            <h3 className="text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">บทความที่ใช้แนวคิดนี้</h3>
            {backlinks.length === 0 ? (
              <p className="mt-3 text-[length:var(--type-body-sm)] text-[color:var(--color-stone)]">ยังไม่มีบทความอื่นอ้างถึงแนวคิดนี้</p>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {backlinks.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/articles/${a.slug}`}
                      className="font-serif text-[length:var(--type-body)] text-[color:var(--color-ink)] transition-colors hover:text-[color:var(--color-bronze-dark)]"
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
          className="mt-14 grid grid-cols-1 items-center gap-4 border-t border-[var(--color-line)] pt-8 text-[length:var(--type-body-sm)] sm:grid-cols-3 sm:gap-3"
        >
          <div className="justify-self-start">
            {prevEntry ? (
              <Link href={`/${section}/${prevEntry.slug}`} className="group inline-flex flex-col gap-0.5">
                <span className="flex items-center gap-1 text-[length:var(--type-caption)] font-medium text-[color:var(--color-stone)]">
                  <ArrowRightIcon className="ds-icon ds-icon-xs rotate-180" /> ก่อนหน้า
                </span>
                <span className="font-serif text-[color:var(--color-ink)] transition-colors group-hover:text-[color:var(--color-bronze-dark)]">
                  {("mainTerm" in prevEntry ? prevEntry.mainTerm : undefined) ?? prevEntry.title}
                </span>
              </Link>
            ) : null}
          </div>
          <div className="justify-self-center text-center">
            <Link href={`/${section}`} className="text-[color:var(--color-stone)] transition-colors hover:text-[color:var(--color-ink)]">
              กลับหน้าหลัก
            </Link>
          </div>
          <div className="justify-self-end text-right">
            {nextEntry ? (
              <Link href={`/${section}/${nextEntry.slug}`} className="group inline-flex flex-col gap-0.5">
                <span className="flex items-center justify-end gap-1 text-[length:var(--type-caption)] font-medium text-[color:var(--color-stone)]">
                  ถัดไป <ArrowRightIcon className="ds-icon ds-icon-xs" />
                </span>
                <span className="font-serif text-[color:var(--color-ink)] transition-colors group-hover:text-[color:var(--color-bronze-dark)]">
                  {("mainTerm" in nextEntry ? nextEntry.mainTerm : undefined) ?? nextEntry.title}
                </span>
              </Link>
            ) : null}
          </div>
        </nav>

        {/* ตัวติดตาม "อ่านจบ" อัตโนมัติ */}
        <ReadCompletionTracker slug={entry.slug} contentType={entry.contentType} />
      </main>

      {/* แถบเครื่องมือหน้าอ่าน */}
      <ReadingDock slug={entry.slug} />
      <ReadingMobileBar slug={entry.slug} />
      <ReadingExperienceSuite
        slug={entry.slug}
        title={entry.mainTerm ?? entry.title}
        contentType={entry.contentType}
        href={`/${section}/${entry.slug}`}
      />
      <OpticalFocusEngine containerSelector="#reading-article" />
    </div>
  );
}

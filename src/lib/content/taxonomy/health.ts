// ARCHRON Content Health Audit
// ตรวจสุขภาพเนื้อหาเชิง deterministic ก่อนเข้า build - กันข้อมูลผิดรูปแบบหลุดสู่ public
// ใช้ได้ทั้งใน unit test และ scripts/audit-content.ts

import {
  CANONICAL_RELATION_TYPES,
  DISCIPLINE_ORDER,
  frameworkFamilyById,
  hasExplicitFrameworkRule,
  normalizeTags,
  sortDisciplines,
} from "./canonical.ts";

export type HealthSeverity = "error" | "warning";

export interface HealthIssue {
  readonly code: string;
  readonly severity: HealthSeverity;
  readonly slug?: string;
  readonly message: string;
}

export interface ContentHealthReport {
  readonly ok: boolean;
  readonly checked: number;
  readonly errors: number;
  readonly warnings: number;
  readonly byCode: Readonly<Record<string, number>>;
  readonly issues: readonly HealthIssue[];
}

export interface AuditableRelated {
  conceptSlug?: string;
  relationType?: string;
  reason?: string;
}

export interface AuditableEntry {
  id?: string;
  slug?: string;
  title?: string;
  status?: string;
  contentType?: string;
  epistemicStatus?: string;
  difficulty?: string;
  discipline?: string[];
  primaryDiscipline?: string;
  framework?: string;
  frameworkFamily?: string;
  tags?: string[];
  relatedConcepts?: AuditableRelated[];
  references?: unknown[];
  bodyMarkdown?: string;
  shortDescription?: string;
  summary?: string;
  publicLexiconIds?: string[];
}

export interface HealthAuditOptions {
  /** slug ทั้งหมดในระบบ ใช้ตรวจ relatedConcepts ว่าชี้ไปยังเนื้อหาที่มีจริง */
  readonly knownSlugs?: ReadonlySet<string>;
  /** id ทั้งหมดของพจนานุกรมศัพท์บัญญัติ 50 คำ */
  readonly publicLexiconIds?: ReadonlySet<string>;
  /** บังคับว่าทุกรายการต้องมีสถานะ published (ใช้กับคลังที่คอมไพล์แล้ว) */
  readonly requirePublished?: boolean;
}

const VALID_STATUSES = new Set([
  "draft",
  "needs-source-check",
  "ready-to-publish",
  "published",
  "archived",
]);
const VALID_DIFFICULTIES = new Set(["beginner", "intermediate", "advanced", "source-note"]);
const VALID_EPISTEMIC = new Set([
  "established_knowledge",
  "research_interpretation",
  "theoretical_proposition",
  "archron_synthesis",
]);
const DISCIPLINE_SET = new Set<string>(DISCIPLINE_ORDER);
const RELATION_SET = new Set<string>(CANONICAL_RELATION_TYPES);
const EDITORIAL_TYPES = new Set(["article", "concept"]);

export function auditContentHealth(
  entries: readonly AuditableEntry[],
  options: HealthAuditOptions = {},
): ContentHealthReport {
  const issues: HealthIssue[] = [];
  const push = (code: string, severity: HealthSeverity, message: string, slug?: string) => {
    issues.push({ code, severity, slug, message });
  };

  const seenSlugs = new Set<string>();
  const seenIds = new Set<string>();

  for (const entry of entries) {
    const slug = entry.slug?.trim() || "(missing-slug)";
    const isEditorial = Boolean(entry.contentType && EDITORIAL_TYPES.has(entry.contentType));

    if (!entry.slug || !entry.title || !entry.id) {
      push("CH-IDENTITY", "error", "ต้องมี id, slug และ title ครบ", slug);
    }
    if (entry.slug) {
      if (seenSlugs.has(entry.slug)) {
        push("CH-DUPLICATE", "error", `slug ซ้ำ: ${entry.slug}`, slug);
      }
      seenSlugs.add(entry.slug);
    }
    if (entry.id) {
      if (seenIds.has(entry.id)) {
        push("CH-DUPLICATE", "error", `id ซ้ำ: ${entry.id}`, slug);
      }
      seenIds.add(entry.id);
    }

    if (!entry.contentType) {
      push("CH-CONTENT-TYPE", "error", "ไม่ระบุ contentType", slug);
    }
    if (!entry.status || !VALID_STATUSES.has(entry.status)) {
      push("CH-STATUS", "error", `สถานะไม่ถูกต้อง: ${String(entry.status)}`, slug);
    } else if (options.requirePublished && entry.status !== "published") {
      push("CH-UNPUBLISHED", "warning", `ยังไม่เผยแพร่ (status=${entry.status})`, slug);
    }

    if (isEditorial && !entry.bodyMarkdown?.trim()) {
      push("CH-BODY-MISSING", "error", "เนื้อหาหลัก (bodyMarkdown) ว่างเปล่า", slug);
    }

    // Tags
    if (entry.tags !== undefined) {
      const normalized = normalizeTags(entry.tags);
      const same =
        normalized.length === entry.tags.length &&
        normalized.every((tag, i) => tag === entry.tags?.[i]);
      if (!same) {
        push("CH-TAGS-NOT-NORMALIZED", "error", "แท็กมีช่องว่างส่วนเกินหรือซ้ำกัน", slug);
      }
      if (isEditorial && normalized.length < 2) {
        push("CH-TAGS-TOO-FEW", "warning", "บทความ/แนวคิดควรมีอย่างน้อย 2 แท็ก", slug);
      }
    } else if (isEditorial) {
      push("CH-TAGS-TOO-FEW", "warning", "ไม่มีแท็ก", slug);
    }

    // Disciplines
    if (isEditorial && (!entry.discipline || entry.discipline.length === 0)) {
      push("CH-DISCIPLINE-MISSING", "error", "ไม่ระบุศาสตร์ (discipline)", slug);
    } else if (entry.discipline) {
      const unknown = entry.discipline.filter((d) => !DISCIPLINE_SET.has(d));
      if (unknown.length > 0) {
        push("CH-DISCIPLINE-UNKNOWN", "error", `ศาสตร์ไม่อยู่ในรายการมาตรฐาน: ${unknown.join(", ")}`, slug);
      }
      const sorted = sortDisciplines(entry.discipline);
      const sameOrder =
        sorted.length === entry.discipline.length &&
        sorted.every((d, i) => d === entry.discipline?.[i]);
      if (!sameOrder) {
        push("CH-DISCIPLINE-ORDER", "error", "discipline ต้องเรียงตามลำดับมาตรฐานและไม่ซ้ำ", slug);
      }
    }

    if (isEditorial) {
      if (!entry.primaryDiscipline) {
        push("CH-PRIMARY-DISCIPLINE", "error", "ไม่ระบุศาสตร์หลัก (primaryDiscipline)", slug);
      } else if (!(entry.discipline ?? []).includes(entry.primaryDiscipline)) {
        push("CH-PRIMARY-DISCIPLINE", "error", "primaryDiscipline ไม่อยู่ในรายการ discipline", slug);
      }
    }

    // Difficulty / epistemic status
    if (!entry.difficulty) {
      push("CH-DIFFICULTY-MISSING", "warning", "ไม่ระบุระดับความลึก (difficulty)", slug);
    } else if (!VALID_DIFFICULTIES.has(entry.difficulty)) {
      push("CH-DIFFICULTY-INVALID", "error", `difficulty ไม่ถูกต้อง: ${entry.difficulty}`, slug);
    }

    if (!entry.epistemicStatus) {
      push("CH-EPISTEMIC-MISSING", "warning", "ไม่ระบุสถานะความรู้ (epistemicStatus)", slug);
    } else if (!VALID_EPISTEMIC.has(entry.epistemicStatus)) {
      push("CH-EPISTEMIC-INVALID", "error", `epistemicStatus ไม่ถูกต้อง: ${entry.epistemicStatus}`, slug);
    }

    // Framework family
    if (entry.contentType === "concept" && !entry.framework) {
      push("CH-FRAMEWORK-MISSING", "error", "แนวคิดต้องระบุ framework", slug);
    }
    if (entry.framework) {
      if (!hasExplicitFrameworkRule(entry.framework)) {
        push("CH-FRAMEWORK-UNMAPPED", "warning", `framework ยังไม่มีกฎจัดตระกูล: ${entry.framework}`, slug);
      }
      if (!entry.frameworkFamily || !frameworkFamilyById(entry.frameworkFamily)) {
        push("CH-FRAMEWORK-FAMILY", "error", "frameworkFamily หายไปหรือไม่รู้จัก", slug);
      }
    }

    // References
    if (isEditorial && (!entry.references || entry.references.length === 0)) {
      push("CH-REFERENCES-EMPTY", "warning", "ไม่มีรายการอ้างอิง (references)", slug);
    }

    // Related concepts
    for (const relation of entry.relatedConcepts ?? []) {
      if (!relation || typeof relation !== "object") {
        push("CH-RELATION-TYPE", "error", "relatedConcepts มีรายการที่ไม่ใช่วัตถุ", slug);
        continue;
      }
      if (!relation.relationType || !RELATION_SET.has(relation.relationType)) {
        push(
          "CH-RELATION-TYPE",
          "error",
          `relationType ไม่มาตรฐาน: ${String(relation.relationType)}`,
          slug,
        );
      }
      if (!relation.reason?.trim()) {
        push("CH-RELATION-REASON", "warning", "ความสัมพันธ์ไม่มีเหตุผลประกอบ (reason)", slug);
      }
      if (options.knownSlugs) {
        const target = relation.conceptSlug?.trim();
        if (!target || !options.knownSlugs.has(target)) {
          push("CH-RELATION-DANGLING", "error", `relatedConcepts ชี้ไปยัง slug ที่ไม่มีจริง: ${String(relation.conceptSlug)}`, slug);
        }
      }
    }

    // Public lexicon links
    if (options.publicLexiconIds && entry.publicLexiconIds) {
      for (const id of entry.publicLexiconIds) {
        if (!options.publicLexiconIds.has(id)) {
          push("CH-LEXICON-UNKNOWN", "error", `publicLexiconIds ชี้ไปยังคำที่ไม่มีในพจนานุกรม: ${id}`, slug);
        }
      }
    }
  }

  const byCode: Record<string, number> = {};
  for (const issue of issues) byCode[issue.code] = (byCode[issue.code] ?? 0) + 1;
  const errors = issues.filter((issue) => issue.severity === "error").length;
  const warnings = issues.filter((issue) => issue.severity === "warning").length;

  return {
    ok: errors === 0,
    checked: entries.length,
    errors,
    warnings,
    byCode,
    issues,
  };
}

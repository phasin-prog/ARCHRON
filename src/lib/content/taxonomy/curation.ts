// กฎการคัดเลือกเนื้อหา (Curation Rules) — Bible Vol.01 (ธรรมาภิบาล) + Vol.09 gates
// ตรวจเนื้อหาก่อนเผยแพร่แบบ deterministic ล้วน ๆ ไม่ใช้ AI ไม่ส่งข้อมูลออกนอกเครื่อง
// รหัสกฎ: GOV-EP01 สถานะความรู้ · GOV-SRC02 แหล่งอ้างอิง · GOV-DOM03 บริบทศาสตร์
// GOV-LINK04 ลิงก์ภายในไม่เสีย · GOV-DIFF05 ระดับความยาก · GOV-TAG06 ป้ายกำกับ
// GOV-DARK07 ต่อต้าน Dark Pattern (Vol.01 §4)

import type { ContentEntry } from "@/types/content";

export type CurationSeverity = "error" | "warning";

export interface CurationViolation {
  readonly slug: string;
  readonly code: string;
  readonly severity: CurationSeverity;
  readonly message: string;
}

const DARK_PATTERN_PHRASES = [
  "นับถอยหลัง",
  "เหลือเวลา",
  "ด่วน!",
  "อย่าพลาด",
  "ซื้อตอนนี้",
  "จำกัดจำนวน",
  "ขายดีที่สุด",
  "หมดเขต",
] as const;

const WIKILINK_RE = /\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g;

export function validateEntryCuration(
  entry: ContentEntry,
  knownSlugs?: ReadonlySet<string>,
): CurationViolation[] {
  const out: CurationViolation[] = [];
  const push = (code: string, severity: CurationSeverity, message: string) =>
    out.push({ slug: entry.slug, code, severity, message });

  // GOV-EP01 — สถานะความรู้ต้องตัดสินโดย curator ก่อนเผยแพร่
  if (!entry.epistemicStatus && entry.status === "published") {
    push("GOV-EP01", "warning", "ยังไม่มี epistemicStatus — รอ curator ตัดสินระดับความรู้");
  }

  // GOV-SRC02 — เนื้อหาเผยแพร่ต้องมีแหล่งอ้างอิงปฐมภูมิอย่างน้อยหนึ่งรายการ
  if (entry.status === "published" && (entry.references?.length ?? 0) === 0) {
    push("GOV-SRC02", "warning", "ไม่มีรายการอ้างอิง (references) — ควรเติมแหล่งปฐมภูมิ");
  }

  // GOV-DOM03 — ต้องระบุบริบทศาสตร์อย่างน้อยหนึ่งทาง (framework/discipline/topics)
  const hasDomain =
    Boolean(entry.framework) ||
    Boolean(entry.discipline?.length) ||
    Boolean(entry.topics?.length) ||
    Boolean(entry.school);
  if (!hasDomain) {
    push("GOV-DOM03", "warning", "ไม่ระบุบริบทศาสตร์ (framework/discipline/topics/school)");
  }

  // GOV-LINK04 — ลิงก์ภายในต้องชี้ไปยังเนื้อหาที่มีจริง
  if (knownSlugs) {
    const haystack = [entry.bodyMarkdown ?? "", entry.shortDescription ?? ""].join("\n");
    for (const m of haystack.matchAll(WIKILINK_RE)) {
      const target = m[1].trim();
      if (!knownSlugs.has(target)) {
        push("GOV-LINK04", "error", `ลิงก์เสีย [[${target}]] ไม่มีในคลัง`);
      }
    }
  }

  // GOV-DIFF05 — ระบุระดับความลึกสำหรับผู้อ่าน
  if (!entry.difficulty) {
    push("GOV-DIFF05", "warning", "ไม่ระบุ difficulty (ระดับความลึก)");
  }

  // GOV-TAG06 — บทความควรมีป้ายกำกับอย่างน้อย 2 (ช่วยค้นหา/เชื่อมโยง)
  if (entry.contentType === "article" && (entry.tags?.length ?? 0) < 2) {
    push("GOV-TAG06", "warning", "บทความมี tags น้อยกว่า 2 รายการ");
  }

  // GOV-DARK07 — ห้ามข้อความเร่งเร้า/ข่มขู่ (Vol.01 Anti-Dark-Pattern Charter)
  const body = `${entry.bodyMarkdown ?? ""}\n${entry.shortDescription ?? ""}`.toLowerCase();
  for (const phrase of DARK_PATTERN_PHRASES) {
    if (body.includes(phrase.toLowerCase())) {
      push("GOV-DARK07", "error", `พบภาษาเร่งเร้า dark pattern: "${phrase}"`);
      break;
    }
  }

  return out;
}

export interface CurationSummary {
  readonly violations: readonly CurationViolation[];
  readonly errors: number;
  readonly warnings: number;
  readonly byCode: Readonly<Record<string, number>>;
}

export function validateEntriesCuration(
  entries: readonly ContentEntry[],
  knownSlugs?: ReadonlySet<string>,
): CurationSummary {
  const violations = entries.flatMap((e) => validateEntryCuration(e, knownSlugs));
  const byCode: Record<string, number> = {};
  for (const v of violations) byCode[v.code] = (byCode[v.code] ?? 0) + 1;
  return {
    violations,
    errors: violations.filter((v) => v.severity === "error").length,
    warnings: violations.filter((v) => v.severity === "warning").length,
    byCode,
  };
}

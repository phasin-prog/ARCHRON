// ARCHRON Taxonomy Registry — แหล่งกลางของการจัดหมวดหมู่เนื้อหา (Bible Vol.02/03)
// รวม: ประเภทเนื้อหา 17 ชนิด · 10 Strata ธรรมชาติมนุษย์ · สถานะความรู้ 4 ระดับ (Vol.01)
// ไฟล์นี้คือ "ระบบจัดหมวดหมู่" ที่เนื้อหาใหม่ทุกชิ้นต้องผ่าน — เพิ่มหมวดต้องแก้ที่นี่ที่เดียว

import type { ContentType } from "@/types/content";
import type { DisciplineKey } from "@/components/discipline-meta";

// ── 10 Strata (Vol.02 §1) ──
export interface Stratum {
  readonly index: number;
  readonly nameTh: string;
  readonly nameEn: string;
  readonly coreQuestion: string;
  readonly sciences: readonly string[];
}

export const STRATA: readonly Stratum[] = [
  { index: 0, nameTh: "อภิทฤษฎี ระบบ และปรัชญา", nameEn: "Metatheory, Systems & Philosophy", coreQuestion: "เรารู้ได้อย่างไรว่าสิ่งที่เราคิดเกี่ยวกับจิตใจมนุษย์เป็นจริง?", sciences: ["Philosophy of Mind/Science", "General Systems Theory", "Cybernetics", "Logic", "Psychometrics"] },
  { index: 1, nameTh: "อัตตา ตัวตน และรูปแบบบุคลิกภาพ", nameEn: "Ego, Identity & Typology", coreQuestion: "โครงสร้างอัตตาและรูปแบบความแตกต่างระหว่างบุคคลก่อตัวอย่างไร?", sciences: ["Analytical Psychology", "Personality Science", "Identity Development", "Self-Concept"] },
  { index: 2, nameTh: "ภาษา การป้องกัน และสัญวิทยา", nameEn: "Language, Defense & Semiotics", coreQuestion: "ภาษาเป็นทั้งเครื่องมือคิดและหน้ากากป้องกันตัวของจิตใจอย่างไร?", sciences: ["Psycholinguistics", "Discourse Analysis", "Rhetoric", "Defense Mechanisms"] },
  { index: 3, nameTh: "จิตพยากรณ์และแรงขับพลวัต", nameEn: "Predictive Mind & Dynamic Drives", coreQuestion: "สมองคาดการณ์โลกและสร้างแรงขับซ้ำ ๆ เพื่อลด Prediction Error อย่างไร?", sciences: ["Predictive Processing", "Motivation Science", "Habit Formation"] },
  { index: 4, nameTh: "อาร์เคอไทป์ ความหมาย และการก้าวข้ามตนเอง", nameEn: "Archetypes, Meaning & Transcendence", coreQuestion: "มนุษย์สร้างความหมายและเผชิญหน้ากับความตาย/ความว่างเปล่าอย่างไร?", sciences: ["Existential/Humanistic Psychology", "Depth Archetypes", "Aesthetics", "Peak Experiences"] },
  { index: 5, nameTh: "ร่างกาย อารมณ์ และชีววิทยาประสาท", nameEn: "Somatic, Affective & Neurobiology", coreQuestion: "อารมณ์และปฏิกิริยาร่างกายขับเคลื่อนการตัดสินใจอย่างไร?", sciences: ["Neuropsychology", "Affective Neuroscience", "Interoception", "Stress", "Emotion Regulation"] },
  { index: 6, nameTh: "สัมพันธภาพ พัฒนาการ และคลินิก", nameEn: "Relational, Developmental & Clinical", coreQuestion: "บาดแผลและสายสัมพันธ์วัยเยาว์หล่อหลอมรูปแบบความสัมพันธ์ในวัยผู้ใหญ่อย่างไร?", sciences: ["Attachment Theory", "Lifespan Development", "Epigenetics", "Psychotherapy"] },
  { index: 7, nameTh: "การรู้คิดทางสังคมและเศรษฐศาสตร์พฤติกรรม", nameEn: "Social Cognition & Behavioral Economics", coreQuestion: "เหตุใดคนฉลาดจึงตัดสินใจผิดพลาดซ้ำ ๆ ในตลาด สังคม และกลุ่ม?", sciences: ["Judgment & Decision-Making", "Behavioral Game Theory", "Moral Psychology", "Social Influence"] },
  { index: 8, nameTh: "โครงสร้างมหภาค อำนาจ และสถาบัน", nameEn: "Macro Structure, Power & Institutions", coreQuestion: "โครงสร้างอำนาจและสถาบันหล่อหลอม 'ความปกติ' ของจิตใจอย่างไร?", sciences: ["Sociology of Knowledge", "Institutional Dynamics", "Collective Memory"] },
  { index: 9, nameTh: "วัฒนธรรม ประวัติศาสตร์ และนิเวศเทคโนโลยี", nameEn: "Culture, History & Techno-Ecology", coreQuestion: "วัฒนธรรม ภาษา ศาสนา และเทคโนโลยีเปลี่ยนวิธีรับรู้โลกของมนุษย์อย่างไร?", sciences: ["Cultural Psychology", "Anthropology", "Comparative Religion", "Historical Psychology"] },
] as const;

export function stratumByIndex(index: number): Stratum | undefined {
  return STRATA.find((s) => s.index === index);
}

// ── สาขาวิชา 12 → Stratum หลัก/รอง (Vol.02) ──
export const DISCIPLINE_STRATUM: Record<DisciplineKey, { readonly primary: number; readonly also?: readonly number[] }> = {
  psychology: { primary: 1, also: [5, 2] },
  philosophy: { primary: 0, also: [8] },
  anthropology: { primary: 9, also: [8, 6] },
  history: { primary: 8, also: [9] },
  language: { primary: 2, also: [9] },
  mythology: { primary: 4, also: [9] },
  religion: { primary: 4, also: [9, 8] },
  science: { primary: 5, also: [0] },
  symbol: { primary: 4, also: [2] },
  art: { primary: 4 },
  "ai-future": { primary: 9, also: [3, 0] },
  civilization: { primary: 9, also: [8] },
};

export function stratumOfDiscipline(key: DisciplineKey): Stratum | undefined {
  const mapping = DISCIPLINE_STRATUM[key];
  return mapping ? stratumByIndex(mapping.primary) : undefined;
}

// ── ประเภทเนื้อหา 17 ชนิด (types/content.ts ContentType) — กลุ่ม + ไอคอนประจำชนิด ──
export type ContentGroup = "knowledge" | "learning" | "reference" | "media";

export interface ContentTypeMeta {
  readonly labelTh: string;
  readonly group: ContentGroup;
  /** ชื่อ export ไอคอนใน src/components/icons.tsx */
  readonly iconName: string;
}

export const CONTENT_TYPE_REGISTRY: Record<ContentType, ContentTypeMeta> = {
  article: { labelTh: "บทความ", group: "knowledge", iconName: "SourceIcon" },
  concept: { labelTh: "แนวคิด", group: "knowledge", iconName: "ConceptIcon" },
  "reading-set": { labelTh: "ชุดการอ่าน", group: "learning", iconName: "ReadingSetIcon" },
  "source-note": { labelTh: "บันทึกแหล่งอ้างอิง", group: "reference", iconName: "QuoteIcon" },
  person: { labelTh: "นักคิด", group: "knowledge", iconName: "PersonIcon" },
  book: { labelTh: "หนังสือ", group: "reference", iconName: "BookIcon" },
  symbol: { labelTh: "สัญลักษณ์", group: "knowledge", iconName: "SymbolIcon" },
  term: { labelTh: "ศัพท์บัญญัติ", group: "reference", iconName: "TermIcon" },
  chapter: { labelTh: "บท/ตอน", group: "knowledge", iconName: "CollectionIcon" },
  lesson: { labelTh: "บทเรียน", group: "learning", iconName: "ScholarIcon" },
  course: { labelTh: "หลักสูตร", group: "learning", iconName: "SchoolIcon" },
  "research-note": { labelTh: "บันทึกวิจัย", group: "reference", iconName: "SourceRefIcon" },
  theory: { labelTh: "ทฤษฎี", group: "knowledge", iconName: "PropositionOrbitIcon" },
  reference: { labelTh: "รายการอ้างอิง", group: "reference", iconName: "SourcesIcon" },
  media: { labelTh: "สื่อ", group: "media", iconName: "VolumeIcon" },
  exercise: { labelTh: "แบบฝึกหัด", group: "learning", iconName: "MicroLabIcon" },
  assessment: { labelTh: "แบบประเมิน", group: "learning", iconName: "CalibrationCurveIcon" },
};

export const CONTENT_GROUPS: Record<ContentGroup, string> = {
  knowledge: "องค์ความรู้",
  learning: "การเรียนรู้",
  reference: "แหล่งอ้างอิง",
  media: "สื่อ",
};

export function contentTypeMetaOf(type: ContentType) {
  return CONTENT_TYPE_REGISTRY[type];
}

// ── สถานะความรู้ 4 ระดับ (Vol.01 §3) ──
export type EpistemicStatus =
  | "established_knowledge"
  | "research_interpretation"
  | "theoretical_proposition"
  | "archron_synthesis";

export const EPISTEMIC_STATUSES: Record<
  EpistemicStatus,
  { readonly labelTh: string; readonly description: string }
> = {
  established_knowledge: {
    labelTh: "ความรู้ที่ยืนยันแล้ว",
    description: "หลักฐานเชิงประจักษ์ซ้ำได้หรือฉันทามติวิชาการรองรับ",
  },
  research_interpretation: {
    labelTh: "การตีความจากงานวิจัย",
    description: "การตีความเชิงวิเคราะห์จากงานวิจัย อาจมีข้อจำกัดของกลุ่มตัวอย่าง/บริบท",
  },
  theoretical_proposition: {
    labelTh: "ข้อเสนอทางทฤษฎี",
    description: "ทฤษฎีหรือแบบจำลองที่ยังเปิดกว้างต่อการพิสูจน์หรือคัดค้าน",
  },
  archron_synthesis: {
    labelTh: "การสังเคราะห์ของ ARCHRON",
    description: "องค์ความรู้ที่ ARCHRON สังเคราะห์เชื่อมโยงข้ามศาสตร์ขึ้นเอง",
  },
};

export function epistemicLabel(status: EpistemicStatus | undefined | null): string {
  return status ? EPISTEMIC_STATUSES[status].labelTh : "รอการตัดสินสถานะ";
}

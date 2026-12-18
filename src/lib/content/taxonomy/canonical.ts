// ARCHRON Canonical Taxonomy Normalization
// ระบบจัดระเบียบอนุกรมวิธานเนื้อหา: ศาสตร์หลัก · ตระกูลกรอบทฤษฎี · แท็ก · ระดับความลึก
// ทำงานแบบ deterministic ล้วน (ไม่ใช้ AI / ไม่ตัดสินเนื้อหาวิชาการแทนผู้เขียน)

import type { ContentType, Difficulty, PrdDisciplineSlug, RelationType } from "@/types/content";

// ── 1) ลำดับศาสตร์มาตรฐาน (single source of truth) ──
// ตรงกับลำดับใน PRD_DISCIPLINES (9 ศาสตร์)
export const DISCIPLINE_ORDER: readonly PrdDisciplineSlug[] = [
  "psychology",
  "philosophy",
  "psychiatry",
  "anthropology",
  "sociology",
  "behavioral-science",
  "neuroscience",
  "logic",
  "theology",
] as const;

const DISCIPLINE_RANK = new Map<string, number>(
  DISCIPLINE_ORDER.map((slug, index) => [slug, index]),
);

/** จัดเรียงศาสตร์ตามลำดับมาตรฐาน + กันค่าซ้ำ (deterministic) */
export function sortDisciplines(disciplines?: readonly string[]): PrdDisciplineSlug[] {
  const unique = new Set<PrdDisciplineSlug>();
  for (const raw of disciplines ?? []) {
    const key = String(raw).trim().toLowerCase() as PrdDisciplineSlug;
    if (DISCIPLINE_RANK.has(key)) unique.add(key);
  }
  return Array.from(unique).sort(
    (a, b) => (DISCIPLINE_RANK.get(a) ?? 999) - (DISCIPLINE_RANK.get(b) ?? 999),
  );
}

/** ศาสตร์หลัก = ลำดับแรกหลังจัดเรียง (หรือศาสตร์ประจำซีรีส์สำหรับบทความ) */
export function primaryDisciplineOf(
  disciplines?: readonly string[],
  seriesPrimaryDiscipline?: PrdDisciplineSlug,
): PrdDisciplineSlug | undefined {
  const ordered = sortDisciplines(disciplines);
  if (seriesPrimaryDiscipline) {
    return seriesPrimaryDiscipline;
  }
  return ordered[0];
}

// ── 2) ตระกูลกรอบทฤษฎี (Framework Families) ──
export interface FrameworkFamily {
  readonly id: string;
  readonly labelTh: string;
  readonly labelEn: string;
}

export const FRAMEWORK_FAMILIES = [
  { id: "philosophy-of-mind", labelTh: "ปรัชญาจิตและจิตสำนึก", labelEn: "Philosophy of Mind & Consciousness" },
  { id: "epistemology-metaphysics", labelTh: "ญาณวิทยาและอภิปรัชญา", labelEn: "Epistemology & Metaphysics" },
  { id: "logic-argumentation", labelTh: "ตรรกศาสตร์และการให้เหตุผล", labelEn: "Logic & Argumentation" },
  { id: "rhetoric-language", labelTh: "วาทศิลป์ ภาษา และสัญวิทยา", labelEn: "Rhetoric, Language & Semiotics" },
  { id: "psychoanalysis-depth", labelTh: "จิตวิเคราะห์และจิตวิทยาเชิงลึก", labelEn: "Psychoanalysis & Depth Psychology" },
  { id: "personality-typology", labelTh: "บุคลิกภาพและนพลักษณ์", labelEn: "Personality & Enneagram" },
  { id: "cognitive-neuroscience", labelTh: "วิทยาการรู้คิดและประสาทวิทยาศาสตร์", labelEn: "Cognitive Science & Neuroscience" },
  { id: "behavioral-economics", labelTh: "เศรษฐศาสตร์พฤติกรรมและการตัดสินใจ", labelEn: "Behavioral Economics & Decision-Making" },
  { id: "social-persuasion", labelTh: "จิตวิทยาสังคมและการโน้มน้าวใจ", labelEn: "Social Psychology & Persuasion" },
  { id: "sociology-anthropology", labelTh: "สังคมวิทยาและมานุษยวิทยา", labelEn: "Sociology & Anthropology" },
  { id: "religion-theology", labelTh: "ศาสนาและเทววิทยา", labelEn: "Religion & Theology" },
  { id: "ethics-existential", labelTh: "จริยศาสตร์ อัตถิภาวนิยม และปรัชญาปฏิบัติ", labelEn: "Ethics, Existentialism & Practical Philosophy" },
  { id: "general-psychology", labelTh: "จิตวิทยาทั่วไปและพัฒนาการ", labelEn: "General & Developmental Psychology" },
] as const satisfies readonly FrameworkFamily[];

export type FrameworkFamilyId = (typeof FRAMEWORK_FAMILIES)[number]["id"];

const FAMILY_BY_ID = new Map<string, FrameworkFamily>(
  FRAMEWORK_FAMILIES.map((f) => [f.id, f]),
);

export function frameworkFamilyById(id: string | undefined | null): FrameworkFamily | undefined {
  return id ? FAMILY_BY_ID.get(id) : undefined;
}

// กฎจัดตระกูล: เรียงจากเฉพาะเจาะจง → กว้าง (ตรวจกับข้อความ framework ตัวพิมพ์เล็ก)
const FAMILY_RULES: ReadonlyArray<readonly [FrameworkFamilyId, RegExp]> = [
  ["personality-typology", /enneagram|trait psychology|five-factor|psychometric|personality/],
  ["psychoanalysis-depth", /psychoanaly|analytical psychology|object relations|psychodynamic|ego psychology|interpersonal psychoanalysis|matte blanco|neo-freudian|horneyan/],
  ["religion-theology", /theolog|religio|mystic|sufi|vedanta|buddh|apophatic|christian|islamic psychology|contemplative/],
  ["logic-argumentation", /\blogic\b|\blogical\b|toulmin|argumentation|critical thinking|fallac|dialectic|set theory|metamathematic|foundations of mathematics|\bproof\b|syllogis|paradox|fuzzy|peircean|formal semantics|semantic/],
  ["rhetoric-language", /rhetoric|linguistic|pragmatic|speech act|semiotic|discourse|stylistic|translation|literary|philosophy of language|ordinary language|narrative|reader-response|syntax|semantics/],
  ["philosophy-of-mind", /philosophy of mind|consciousness|qualia|neurophilosophy|panpsychism|physicalism|philosophy of mind & functionalism|mental causation|4e cognition|integrated information|global neuronal|philosophy of perception|perception & color|neuroscience of volition|cognitive science & philosophy|tripartite model of mind|rationality studies/],
  ["behavioral-economics", /behavioral economics|behavioral decision|decision theory|game theory|prospect theory|bounded rationality|ecological rationality|institutional economics|institutional analysis|institutionalism|scarcity|information economics|libertarian paternalism|behavioral design|dual-process/],
  ["social-persuasion", /social psychology|persuasion|social influence|social cognition|social identity|reactance|fear appeal|inoculation|thought reform|bystander|cognitive consistency|self-determination|motivational interviewing|counseling|behavior change|interpersonal manipulation|social epistemology|principles of influence|attitude change|mass communication|public relations/],
  ["sociology-anthropology", /sociolog|anthropolog|ritual|symbolic|institution|political economy|peace|conflict|stratification|cultural logic|post-structural|genealogy|power|weberian|functionalism|deviance|media sociology|reflexive|political sociology|phenomenological sociology|critical sociology|new institutionalism|mimetic/],
  ["epistemology-metaphysics", /epistemolog|metaphysic|philosophy of science|history of science|empiricism|rationalism|foundationalism|cartesian|ontology|plato|aristotel|ancient greek|causal inference|critical rationalism|critical philosophy|german idealism|idealism|process metaphysic|pragmatism|complex systems theory|systems theory|archron editorial/],
  ["ethics-existential", /ethics|moral|virtue|existential|phenomenolog|stoic|nietzsche|dao|political philosophy|justice|socratic|philosophy of dialogue|absurd|philosophy of action|socratic irony|honor, face/],
  ["cognitive-neuroscience", /cognitive|memory|attention|working memory|expertise|metacognition|gestalt|information processing|instructional design|learning|habit formation|operant conditioning|heuristic|reasoning|judgment|neuroscience|neuroendocrin|neurobiology|somatic marker|homeostatic|affective|behavioral genetics|quantitative genetics|genetics|evolutionary|predictive processing|computational|development & systems|expertise studies|educational psychology|forensic/],
  ["general-psychology", /psycholog|psychosocial|development|attachment|trauma|emotion|motivation|stress|flourishing|humanistic|positive psychology|psychiatry|characterology|psychopathology|clinical|self/],
];

/** จับคู่ framework ดิบ → ตระกูลมาตรฐาน (fallback = general-psychology เมื่อไม่ตรงกฎใด) */
export function frameworkFamilyOf(framework?: string | null): FrameworkFamilyId | undefined {
  if (!framework || !framework.trim()) return undefined;
  const normalized = framework.toLowerCase();
  for (const [id, pattern] of FAMILY_RULES) {
    if (pattern.test(normalized)) return id;
  }
  return "general-psychology";
}

/** ตรวจว่าข้อความ framework ตรงกฎจริงหรือไม่ (ใช้ในเทสต์กัน fallback เงียบ) */
export function hasExplicitFrameworkRule(framework: string): boolean {
  const normalized = framework.toLowerCase();
  return FAMILY_RULES.some(([, pattern]) => pattern.test(normalized));
}

// ── 3) Normalize แท็ก ──
/** ตัดช่องว่างส่วนเกิน · ลบค่าว่าง · กันซ้ำแบบไม่สนตัวพิมพ์ (เก็บรูปแบบที่ปรากฏครั้งแรก) */
export function normalizeTags(tags?: readonly string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of tags ?? []) {
    const value = String(raw ?? "").replace(/\s+/g, " ").trim();
    if (!value) continue;
    const key = value.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(value);
  }
  return out;
}

// ── 4) Normalize ระดับความลึก ──
export const DIFFICULTY_ALIASES: Readonly<Record<string, Difficulty>> = {
  foundational: "beginner",
  basic: "beginner",
  medium: "intermediate",
  deep: "advanced",
};

export function normalizeDifficulty(raw?: string | null): Difficulty | undefined {
  if (!raw) return undefined;
  const value = String(raw).trim().toLowerCase();
  if (value === "beginner" || value === "intermediate" || value === "advanced" || value === "source-note") {
    return value;
  }
  return DIFFICULTY_ALIASES[value];
}

// ── 5) Normalize สถานะการเผยแพร่ ──
const VALID_STATUSES = new Set(["draft", "needs-source-check", "ready-to-publish", "published", "archived"]);

/**
 * สถานะฉบับคอมไพล์: "ready-to-publish" → "published"
 * ถ้า frontmatter ใส่ค่าของ epistemicStatus ผิดช่อง (เช่น "research_interpretation")
 * จะถือว่าเป็นข้อมูลที่พร้อมเผยแพร่ ไม่ปล่อยให้หลุดออกจากคลังเงียบ ๆ
 */
export function normalizeStatus(raw?: string | null): string {
  const value = String(raw ?? "published").trim();
  if (value === "ready-to-publish") return "published";
  if (VALID_STATUSES.has(value)) return value;
  return "published";
}

// ── 6) Normalize ประเภทความสัมพันธ์ (RelationType 7 แบบมาตรฐาน) ──
export const CANONICAL_RELATION_TYPES: readonly RelationType[] = [
  "prerequisite",
  "related",
  "contrasts-with",
  "part-of",
  "source-of",
  "used-in",
  "influenced-by",
] as const;

const CANONICAL_RELATION_SET = new Set<string>(CANONICAL_RELATION_TYPES);

// ค่าที่พบในคลังเนื้อหานำเข้า → ความสัมพันธ์มาตรฐาน (ค่าที่ไม่รู้จักจะถูกลดเป็น "related")
const RELATION_ALIAS: Readonly<Record<string, RelationType>> = {
  contrasts: "contrasts-with",
  counters: "contrasts-with",
  challenges: "contrasts-with",
  "challenged-by": "contrasts-with",
  distinguishes: "contrasts-with",
  "differentiates-from": "contrasts-with",
  "critique-of": "contrasts-with",
  "component-of": "part-of",
  "is-subtype-of": "part-of",
  "is-core-mechanism-of": "part-of",
  "is-mechanism-of": "part-of",
  "mechanism-of": "part-of",
  "core-of": "part-of",
  "tool-of": "part-of",
  "provides-raw-data-for": "source-of",
  "foundation-for": "source-of",
  "derived-from": "influenced-by",
  "adapts-from": "influenced-by",
  "builds-on": "influenced-by",
  "feeds-into": "influenced-by",
  applies: "used-in",
  "applied-in": "used-in",
  "examined-in": "used-in",
  "detailed-in": "used-in",
  "analyzed-in": "used-in",
  "explored-in": "used-in",
  "compared-in": "used-in",
  "proposed-in": "used-in",
  "defended-in": "used-in",
  "is-subject-of": "used-in",
  "categorized-by": "used-in",
  "related-to": "related",
  "relates-to": "related",
  "connects-to": "related",
  "aligns-with": "related",
  parallels: "related",
  complementary: "related",
  complements: "related",
  supports: "related",
  "works-with": "related",
  "interacts-with": "related",
  integrates: "related",
  includes: "related",
  contains: "related",
  uses: "related",
  explains: "related",
  drives: "related",
  reinforces: "related",
  structures: "related",
  performs: "related",
  "maps-out": "related",
  "bridges-to": "related",
  "results-from": "related",
  "constrained-by": "related",
  "mitigated-by": "related",
  "operates-through": "related",
  "passes-through": "related",
  classifies: "related",
  constructs: "related",
  "manifests-as": "related",
  diagnoses: "related",
  precedes: "related",
  exemplifies: "related",
  "exemplifies-limit-in": "related",
  "attempts-to-describe": "related",
  "uses-mechanism": "related",
  "uses-technique": "related",
  reduces: "related",
  "leads-to": "related",
  extends: "related",
  "evolves-into": "related",
  "branches-into": "related",
  "culminates-in": "related",
  "responds-to": "related",
  revisits: "related",
  "defends-existence-of": "related",
};

/** จับคู่ relationType ดิบให้เหลือ 7 แบบมาตรฐาน (deterministic) */
export function normalizeRelationType(raw?: string | null): RelationType {
  const value = String(raw ?? "").trim().toLowerCase();
  if (CANONICAL_RELATION_SET.has(value)) return value as RelationType;
  return RELATION_ALIAS[value] ?? "related";
}

// ── 7) โมเดลที่รองรับการจัดหมวด ──
export const TAXONOMY_ELIGIBLE_TYPES: readonly ContentType[] = ["article", "concept"];

export interface CanonicalClassification {
  readonly discipline: PrdDisciplineSlug[];
  readonly primaryDiscipline?: PrdDisciplineSlug;
  readonly frameworkFamily?: FrameworkFamilyId;
  readonly tags: string[];
  readonly difficulty?: Difficulty;
  readonly status: string;
}

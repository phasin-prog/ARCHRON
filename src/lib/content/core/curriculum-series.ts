import type { PrdDisciplineSlug } from "@/types/content";

export interface CurriculumSeriesMeta {
  id: string;
  order: number;
  code: string;
  thaiTitle: string;
  shortLabel: string;
  enTitle: string;
  primaryDiscipline: PrdDisciplineSlug;
}

export const CURRICULUM_SERIES: CurriculumSeriesMeta[] = [
  {
    id: "series_01_psychology",
    order: 1,
    code: "01",
    thaiTitle: "จิตวิทยาและระบบรับรู้",
    shortLabel: "จิตวิทยา",
    enTitle: "Psychology",
    primaryDiscipline: "psychology",
  },
  {
    id: "series_02_behavioral_science",
    order: 2,
    code: "02",
    thaiTitle: "พฤติกรรมศาสตร์และการตัดสินใจ",
    shortLabel: "พฤติกรรมศาสตร์",
    enTitle: "Behavioral Science",
    primaryDiscipline: "behavioral-science",
  },
  {
    id: "series_03_philosophy",
    order: 3,
    code: "03",
    thaiTitle: "ปรัชญาและญาณวิทยา",
    shortLabel: "ปรัชญา",
    enTitle: "Philosophy",
    primaryDiscipline: "philosophy",
  },
  {
    id: "series_04_psychoanalysis",
    order: 4,
    code: "04",
    thaiTitle: "จิตวิเคราะห์และจิตไร้สำนึก",
    shortLabel: "จิตวิเคราะห์",
    enTitle: "Psychoanalysis",
    primaryDiscipline: "psychology",
  },
  {
    id: "series_05_theology",
    order: 5,
    code: "05",
    thaiTitle: "เทววิทยาและศาสนาศึกษา",
    shortLabel: "เทววิทยา",
    enTitle: "Theology",
    primaryDiscipline: "theology",
  },
  {
    id: "series_06_social_sciences",
    order: 6,
    code: "06",
    thaiTitle: "สังคมศาสตร์และมานุษยวิทยา",
    shortLabel: "สังคมศาสตร์",
    enTitle: "Social Sciences",
    primaryDiscipline: "sociology",
  },
  {
    id: "series_07_logic",
    order: 7,
    code: "07",
    thaiTitle: "ตรรกศาสตร์และการให้เหตุผล",
    shortLabel: "ตรรกศาสตร์",
    enTitle: "Logic",
    primaryDiscipline: "logic",
  },
  {
    id: "series_08_persuasion",
    order: 8,
    code: "08",
    thaiTitle: "จิตวิทยาการโน้มน้าวใจ",
    shortLabel: "การโน้มน้าวใจ",
    enTitle: "Persuasion",
    primaryDiscipline: "behavioral-science",
  },
  {
    id: "series_09_rhetoric",
    order: 9,
    code: "09",
    thaiTitle: "วาทศิลป์และภาษาศาสตร์",
    shortLabel: "วาทศิลป์",
    enTitle: "Rhetoric",
    primaryDiscipline: "philosophy",
  },
  {
    id: "series_10_enneagram",
    order: 10,
    code: "10",
    thaiTitle: "นพลักษณ์และโครงสร้างอุปนิสัย",
    shortLabel: "นพลักษณ์",
    enTitle: "Enneagram",
    primaryDiscipline: "psychology",
  },
  {
    id: "series_11_philosophy_of_mind",
    order: 11,
    code: "11",
    thaiTitle: "ปรัชญาจิตและจิตสำนึก",
    shortLabel: "ปรัชญาจิต",
    enTitle: "Philosophy of Mind",
    primaryDiscipline: "philosophy",
  },
];

const SERIES_MAP = new Map(CURRICULUM_SERIES.map((s) => [s.id, s]));

export function getCurriculumSeriesMeta(id?: string): CurriculumSeriesMeta | undefined {
  return id ? SERIES_MAP.get(id) : undefined;
}

const CANONICAL_SET = new Set<PrdDisciplineSlug>([
  "psychology",
  "philosophy",
  "psychiatry",
  "anthropology",
  "sociology",
  "behavioral-science",
  "neuroscience",
  "logic",
  "theology",
]);

/**
 * Maps all 50+ granular sub-discipline tags from imported chapters
 * onto the 9 canonical ARCHRON PRD disciplines.
 */
const SUB_DISCIPLINE_ALIAS: Record<string, PrdDisciplineSlug> = {
  "affective-science": "psychology",
  "analytical-psychology": "psychology",
  "clinical-psychology": "psychiatry",
  "cognitive-science": "psychology",
  "developmental-psychology": "psychology",
  developmental_science: "psychology",
  "expertise-studies": "psychology",
  "interpersonal-psychology": "psychology",
  psychoanalysis: "psychology",
  psychometrics: "psychology",
  "social-psychology": "psychology",
  "organizational-behavior": "behavioral-science",
  economics: "behavioral-science",
  "public-policy": "behavioral-science",
  communication: "behavioral-science",
  "media-studies": "sociology",
  "social-sciences": "sociology",
  "political-science": "sociology",
  politics: "sociology",
  criminology: "sociology",
  law: "sociology",
  education: "sociology",
  "cultural-studies": "anthropology",
  history: "anthropology",
  linguistics: "anthropology",
  literature: "anthropology",
  aesthetics: "philosophy",
  epistemology: "philosophy",
  ethics: "philosophy",
  existentialism: "philosophy",
  metaphysics: "philosophy",
  phenomenology: "philosophy",
  rhetoric: "philosophy",
  "critical-thinking": "logic",
  mathematics: "logic",
  "computer-science": "logic",
  "systems-science": "logic",
  science: "neuroscience",
  biology: "neuroscience",
  "evolutionary-biology": "neuroscience",
  genetics: "neuroscience",
  "comparative-religion": "theology",
  mysticism: "theology",
};

export function normalizeDisciplines(
  raw?: string[],
  seriesId?: string,
): PrdDisciplineSlug[] {
  const out = new Set<PrdDisciplineSlug>();
  for (const item of raw ?? []) {
    const key = item.trim().toLowerCase();
    if (CANONICAL_SET.has(key as PrdDisciplineSlug)) {
      out.add(key as PrdDisciplineSlug);
    } else if (SUB_DISCIPLINE_ALIAS[key]) {
      out.add(SUB_DISCIPLINE_ALIAS[key]);
    }
  }
  const seriesMeta = getCurriculumSeriesMeta(seriesId);
  if (seriesMeta) {
    out.add(seriesMeta.primaryDiscipline);
  }
  if (out.size === 0) out.add("psychology");
  return Array.from(out);
}

import type { ContentEntry } from "@/types/content";
import { entrySchema, learningPathSchema, courseSchema } from "@/types/content-schemas";
import { entries as SEED_ENTRIES } from "@/lib/content/core/seeds/entries";
import { getWebContentEntries } from "@/lib/content/core/web-content-loader";
import { normalizeDisciplines } from "@/lib/content/core/curriculum-series";
import { READING_SETS } from "@/lib/content/core/seeds/reading-sets";
import { PRD_DISCIPLINES, getPrdDisciplineBySlug, type PrdDiscipline } from "@/lib/content/core/seeds/prd-disciplines";
import {
  LEARNING_PATHS,
  COURSES,
  getPublishedLearningPaths,
  getLearningPathBySlug,
  getPublishedCourses,
  getCourseBySlug,
  findLessonBySlug,
} from "@/lib/content/core/seeds/learning";

export type ValidationReport = {
  validCount: number;
  errors: string[];
};

const FRAMEWORK_TO_DISCIPLINE: Record<string, string> = {
  "Analytical Psychology": "psychology",
  "Depth Psychology": "psychology",
  Psychoanalysis: "psychology",
  Philosophy: "philosophy",
  Existentialism: "philosophy",
  Psychiatry: "psychiatry",
  Anthropology: "anthropology",
  Sociology: "sociology",
  "Behavioral Science": "behavioral-science",
  Neuroscience: "neuroscience",
  Logic: "logic",
  Theology: "theology",
};

function inferDisciplines(entry: ContentEntry): string[] {
  if (entry.discipline && entry.discipline.length > 0) {
    return normalizeDisciplines(entry.discipline, entry.series);
  }
  if (entry.framework && FRAMEWORK_TO_DISCIPLINE[entry.framework]) {
    return [FRAMEWORK_TO_DISCIPLINE[entry.framework]];
  }
  return normalizeDisciplines(undefined, entry.series);
}

function estimateReadingTime(entry: ContentEntry): number {
  if (entry.readingTime && entry.readingTime > 0) return entry.readingTime;
  const text = [
    entry.shortDescription,
    entry.visualExplanation,
    entry.technicalMeaning,
    entry.realWorldExamples,
    entry.bodyMarkdown,
  ]
    .filter(Boolean)
    .join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.ceil(words / 180));
}

/**
 * Validate all static content seeds against Zod schemas + PRD Sec 19.5 rules
 * (unique IDs, unique slugs, valid statuses).
 */
export function validateStaticContent(): ValidationReport {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  let validCount = 0;

  for (const item of [...SEED_ENTRIES, ...READING_SETS]) {
    if (seenIds.has(item.id)) errors.push(`Duplicate ID: ${item.id}`);
    seenIds.add(item.id);

    const slugKey = `${item.contentType}:${item.slug}`;
    if (seenSlugs.has(slugKey)) errors.push(`Duplicate slug: ${slugKey}`);
    seenSlugs.add(slugKey);

    const parsed = entrySchema.safeParse(item);
    if (!parsed.success) {
      errors.push(`Schema error in ${item.id}: ${parsed.error.issues[0]?.message ?? "invalid"}`);
    } else {
      validCount++;
    }
  }

  for (const lp of LEARNING_PATHS) {
    const parsed = learningPathSchema.safeParse(lp);
    if (!parsed.success) {
      errors.push(`LearningPath schema error in ${lp.id}: ${parsed.error.issues[0]?.message ?? "invalid"}`);
    } else {
      validCount++;
    }
  }

  for (const c of COURSES) {
    const parsed = courseSchema.safeParse(c);
    if (!parsed.success) {
      errors.push(`Course schema error in ${c.id}: ${parsed.error.issues[0]?.message ?? "invalid"}`);
    } else {
      validCount++;
    }
  }

  return { validCount, errors };
}

/**
 * Returns all published library entries (strictly excludes draft/archived/review).
 * Works 100% static-first without requiring any backend API.
 */
export function getPublishedLibraryEntries(): ContentEntry[] {
  const seedSlugs = new Set(SEED_ENTRIES.map((e) => e.slug));
  const webEntries = getWebContentEntries().filter((e) => !seedSlugs.has(e.slug));
  const combined: ContentEntry[] = [...SEED_ENTRIES, ...webEntries, ...READING_SETS];
  return combined
    .filter((e) => e.status === "published")
    .map((e) => ({
      ...e,
      // Strip heavy markdown body from library list payload so RSC stays lightweight
      bodyMarkdown: undefined,
      discipline: inferDisciplines(e),
      topics: e.topics && e.topics.length > 0 ? e.topics : (e.tags ?? []).slice(0, 3),
      readingTime: estimateReadingTime(e),
      summary: e.summary ?? e.shortDescription ?? e.subtitle,
      language: e.language ?? "th",
    }));
}

export function getFeaturedLibraryEntries(limit = 6): ContentEntry[] {
  const all = getPublishedLibraryEntries();
  const explicit = all.filter((e) => e.featured);
  if (explicit.length >= limit) return explicit.slice(0, limit);
  const rest = all.filter((e) => !e.featured);
  return [...explicit, ...rest].slice(0, limit);
}

export function getLatestLibraryEntries(limit = 6): ContentEntry[] {
  return [...getPublishedLibraryEntries()]
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""))
    .slice(0, limit);
}

export function getAllDisciplines(): PrdDiscipline[] {
  return PRD_DISCIPLINES;
}

export {
  getPrdDisciplineBySlug,
  getPublishedLearningPaths,
  getLearningPathBySlug,
  getPublishedCourses,
  getCourseBySlug,
  findLessonBySlug,
};

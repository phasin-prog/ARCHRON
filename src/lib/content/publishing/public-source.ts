import type { DiscriminatedEntry } from "@/types/content";
import {
  entries as staticEntries,
  getEntryBySlug as getStaticEntryBySlug,
} from "@/lib/content/core/seeds/entries";
import {
  getWebContentEntries,
  getWebContentEntryBySlug,
} from "@/lib/content/core/web-content-loader";
import { cache } from "react";
import { SCHOOLS as staticSchools, type School } from "@/lib/content/core/seeds/schools";
import {
  READING_SETS,
  getReadingSetBySlug as getStaticReadingSetBySlug,
  type ReadingSetItem,
} from "@/lib/content/core/seeds/reading-sets";

// 100% Zero-API Sovereign Public Source (Bible Vol.08)
// อ่านจาก static seeds / build-time compiled corpus โดยตรง ไม่พึ่งพาฐานข้อมูลภายนอก

function staticPublished(): DiscriminatedEntry[] {
  const webEntries = getWebContentEntries() as DiscriminatedEntry[];
  const seedSlugs = new Set(staticEntries.map((e) => e.slug));
  const combined: DiscriminatedEntry[] = [
    ...(staticEntries.filter((e) => e.status === "published") as DiscriminatedEntry[]),
    ...webEntries.filter((e) => e.status === "published" && !seedSlugs.has(e.slug)),
  ];
  return combined.sort((a, b) => {
    const da = a.updatedAt ?? a.publishedAt ?? "";
    const db = b.updatedAt ?? b.publishedAt ?? "";
    return db.localeCompare(da);
  });
}

export const getPublicEntries = cache(
  async (contentType?: string): Promise<DiscriminatedEntry[]> => {
    const all = staticPublished();
    return contentType ? all.filter((e) => e.contentType === contentType) : all;
  },
);

/**
 * Summary payload สำหรับหน้า list/ดัชนี - ตัดเนื้อหายาวออกจาก RSC payload
 * เก็บ bodyLength ไว้คำนวณเวลาอ่านแทน
 */
export const getPublicEntrySummaries = cache(
  async (contentType?: string): Promise<DiscriminatedEntry[]> => {
    const full = await getPublicEntries(contentType);
    return full.map(
      (e) =>
        ({
          ...e,
          bodyMarkdown: undefined,
          visualExplanation: undefined,
          technicalMeaning: undefined,
          realWorldExamples: undefined,
          bodyLength: e.bodyMarkdown?.length ?? 0,
        }) as unknown as DiscriminatedEntry,
    );
  },
);

export const getPublicEntryBySlug = cache(
  async (slug: string): Promise<DiscriminatedEntry | null> => {
    return (
      (getStaticEntryBySlug(slug) as DiscriminatedEntry | undefined) ??
      (getWebContentEntryBySlug(slug) as DiscriminatedEntry | undefined) ??
      null
    );
  },
);

export const getPublicSchools = cache(async (): Promise<School[]> => {
  return staticSchools;
});

export const getPublicReadingSets = cache(async (): Promise<ReadingSetItem[]> => {
  return READING_SETS;
});

export const getPublicReadingSetBySlug = cache(
  async (slug: string): Promise<ReadingSetItem | null> => {
    return getStaticReadingSetBySlug(slug) ?? null;
  },
);

export async function revalidateEntry(_slug: string) {
  // Zero-API static build - no runtime revalidation needed
  void _slug;
}

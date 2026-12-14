import { z } from "zod";
import {
  clearAllStores,
  getAllRecords,
  putRecord,
  type BookmarkRecord,
  type FlashcardRecord,
  type HighlightRecord,
  type LessonProgressRecord,
  type NoteRecord,
  type ReadingPositionRecord,
} from "./indexed-db";
import {
  loadInterfacePreferences,
  loadReadingPreferences,
  resetReadingPreferences,
  saveInterfacePreferences,
  saveReadingPreferences,
  type InterfacePreferences,
  type ReadingPreferences,
} from "./preferences";

const backupSchema = z.object({
  version: z.literal(1),
  exportedAt: z.string(),
  bookmarks: z.array(z.any()).default([]),
  notes: z.array(z.any()).default([]),
  highlights: z.array(z.any()).default([]),
  flashcards: z.array(z.any()).default([]),
  progress: z.array(z.any()).default([]),
  readingPositions: z.array(z.any()).default([]),
  readingPreferences: z.any().optional(),
  interfacePreferences: z.any().optional(),
});

export type PersonalDataBackup = z.infer<typeof backupSchema>;

export async function exportPersonalData(): Promise<PersonalDataBackup> {
  const [bookmarks, notes, highlights, flashcards, progress, readingPositions] =
    await Promise.all([
      getAllRecords<BookmarkRecord>("bookmarks"),
      getAllRecords<NoteRecord>("notes"),
      getAllRecords<HighlightRecord>("highlights"),
      getAllRecords<FlashcardRecord>("flashcards"),
      getAllRecords<LessonProgressRecord>("progress"),
      getAllRecords<ReadingPositionRecord>("readingPositions"),
    ]);

  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    bookmarks,
    notes,
    highlights,
    flashcards,
    progress,
    readingPositions,
    readingPreferences: loadReadingPreferences(),
    interfacePreferences: loadInterfacePreferences(),
  };
}

export async function importPersonalData(rawJson: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const parsedJson = JSON.parse(rawJson);
    const parsed = backupSchema.safeParse(parsedJson);
    if (!parsed.success) {
      return { ok: false, error: "รูปแบบไฟล์สำรองข้อมูลไม่ถูกต้อง" };
    }
    const data = parsed.data;
    for (const b of data.bookmarks) await putRecord("bookmarks", b);
    for (const n of data.notes) await putRecord("notes", n);
    for (const h of data.highlights) await putRecord("highlights", h);
    for (const f of data.flashcards) await putRecord("flashcards", f);
    for (const p of data.progress) await putRecord("progress", p);
    for (const rp of data.readingPositions) await putRecord("readingPositions", rp);
    if (data.readingPreferences) {
      saveReadingPreferences(data.readingPreferences as ReadingPreferences);
    }
    if (data.interfacePreferences) {
      saveInterfacePreferences(data.interfacePreferences as InterfacePreferences);
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "ไม่สามารถอ่านไฟล์ JSON ได้" };
  }
}

export async function clearAllPersonalData(): Promise<void> {
  await clearAllStores();
  resetReadingPreferences();
}

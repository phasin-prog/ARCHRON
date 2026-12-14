// Local Persistence Layer — IndexedDB (PRD Sec 21.4)
// Stores: bookmarks, notes, highlights, flashcards, progress, readingPositions
// 100% browser-local (No-API), crash-safe with graceful fallback.

export type BookmarkRecord = {
  slug: string;
  contentType: string;
  title: string;
  href: string;
  savedAt: string;
};

export type NoteRecord = {
  id: string;
  articleSlug: string;
  articleTitle?: string;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
};

export type HighlightRecord = {
  id: string;
  articleSlug: string;
  text: string;
  noteId?: string;
  createdAt: string;
};

export type ReviewRating = "again" | "hard" | "good" | "easy";

export type FlashcardRecord = {
  id: string;
  front: string;
  back: string;
  explanation?: string;
  source?: string;
  tags: string[];
  difficulty: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  nextReviewDate: string;
  createdAt: string;
  reviewHistory: { reviewedAt: string; rating: ReviewRating }[];
};

export type LessonStatus = "not-started" | "in-progress" | "completed";

export type LessonProgressRecord = {
  lessonSlug: string;
  courseSlug: string;
  status: LessonStatus;
  exerciseResults?: Record<string, { correct: boolean; attempts: number }>;
  updatedAt: string;
};

export type ReadingPositionRecord = {
  slug: string;
  scrollPercent: number;
  headingId?: string;
  updatedAt: string;
};

const DB_NAME = "archron_local_v1";
const DB_VERSION = 1;

export const STORE_NAMES = [
  "bookmarks",
  "notes",
  "highlights",
  "flashcards",
  "progress",
  "readingPositions",
] as const;

export type StoreName = (typeof STORE_NAMES)[number];

const KEY_PATH_MAP: Record<StoreName, string> = {
  bookmarks: "slug",
  notes: "id",
  highlights: "id",
  flashcards: "id",
  progress: "lessonSlug",
  readingPositions: "slug",
};

function isIndexedDBAvailable(): boolean {
  return typeof window !== "undefined" && typeof window.indexedDB !== "undefined";
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!isIndexedDBAvailable()) {
      reject(new Error("IndexedDB is unavailable in this environment."));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      for (const name of STORE_NAMES) {
        if (!db.objectStoreNames.contains(name)) {
          db.createObjectStore(name, { keyPath: KEY_PATH_MAP[name] });
        }
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Failed to open IndexedDB"));
  });
}

export async function getAllRecords<T>(storeName: StoreName): Promise<T[]> {
  if (!isIndexedDBAvailable()) return [];
  try {
    const db = await openDatabase();
    return await new Promise<T[]>((resolve, reject) => {
      const tx = db.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as T[]) ?? []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function getRecord<T>(storeName: StoreName, key: string): Promise<T | undefined> {
  if (!isIndexedDBAvailable()) return undefined;
  try {
    const db = await openDatabase();
    return await new Promise<T | undefined>((resolve, reject) => {
      const tx = db.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result as T | undefined);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return undefined;
  }
}

export async function putRecord<T>(storeName: StoreName, value: T): Promise<boolean> {
  if (!isIndexedDBAvailable()) return false;
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      tx.objectStore(storeName).put(value);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return true;
  } catch {
    return false;
  }
}

export async function deleteRecord(storeName: StoreName, key: string): Promise<boolean> {
  if (!isIndexedDBAvailable()) return false;
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return true;
  } catch {
    return false;
  }
}

export async function clearStore(storeName: StoreName): Promise<boolean> {
  if (!isIndexedDBAvailable()) return false;
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      tx.objectStore(storeName).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return true;
  } catch {
    return false;
  }
}

export async function clearAllStores(): Promise<void> {
  for (const name of STORE_NAMES) {
    await clearStore(name);
  }
}

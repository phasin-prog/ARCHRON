import fs from "node:fs";
import path from "node:path";
import type { ArticleEntry } from "@/types/content";

let cachedEntries: ArticleEntry[] | null = null;
let cachedBySlug: Map<string, ArticleEntry> | null = null;

/**
 * Loads all 220 pre-compiled curriculum chapters from
 * content/web-content/compiled-entries.json (cached in process memory).
 */
export function getWebContentEntries(): ArticleEntry[] {
  if (cachedEntries) return cachedEntries;
  try {
    const filePath = path.join(
      process.cwd(),
      "content",
      "web-content",
      "compiled-entries.json",
    );
    if (!fs.existsSync(filePath)) {
      cachedEntries = [];
      cachedBySlug = new Map();
      return cachedEntries;
    }
    const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleEntry[];
    cachedEntries = raw;
    cachedBySlug = new Map(raw.map((e) => [e.slug, e]));
    return cachedEntries;
  } catch {
    cachedEntries = [];
    cachedBySlug = new Map();
    return cachedEntries;
  }
}

export function getWebContentEntryBySlug(slug: string): ArticleEntry | undefined {
  if (!cachedBySlug) getWebContentEntries();
  return cachedBySlug?.get(slug);
}

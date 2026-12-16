import fs from "node:fs";
import path from "node:path";
import type { DiscriminatedEntry } from "@/types/content";

let cachedEntries: DiscriminatedEntry[] | null = null;
let cachedBySlug: Map<string, DiscriminatedEntry> | null = null;

/**
 * Loads all pre-compiled curriculum chapters (220 articles) and concept nodes (371 concepts)
 * from content/web-content/compiled-entries.json (cached in process memory).
 */
export function getWebContentEntries(): DiscriminatedEntry[] {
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
    const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as DiscriminatedEntry[];
    cachedEntries = raw;
    cachedBySlug = new Map(raw.map((e) => [e.slug, e]));
    return cachedEntries;
  } catch {
    cachedEntries = [];
    cachedBySlug = new Map();
    return cachedEntries;
  }
}

export function getWebContentEntryBySlug(slug: string): DiscriminatedEntry | undefined {
  if (!cachedBySlug) getWebContentEntries();
  return cachedBySlug?.get(slug);
}

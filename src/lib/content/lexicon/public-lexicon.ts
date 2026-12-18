// Server-side accessor for the 50-term canonical public lexicon export.
// ใช้ฝั่ง server component เท่านั้น (ReadingPage / หน้า lexicon)

import fs from "node:fs";
import path from "node:path";

export interface PublicLexiconTermRef {
  id: string;
  lemma: string;
  domain: string;
  definition: string;
  sourceTerms: Record<string, string>;
}

let cachedById: Map<string, PublicLexiconTermRef> | null = null;

function loadIndex(): Map<string, PublicLexiconTermRef> {
  if (cachedById) return cachedById;
  const map = new Map<string, PublicLexiconTermRef>();
  try {
    const filePath = path.join(process.cwd(), "content", "lexicon", "lexicon_web_export.json");
    if (!fs.existsSync(filePath)) {
      cachedById = map;
      return map;
    }
    const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as {
      entries?: Array<{
        id: string;
        lemma: string;
        domain?: string;
        definition?: string;
        source_terms?: Record<string, string>;
      }>;
    };
    for (const entry of raw.entries ?? []) {
      map.set(entry.id, {
        id: entry.id,
        lemma: entry.lemma,
        domain: entry.domain ?? "",
        definition: entry.definition ?? "",
        sourceTerms: entry.source_terms ?? {},
      });
    }
  } catch {
    // ถ้าอ่านไฟล์ไม่ได้ ให้คืนค่าว่างแทนการทำให้หน้าอ่านพัง
  }
  cachedById = map;
  return map;
}

export function getPublicLexiconTermsByIds(ids?: readonly string[]): PublicLexiconTermRef[] {
  if (!ids || ids.length === 0) return [];
  const index = loadIndex();
  const out: PublicLexiconTermRef[] = [];
  for (const id of ids) {
    const term = index.get(id);
    if (term) out.push(term);
  }
  return out;
}

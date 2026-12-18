// ARCHRON Lexicon ↔ Content Linking
// เชื่อมคำศัพท์บัญญัติ 50 คำ (content/lexicon/lexicon_web_export.json) กับเนื้อหาในคลัง
// แบบ deterministic: จับคู่จากคำหลัก/คำไทย/คำต่างประเทศ/คำพ้องของเนื้อหา กับ lemma/alt_terms/source_terms

export interface LexiconTermLike {
  id: string;
  lemma: string;
  alt_terms?: string[];
  source_terms?: Record<string, string>;
}

export interface LexiconLinkableEntry {
  mainTerm?: string;
  thaiName?: string;
  originalTerm?: string;
  title?: string;
  aliases?: string[];
}

export type LexiconIndex = ReadonlyMap<string, readonly string[]>;

/** ทำให้คำ 비교ได้แบบไม่สนช่องว่าง เครื่องหมายวรรคตอน ตัวพิมพ์ และวงเล็บคำอธิบายภาษา */
export function normalizeLexiconKey(value: string): string {
  return String(value ?? "")
    .replace(/[\(（][^\)）]*[\)）]/g, " ")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[\s\-_\/.,:;"'’“”()\[\]]/g, "");
}

function termsOf(term: LexiconTermLike): string[] {
  const sources = term.source_terms
    ? typeof term.source_terms === "object"
      ? Object.values(term.source_terms)
      : [String(term.source_terms)]
    : [];
  return [term.id, term.lemma, ...(term.alt_terms ?? []), ...sources];
}

export function buildLexiconIndex(terms: readonly LexiconTermLike[]): LexiconIndex {
  const map = new Map<string, Set<string>>();
  for (const term of terms) {
    for (const raw of termsOf(term)) {
      const key = normalizeLexiconKey(raw);
      if (!key) continue;
      let bucket = map.get(key);
      if (!bucket) {
        bucket = new Set<string>();
        map.set(key, bucket);
      }
      bucket.add(term.id);
    }
  }
  const frozen = new Map<string, string[]>();
  for (const [key, ids] of map) frozen.set(key, Array.from(ids).sort());
  return frozen;
}

/** หา lexiconIds ที่ตรงกับคำของเนื้อหา (คืนลำดับคงที่ ไม่ซ้ำ) */
export function findLexiconIds(
  entry: LexiconLinkableEntry,
  index: LexiconIndex,
  existing?: readonly string[],
): string[] {
  const found = new Set<string>(existing ?? []);
  const candidates = [
    entry.mainTerm,
    entry.thaiName,
    entry.originalTerm,
    entry.title,
    ...(entry.aliases ?? []),
  ];
  for (const candidate of candidates) {
    if (!candidate) continue;
    const key = normalizeLexiconKey(candidate);
    if (!key) continue;
    const ids = index.get(key);
    if (ids) for (const id of ids) found.add(id);
  }
  return Array.from(found).sort();
}

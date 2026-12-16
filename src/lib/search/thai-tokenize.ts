// Thai-aware tokenizer (Bible Vol.03 §2.1 / Vol.09 §1.1) — ใช้ Intl.Segmenter
// ของเบราว์เซอร์/Node เอง ไม่พึ่ง API ภายนอก ตัดคำไทยติดกันได้แม่นยำกว่าการเว้นวรรค

export function segmentThai(text: string): string[] {
  const normalized = text.toLowerCase();
  const SegmenterCtor = (
    Intl as unknown as {
      Segmenter?: new (
        locale: string,
        opts: { granularity: "word" },
      ) => { segment: (t: string) => Iterable<{ segment: string; isWordLike?: boolean }> };
    }
  ).Segmenter;
  if (SegmenterCtor) {
    const segmenter = new SegmenterCtor("th", { granularity: "word" });
    const out: string[] = [];
    for (const part of segmenter.segment(normalized)) {
      const token = part.segment.trim();
      if (token.length > 0 && /[\p{L}\p{N}]/u.test(token)) out.push(token);
    }
    return out;
  }
  // Fallback (เบราว์เซอร์เก่า): แยกด้วยช่องว่าง/วรรคตอน
  return normalized.split(/[\s.,;:!?()[\]{}"‘’“”<>]+/).filter((t) => t.length > 0);
}

export interface SearchDoc {
  readonly id: string;
  readonly title: string;
  readonly text: string;
}

export interface BM25Index {
  readonly docs: ReadonlyArray<{ id: string; title: string; tokens: string[] }>;
  readonly docFreq: ReadonlyMap<string, number>;
  readonly avgLen: number;
}

const K1 = 1.5;
const B = 0.75;

export function buildBM25Index(docs: readonly SearchDoc[]): BM25Index {
  const indexed = docs.map((d) => ({
    id: d.id,
    title: d.title,
    tokens: segmentThai(`${d.title} ${d.text}`),
  }));
  const docFreq = new Map<string, number>();
  for (const doc of indexed) {
    for (const token of new Set(doc.tokens)) {
      docFreq.set(token, (docFreq.get(token) ?? 0) + 1);
    }
  }
  const avgLen = indexed.length > 0
    ? indexed.reduce((sum, d) => sum + d.tokens.length, 0) / indexed.length
    : 0;
  return { docs: indexed, docFreq, avgLen };
}

export function bm25Search(
  index: BM25Index,
  query: string,
  limit = 10,
): Array<{ id: string; title: string; score: number }> {
  const terms = [...new Set(segmentThai(query))];
  if (terms.length === 0 || index.docs.length === 0) return [];
  const N = index.docs.length;

  return index.docs
    .map((doc) => {
      let score = 0;
      for (const term of terms) {
        const tf = doc.tokens.filter((t) => t === term).length;
        if (tf === 0) continue;
        const df = index.docFreq.get(term) ?? 0;
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        const denom = tf + K1 * (1 - B + (B * doc.tokens.length) / (index.avgLen || 1));
        score += idf * ((tf * (K1 + 1)) / denom);
      }
      return { id: doc.id, title: doc.title, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

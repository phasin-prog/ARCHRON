// Lexicon Store (Bible Vol.03) — แหล่งจัดเก็บคำศัพท์บัญญัติ 6 ชั้น
// แปลง ContentEntry (concept/term) เป็น LexiconEntry โดยตรงจากข้อมูลที่มีจริง
// ชั้นที่ข้อมูลยังไม่มี (polysemy/collocations/retrievalPrompt) = null อย่างซื่อตรง
// ห้ามแต่งเนื้อหาเติมเอง — curator เติมผ่าน seed fields ในอนาคต

import type { ContentEntry, RelationType } from "@/types/content";
import type { EpistemicStatus } from "@/lib/content/taxonomy/registry";

export interface LexiconPolysemy {
  readonly school: string;
  readonly meaning: string;
}

export interface LexiconEntry {
  readonly slug: string;
  readonly layer1Canonical: {
    readonly term: string;
    readonly thai: string | null;
    readonly mainTerm: string | null;
  };
  readonly layer2Etymology: {
    readonly originalTerm: string | null;
    readonly languageRoot: string | null;
    readonly roots: ContentEntry["roots"] | null;
  };
  readonly layer3Polysemy: readonly LexiconPolysemy[] | null;
  readonly layer4Collocations: readonly string[] | null;
  readonly layer5Epistemic: {
    readonly epistemicStatus: EpistemicStatus | null;
    readonly sources: readonly string[];
  };
  readonly layer6Links: {
    readonly related: ReadonlyArray<{ slug: string; relation: RelationType }>;
    readonly retrievalPrompt: string | null;
  };
}

export function toLexiconEntry(entry: ContentEntry): LexiconEntry {
  return {
    slug: entry.slug,
    layer1Canonical: {
      term: entry.title,
      thai: entry.thaiName ?? null,
      mainTerm: entry.mainTerm ?? null,
    },
    layer2Etymology: {
      originalTerm: entry.originalTerm ?? null,
      languageRoot: entry.languageRoot ?? null,
      roots: entry.roots ?? null,
    },
    layer3Polysemy: null,
    layer4Collocations: null,
    layer5Epistemic: {
      epistemicStatus: entry.epistemicStatus ?? null,
      sources: (entry.references ?? []).map((r) => r.title),
    },
    layer6Links: {
      related: (entry.relatedConcepts ?? []).map((r) => ({
        slug: r.conceptSlug,
        relation: r.relationType,
      })),
      retrievalPrompt: null,
    },
  };
}

export function buildLexicon(entries: readonly ContentEntry[]): LexiconEntry[] {
  return entries
    .filter((e) => e.contentType === "concept" || e.contentType === "term")
    .map(toLexiconEntry)
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

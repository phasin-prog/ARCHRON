// Build-Time Knowledge Compiler (Bible Vol.08 Layer 1 / Vol.09 Phase 2)
// รัน: node scripts/build-knowledge.ts  (Node 24 type-stripping, ไม่ต้องใช้ bundler)
// อ่าน seed entries ในโปรเจกต์ → คอมไพล์ Static Artifacts ลง public/data/:
//   search-index.json · graph.json · lexicon.json · learning-cards.json
// ตรวจ: broken wikilinks [[...]] + epistemicStatus coverage (รายงานตรง ๆ ไม่แต่งข้อมูล)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { entries } from "../src/lib/content/core/seeds/entries.ts";
import { FLASHCARD_SEEDS } from "../src/lib/content/core/seeds/learning.ts";
import { segmentThai } from "../src/lib/search/thai-tokenize.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "data");
mkdirSync(outDir, { recursive: true });

const published = entries.filter((e) => e.status === "published");
const slugSet = new Set(published.map((e) => e.slug));
const titleSet = new Set(published.map((e) => e.title.toLowerCase()));

// --- wikilink validation ---
const broken: string[] = [];
const wikilinkRe = /\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g;
for (const e of published) {
  const haystack = [e.bodyMarkdown ?? "", e.shortDescription ?? ""].join("\n");
  for (const m of haystack.matchAll(wikilinkRe)) {
    const target = m[1].trim();
    if (!slugSet.has(target) && !titleSet.has(target.toLowerCase())) {
      broken.push(`${e.slug} -> [[${target}]]`);
    }
  }
}

// --- epistemic coverage (Vol.01 §3) ---
type EpistemicStatus = "established_knowledge" | "research_interpretation" | "theoretical_proposition" | "archron_synthesis";
const epistemicOf = (e: (typeof published)[number]): EpistemicStatus | null =>
  ((e as unknown as { epistemicStatus?: EpistemicStatus }).epistemicStatus ?? null);
const withoutEpistemic = published.filter((e) => epistemicOf(e) === null).map((e) => e.slug);

// --- search-index.json ---
const searchIndex = {
  generatedAt: new Date().toISOString(),
  docs: published.map((e) => ({
    id: e.slug,
    title: e.title,
    contentType: e.contentType,
    tokens: segmentThai(
      [
        e.title,
        "thaiName" in e ? String(e.thaiName ?? "") : "",
        e.shortDescription ?? "",
        ("tags" in e && Array.isArray(e.tags) ? e.tags.join(" ") : ""),
        (e.bodyMarkdown ?? "").slice(0, 6000),
      ].join(" "),
    ),
  })),
};
writeFileSync(join(outDir, "search-index.json"), JSON.stringify(searchIndex));

// --- graph.json ---
const graph = {
  generatedAt: new Date().toISOString(),
  nodes: published.map((e) => ({ slug: e.slug, title: e.title, contentType: e.contentType })),
  edges: published.flatMap((e) =>
    (e.relatedConcepts ?? []).map((r) => ({
      from: e.slug,
      to: r.conceptSlug,
      type: r.relationType,
    })),
  ),
};
writeFileSync(join(outDir, "graph.json"), JSON.stringify(graph, null, 1));

// --- lexicon.json (6 ชั้นตาม Vol.03 — ชั้นที่ seed ยังไม่มีข้อมูลใส่ null อย่างซื่อตรง) ---
const lexicon = published
  .filter((e) => e.contentType === "concept")
  .map((e) => ({
    slug: e.slug,
    layer1Canonical: {
      term: e.title,
      thai: "thaiName" in e ? (e.thaiName ?? null) : null,
      mainTerm: "mainTerm" in e ? (e.mainTerm ?? null) : null,
    },
    layer2Etymology: {
      originalTerm: "originalTerm" in e ? (e.originalTerm ?? null) : null,
      languageRoot: "languageRoot" in e ? (e.languageRoot ?? null) : null,
      roots: "roots" in e ? (e.roots ?? null) : null,
    },
    layer3Polysemy: null,
    layer4Collocations: null,
    layer5Epistemic: {
      epistemicStatus: epistemicOf(e),
      sources: (e.references ?? []).map((r) => r.title),
    },
    layer6Links: {
      related: (e.relatedConcepts ?? []).map((r) => r.conceptSlug),
      retrievalPrompt: null,
    },
  }));
writeFileSync(join(outDir, "lexicon.json"), JSON.stringify({ generatedAt: new Date().toISOString(), entries: lexicon }, null, 1));

// --- learning-cards.json ---
writeFileSync(
  join(outDir, "learning-cards.json"),
  JSON.stringify({ generatedAt: new Date().toISOString(), cards: FLASHCARD_SEEDS }, null, 1),
);

console.log(`published=${published.length} lexicon=${lexicon.length} flashcards=${FLASHCARD_SEEDS.length}`);
console.log(`broken wikilinks: ${broken.length}`);
for (const b of broken.slice(0, 20)) console.log("  BROKEN", b);
console.log(`epistemicStatus coverage: ${published.length - withoutEpistemic.length}/${published.length} tagged`);
if (withoutEpistemic.length > 0) {
  console.log("  untagged (ต้องให้ curator ตัดสิน ไม่แต่งค่าแทน):");
  for (const s of withoutEpistemic.slice(0, 20)) console.log("   ?", s);
}
if (broken.length > 0) process.exit(1);

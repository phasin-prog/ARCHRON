// Build-Time Knowledge Compiler (Bible Vol.08 Layer 1 / Vol.09 Phase 2)
// รัน: node scripts/build-knowledge.ts  (Node 24 type-stripping, ไม่ต้องใช้ bundler)
// อ่าน seed entries ในโปรเจกต์ → คอมไพล์ Static Artifacts ลง public/data/:
//   search-index.json · graph.json · lexicon.json · learning-cards.json
// ตรวจ: broken wikilinks [[...]] + epistemicStatus coverage (รายงานตรง ๆ ไม่แต่งข้อมูล)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { entries } from "../src/lib/content/core/seeds/entries.ts";
import { FLASHCARD_SEEDS } from "../src/lib/content/core/seeds/learning.ts";
import { compileWebContent } from "./compile-web-content.ts";
import { segmentThai } from "../src/lib/search/thai-tokenize.ts";
import { buildLexicon } from "../src/lib/content/lexicon/store.ts";
import { validateEntriesCuration } from "../src/lib/content/taxonomy/curation.ts";
import { auditContentHealth, type AuditableEntry } from "../src/lib/content/taxonomy/health.ts";
import type { ContentEntry } from "../src/types/content.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "data");
mkdirSync(outDir, { recursive: true });

const webContent = compileWebContent() as unknown as ContentEntry[];
const seedSlugs = new Set(entries.map((e) => e.slug));
const seedPublished = entries.filter((e) => e.status === "published");
const published = [
  ...seedPublished,
  ...webContent.filter((e) => e.status === "published" && !seedSlugs.has(e.slug)),
] as unknown as typeof entries;
const slugSet = new Set(published.map((e) => e.slug));
const titleSet = new Set(published.map((e) => e.title.toLowerCase()));

// --- content health gate (taxonomy / relations / fields) BEFORE emitting artifacts ---
const lexiconExportPath = join(root, "content", "lexicon", "lexicon_web_export.json");
const lexiconExportIds = existsSync(lexiconExportPath)
  ? new Set(
      (
        JSON.parse(readFileSync(lexiconExportPath, "utf8")) as {
          entries?: Array<{ id: string }>;
        }
      ).entries?.map((entry) => entry.id) ?? [],
    )
  : undefined;
const contentHealth = auditContentHealth(webContent as unknown as AuditableEntry[], {
  knownSlugs: slugSet,
  publicLexiconIds: lexiconExportIds,
  requirePublished: true,
});
console.log(
  `content health: errors=${contentHealth.errors} warnings=${contentHealth.warnings} byCode=${JSON.stringify(contentHealth.byCode)}`,
);
for (const issue of contentHealth.issues.filter((i) => i.severity === "error").slice(0, 20)) {
  console.log(`  HEALTH ERROR ${issue.code} [${issue.slug ?? "-"}]: ${issue.message}`);
}
if (!contentHealth.ok) process.exit(1);

// --- wikilink validation (strict on core seeds, advisory on curriculum forward-links) ---
const broken: string[] = [];
const wikilinkRe = /\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g;
for (const e of seedPublished) {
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

// --- lexicon.json (6 ชั้นตาม Vol.03 ผ่าน Lexicon Store กลาง) + lexicon-50.json ---
const lexicon = buildLexicon(published as unknown as ContentEntry[]);
writeFileSync(join(outDir, "lexicon.json"), JSON.stringify({ generatedAt: new Date().toISOString(), entries: lexicon }, null, 1));

const canonicalLexiconPath = join(root, "content", "lexicon", "lexicon_web_export.json");
let canonicalLexiconCount = 0;
if (existsSync(canonicalLexiconPath)) {
  const canonicalRaw = JSON.parse(readFileSync(canonicalLexiconPath, "utf8")) as {
    schema_version: string;
    total_entries: number;
    entries: unknown[];
  };
  canonicalLexiconCount = canonicalRaw.entries.length;
  writeFileSync(
    join(outDir, "lexicon-50.json"),
    JSON.stringify({ generatedAt: new Date().toISOString(), ...canonicalRaw }),
  );
}

// --- learning-cards.json ---
writeFileSync(
  join(outDir, "learning-cards.json"),
  JSON.stringify({ generatedAt: new Date().toISOString(), cards: FLASHCARD_SEEDS }, null, 1),
);

// --- psychometrics/test-bank-registry.json ---
const testBankSrc = join(root, "content", "assessments", "psychometric-test-bank-registry.json");
if (existsSync(testBankSrc)) {
  const psychoDir = join(outDir, "psychometrics");
  mkdirSync(psychoDir, { recursive: true });
  writeFileSync(join(psychoDir, "test-bank-registry.json"), readFileSync(testBankSrc, "utf8"));
}

// --- curation gate (Vol.01/Vol.09) on core seed entries ---
const curation = validateEntriesCuration(seedPublished as unknown as ContentEntry[], slugSet);
console.log(`curation: errors=${curation.errors} warnings=${curation.warnings} byCode=${JSON.stringify(curation.byCode)}`);
for (const v of curation.violations.filter((x) => x.severity === "error").slice(0, 20)) {
  console.log(`  ERROR ${v.code} ${v.slug}: ${v.message}`);
}

console.log(`published=${published.length} lexicon=${lexicon.length} canonicalLexicon50=${canonicalLexiconCount} flashcards=${FLASHCARD_SEEDS.length}`);
console.log(`broken wikilinks: ${broken.length}`);
for (const b of broken.slice(0, 20)) console.log("  BROKEN", b);
console.log(`epistemicStatus coverage: ${published.length - withoutEpistemic.length}/${published.length} tagged`);
if (withoutEpistemic.length > 0) {
  console.log("  untagged (ต้องให้ curator ตัดสิน ไม่แต่งค่าแทน):");
  for (const s of withoutEpistemic.slice(0, 20)) console.log("   ?", s);
}
if (broken.length > 0 || curation.errors > 0 || !contentHealth.ok) process.exit(1);

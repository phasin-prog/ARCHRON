import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  DISCIPLINE_ORDER,
  FRAMEWORK_FAMILIES,
  frameworkFamilyById,
  frameworkFamilyOf,
  hasExplicitFrameworkRule,
  normalizeDifficulty,
  normalizeStatus,
  normalizeTags,
  primaryDisciplineOf,
  sortDisciplines,
} from "@/lib/content/taxonomy/canonical";
import {
  buildLexiconIndex,
  findLexiconIds,
  normalizeLexiconKey,
} from "@/lib/content/taxonomy/lexicon-links";

interface CompiledEntry {
  slug: string;
  contentType: string;
  status: string;
  difficulty?: string;
  discipline?: string[];
  primaryDiscipline?: string;
  framework?: string;
  frameworkFamily?: string;
  tags?: string[];
  lexiconIds?: string[];
  publicLexiconIds?: string[];
}

const compiled = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "content", "web-content", "compiled-entries.json"), "utf8"),
) as CompiledEntry[];

const lexiconExport = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "content", "lexicon", "lexicon_web_export.json"), "utf8"),
) as { entries: Array<{ id: string; lemma: string; alt_terms?: string[]; source_terms?: Record<string, string> }> };

describe("Canonical taxonomy normalization", () => {
  it("orders disciplines canonically and removes duplicates", () => {
    expect(sortDisciplines(["theology", "psychology", "psychology", "not-a-discipline"])).toEqual([
      "psychology",
      "theology",
    ]);
    expect(sortDisciplines([...DISCIPLINE_ORDER].reverse())).toEqual([...DISCIPLINE_ORDER]);
  });

  it("derives primary discipline from the series when present", () => {
    expect(primaryDisciplineOf(["psychology", "philosophy"])).toBe("psychology");
    expect(primaryDisciplineOf(["psychology", "philosophy"], "philosophy")).toBe("philosophy");
  });

  it("normalizes tags (trim, whitespace, case-insensitive dedupe)", () => {
    expect(normalizeTags(["  Ego ", "ego", "อัตตา", "", "  อัตตา  "])).toEqual(["Ego", "อัตตา"]);
  });

  it("normalizes difficulty aliases and invalid statuses", () => {
    expect(normalizeDifficulty("foundational")).toBe("beginner");
    expect(normalizeDifficulty("advanced")).toBe("advanced");
    expect(normalizeStatus("ready-to-publish")).toBe("published");
    expect(normalizeStatus("research_interpretation")).toBe("published");
    expect(normalizeStatus("draft")).toBe("draft");
  });
});

describe("Framework families", () => {
  it("declares Thai and English labels for every family", () => {
    expect(FRAMEWORK_FAMILIES.length).toBeGreaterThanOrEqual(10);
    for (const family of FRAMEWORK_FAMILIES) {
      expect(family.labelTh.length).toBeGreaterThan(0);
      expect(family.labelEn.length).toBeGreaterThan(0);
      expect(frameworkFamilyById(family.id)?.labelTh).toBe(family.labelTh);
    }
  });

  it("maps every framework in the corpus with an explicit rule (no silent fallback)", () => {
    const frameworks = Array.from(
      new Set(
        compiled
          .filter((e) => e.framework)
          .map((e) => e.framework as string),
      ),
    );
    expect(frameworks.length).toBeGreaterThan(200);
    const unmapped = frameworks.filter((fw) => !hasExplicitFrameworkRule(fw));
    expect(unmapped).toEqual([]);
  });

  it("produces a declared family id for every framework", () => {
    const ids = new Set(FRAMEWORK_FAMILIES.map((f) => f.id as string));
    for (const entry of compiled) {
      if (!entry.framework) continue;
      const family = frameworkFamilyOf(entry.framework);
      expect(family, entry.framework).toBeDefined();
      expect(ids.has(family as string), entry.framework).toBe(true);
    }
  });
});

describe("Lexicon linking", () => {
  const index = buildLexiconIndex(lexiconExport.entries);

  it("normalizes punctuation, parentheses and case", () => {
    expect(normalizeLexiconKey("Dasein (German)")).toBe("dasein");
    expect(normalizeLexiconKey("Individualtion  Process")).toBe(normalizeLexiconKey("individualtionprocess"));
    expect(normalizeLexiconKey("Bad-Faith")).toBe("badfaith");
  });

  it("matches Thai, English and source terms to lexicon ids", () => {
    expect(findLexiconIds({ mainTerm: "Anatta" }, index)).toContain("lex_bud_anatta");
    expect(findLexiconIds({ thaiName: "อนัตตา" }, index)).toContain("lex_bud_anatta");
    expect(findLexiconIds({ originalTerm: "Bad Faith (English)" }, index)).toContain("lex_phi_bad_faith");
    expect(findLexiconIds({ mainTerm: "ไม่มีคำนี้ในพจนานุกรม" }, index)).toEqual([]);
  });
});

describe("Compiled corpus integrity", () => {
  it("keeps 591 unique published entries with valid difficulty values", () => {
    expect(compiled).toHaveLength(591);
    expect(new Set(compiled.map((e) => e.slug)).size).toBe(591);
    expect(compiled.every((e) => e.status === "published")).toBe(true);
    const validDifficulty = new Set(["beginner", "intermediate", "advanced", "source-note"]);
    for (const entry of compiled) {
      expect(entry.difficulty, entry.slug).toBeDefined();
      expect(validDifficulty.has(entry.difficulty as string), entry.slug).toBe(true);
    }
  });

  it("restores the previously misfiled Hornevian article to the published library", () => {
    const article = compiled.find((e) => e.slug === "enn-hornevian-social-styles");
    expect(article).toBeDefined();
    expect(article?.status).toBe("published");
  });

  it("has canonically sorted disciplines, primary discipline and family on every entry", () => {
    for (const entry of compiled) {
      const disciplines = entry.discipline ?? [];
      expect(disciplines.length, entry.slug).toBeGreaterThan(0);
      expect(disciplines).toEqual(sortDisciplines(disciplines));
      expect(entry.primaryDiscipline, entry.slug).toBeDefined();
      expect(disciplines.includes(entry.primaryDiscipline as string), entry.slug).toBe(true);
      expect(frameworkFamilyById(entry.frameworkFamily), entry.slug).toBeDefined();
    }
  });

  it("normalizes tags with no duplicates inside any entry", () => {
    for (const entry of compiled) {
      const tags = entry.tags ?? [];
      expect(new Set(tags.map((t) => t.toLowerCase())).size, entry.slug).toBe(tags.length);
      for (const tag of tags) {
        expect(tag, entry.slug).toBe(tag.trim().replace(/\s+/g, " "));
      }
    }
  });

  it("links publicLexiconIds only to real entries in the 50-term lexicon export", () => {
    const lexiconIds = new Set(lexiconExport.entries.map((t) => t.id));
    expect(lexiconIds.size).toBe(50);
    let linkedEntries = 0;
    let linkedConcepts = 0;
    for (const entry of compiled) {
      for (const id of entry.publicLexiconIds ?? []) {
        expect(lexiconIds.has(id), `${entry.slug} → ${id}`).toBe(true);
      }
      if ((entry.publicLexiconIds ?? []).length > 0) {
        linkedEntries++;
        if (entry.contentType === "concept") linkedConcepts++;
      }
    }
    expect(linkedEntries).toBeGreaterThanOrEqual(30);
    expect(linkedConcepts).toBeGreaterThanOrEqual(20);
  });

  it("preserves the internal lexiconIds namespace untouched", () => {
    const ids = new Set(compiled.flatMap((e) => e.lexiconIds ?? []));
    expect(ids.size).toBeGreaterThan(400);
  });
});

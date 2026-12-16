import { describe, expect, it } from "vitest";
import {
  CONTENT_TYPE_REGISTRY,
  DISCIPLINE_STRATUM,
  STRATA,
  stratumOfDiscipline,
} from "@/lib/content/taxonomy/registry";
import { validateEntryCuration, validateEntriesCuration } from "@/lib/content/taxonomy/curation";
import { buildLexicon, toLexiconEntry } from "@/lib/content/lexicon/store";
import { DISCIPLINES } from "@/lib/content/core/seeds/disciplines";
import type { ContentEntry } from "@/types/content";

const baseEntry = (over: Partial<ContentEntry>): ContentEntry =>
  ({
    id: "x",
    title: "Test",
    slug: "test",
    status: "published",
    contentType: "article",
    framework: "Analytical Psychology",
    difficulty: "beginner",
    tags: ["a", "b"],
    references: [{ sourceType: "primary-source", title: "CW 6" }],
    relatedConcepts: [],
    epistemicStatus: "established_knowledge",
    bodyMarkdown: "เนื้อหาปกติ [[ego]]",
    ...over,
  }) as ContentEntry;

describe("Taxonomy Registry (Bible Vol.02/03)", () => {
  it("covers all 17 content types with Thai label, group and icon", () => {
    const types = Object.values(CONTENT_TYPE_REGISTRY);
    expect(types).toHaveLength(17);
    for (const meta of types) {
      expect(meta.labelTh.length).toBeGreaterThan(0);
      expect(meta.iconName).toMatch(/Icon$/);
    }
    expect(CONTENT_TYPE_REGISTRY.concept.group).toBe("knowledge");
    expect(CONTENT_TYPE_REGISTRY.assessment.group).toBe("learning");
    expect(CONTENT_TYPE_REGISTRY.term.group).toBe("reference");
  });

  it("defines all 10 strata with core questions", () => {
    expect(STRATA).toHaveLength(10);
    STRATA.forEach((s, i) => {
      expect(s.index).toBe(i);
      expect(s.coreQuestion.length).toBeGreaterThan(10);
      expect(s.nameTh.length).toBeGreaterThan(0);
    });
  });

  it("every seed discipline maps to a stratum", () => {
    for (const d of DISCIPLINES) {
      expect(DISCIPLINE_STRATUM[d.key], d.key).toBeDefined();
      expect(stratumOfDiscipline(d.key)?.index).toBe(DISCIPLINE_STRATUM[d.key].primary);
    }
  });
});

describe("Curation Rules (Vol.01 governance)", () => {
  it("a complete entry passes with no errors", () => {
    const violations = validateEntryCuration(baseEntry({}), new Set(["test", "ego"]));
    expect(violations.filter((v) => v.severity === "error")).toEqual([]);
  });

  it("flags missing epistemic status, sources, domain, difficulty, tags as warnings", () => {
    const violations = validateEntryCuration(
      baseEntry({
        epistemicStatus: undefined,
        references: [],
        framework: undefined,
        difficulty: undefined,
        tags: ["only"],
      }),
    );
    const codes = violations.map((v) => v.code);
    expect(codes).toContain("GOV-EP01");
    expect(codes).toContain("GOV-SRC02");
    expect(codes).toContain("GOV-DOM03");
    expect(codes).toContain("GOV-DIFF05");
    expect(codes).toContain("GOV-TAG06");
  });

  it("broken wikilinks and dark-pattern language are errors", () => {
    const violations = validateEntryCuration(
      baseEntry({ bodyMarkdown: "ด่วน! เหลือเวลาจำกัด [[missing-slug]]" }),
      new Set(["ego"]),
    );
    const errors = violations.filter((v) => v.severity === "error");
    expect(errors.map((v) => v.code)).toEqual(expect.arrayContaining(["GOV-LINK04", "GOV-DARK07"]));
  });

  it("summary counts by code", () => {
    const summary = validateEntriesCuration([baseEntry({ epistemicStatus: undefined })]);
    expect(summary.warnings).toBeGreaterThan(0);
    expect(summary.byCode["GOV-EP01"]).toBe(1);
  });
});

describe("Lexicon Store (Vol.03 six layers)", () => {
  it("maps a concept entry to all 6 layers honestly (nulls where data missing)", () => {
    const lex = toLexiconEntry(
      baseEntry({
        contentType: "concept",
        title: "Projection",
        slug: "projection",
        thaiName: "การโยนออก",
        originalTerm: "projectio (Latin)",
        languageRoot: "Latin",
        references: [{ sourceType: "primary-source", title: "CW 6" }],
        relatedConcepts: [{ conceptSlug: "shadow", relationType: "related" }],
      }),
    );
    expect(lex.layer1Canonical).toMatchObject({ term: "Projection", thai: "การโยนออก" });
    expect(lex.layer2Etymology.originalTerm).toBe("projectio (Latin)");
    expect(lex.layer3Polysemy).toBeNull();
    expect(lex.layer4Collocations).toBeNull();
    expect(lex.layer5Epistemic.sources).toEqual(["CW 6"]);
    expect(lex.layer6Links.related).toEqual([{ slug: "shadow", relation: "related" }]);
    expect(lex.layer6Links.retrievalPrompt).toBeNull();
  });

  it("buildLexicon keeps only concept/term entries, sorted by slug", () => {
    const out = buildLexicon([
      baseEntry({ slug: "b-term", contentType: "term", title: "B" }),
      baseEntry({ slug: "a-article", contentType: "article", title: "A" }),
      baseEntry({ slug: "a-concept", contentType: "concept", title: "C" }),
    ]);
    expect(out.map((e) => e.slug)).toEqual(["a-concept", "b-term"]);
  });
});

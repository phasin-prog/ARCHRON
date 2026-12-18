import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  auditContentHealth,
  type AuditableEntry,
} from "@/lib/content/taxonomy/health";
import { normalizeRelationType } from "@/lib/content/taxonomy/canonical";

const readJson = <T,>(rel: string): T =>
  JSON.parse(fs.readFileSync(path.join(process.cwd(), rel), "utf8")) as T;

const compiled = readJson<AuditableEntry[]>("content/web-content/compiled-entries.json");
const lexicon = readJson<{ entries: Array<{ id: string }> }>(
  "content/lexicon/lexicon_web_export.json",
);

const knownSlugs = new Set(compiled.map((e) => e.slug as string));
const publicLexiconIds = new Set(lexicon.entries.map((t) => t.id));

const baseEntry = (over: Partial<AuditableEntry> = {}): AuditableEntry => ({
  id: "x",
  slug: "x",
  title: "X",
  status: "published",
  contentType: "concept",
  epistemicStatus: "established_knowledge",
  difficulty: "beginner",
  discipline: ["philosophy"],
  primaryDiscipline: "philosophy",
  framework: "Stoicism & Nietzschean Affirmation",
  frameworkFamily: "ethics-existential",
  tags: ["stoicism", "ethics"],
  bodyMarkdown: "เนื้อหา",
  shortDescription: "คำอธิบาย",
  references: [{ title: "ref" }],
  relatedConcepts: [{ conceptSlug: "x", relationType: "related", reason: "เหตุผล" }],
  publicLexiconIds: [],
  ...over,
});

describe("Content health gate", () => {
  it("passes on the real compiled corpus (591 entries) with zero errors and warnings", () => {
    const report = auditContentHealth(compiled, {
      knownSlugs,
      publicLexiconIds,
      requirePublished: true,
    });
    expect(report.checked).toBe(591);
    expect(report.errors, JSON.stringify(report.issues.slice(0, 5))).toBe(0);
    expect(report.warnings, JSON.stringify(report.issues.slice(0, 5))).toBe(0);
    expect(report.ok).toBe(true);
  });

  it("requires every relatedConcept relationType to be one of the 7 canonical types", () => {
    const types = new Set(compiled.flatMap((e) => (e.relatedConcepts ?? []).map((r) => r.relationType)));
    expect([...types].sort()).toEqual(
      ["contrasts-with", "influenced-by", "part-of", "prerequisite", "related", "source-of", "used-in"].sort(),
    );
  });

  it("flags malformed status, difficulty, epistemic status, identity and body", () => {
    const report = auditContentHealth([
      baseEntry({
        id: "",
        slug: "",
        title: "",
        status: "research_interpretation",
        difficulty: "foundational",
        epistemicStatus: "philosophical_argument",
        bodyMarkdown: "",
      }),
    ]);
    const codes = report.issues.map((i) => i.code);
    expect(report.ok).toBe(false);
    expect(codes).toEqual(
      expect.arrayContaining([
        "CH-IDENTITY",
        "CH-STATUS",
        "CH-DIFFICULTY-INVALID",
        "CH-EPISTEMIC-INVALID",
        "CH-BODY-MISSING",
      ]),
    );
  });

  it("flags duplicate slug/id and non-canonical discipline order or unknown disciplines", () => {
    const report = auditContentHealth([
      baseEntry({ id: "same", slug: "dup", discipline: ["philosophy", "psychology"], primaryDiscipline: "psychology" }),
      baseEntry({ id: "same", slug: "dup", discipline: ["astrology"], primaryDiscipline: "psychology" }),
    ]);
    const codes = report.issues.map((i) => i.code);
    expect(codes).toEqual(
      expect.arrayContaining([
        "CH-DUPLICATE",
        "CH-DISCIPLINE-ORDER",
        "CH-DISCIPLINE-UNKNOWN",
        "CH-PRIMARY-DISCIPLINE",
      ]),
    );
  });

  it("flags tag formatting issues and non-standard framework family", () => {
    const report = auditContentHealth([
      baseEntry({ tags: ["Stoicism", "stoicism"], frameworkFamily: undefined }),
    ]);
    const codes = report.issues.map((i) => i.code);
    expect(codes).toEqual(expect.arrayContaining(["CH-TAGS-NOT-NORMALIZED", "CH-FRAMEWORK-FAMILY"]));
  });

  it("flags dangling relations, invalid relation types, missing reasons, and unknown lexicon ids", () => {
    const report = auditContentHealth(
      [
        baseEntry({
          relatedConcepts: [
            { conceptSlug: "does-not-exist", relationType: "supports" },
            { conceptSlug: "x", relationType: "related", reason: "" },
          ],
          publicLexiconIds: ["lex_not_real"],
        }),
      ],
      { knownSlugs: new Set(["x"]), publicLexiconIds: new Set(["lex_ok"]) },
    );
    const codes = report.issues.map((i) => i.code);
    expect(codes).toEqual(
      expect.arrayContaining([
        "CH-RELATION-DANGLING",
        "CH-RELATION-TYPE",
        "CH-RELATION-REASON",
        "CH-LEXICON-UNKNOWN",
      ]),
    );
  });

  it("warns (not errors) on missing optional metadata", () => {
    const report = auditContentHealth([
      baseEntry({
        difficulty: undefined,
        epistemicStatus: undefined,
        references: [],
        tags: ["only-one"],
      }),
    ]);
    expect(report.ok).toBe(true);
    expect(report.errors).toBe(0);
    const codes = report.issues.map((i) => i.code);
    expect(codes).toEqual(
      expect.arrayContaining([
        "CH-DIFFICULTY-MISSING",
        "CH-EPISTEMIC-MISSING",
        "CH-REFERENCES-EMPTY",
        "CH-TAGS-TOO-FEW",
      ]),
    );
  });
});

describe("Relation type normalization", () => {
  it("keeps canonical values and maps non-canonical aliases deterministically", () => {
    expect(normalizeRelationType("related")).toBe("related");
    expect(normalizeRelationType("contrasts-with")).toBe("contrasts-with");
    expect(normalizeRelationType("contrasts")).toBe("contrasts-with");
    expect(normalizeRelationType("component-of")).toBe("part-of");
    expect(normalizeRelationType("builds-on")).toBe("influenced-by");
    expect(normalizeRelationType("explored-in")).toBe("used-in");
    expect(normalizeRelationType("some-unknown-relation")).toBe("related");
    expect(normalizeRelationType(undefined)).toBe("related");
  });
});

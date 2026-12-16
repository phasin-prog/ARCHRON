import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  contrastRatio,
  DOMAIN_ACCENTS_OKLCH,
  parseColorToRgb,
  READING_THEMES,
  validateReadingThemeContrast,
} from "@/design-system";
import { segmentThai, buildBM25Index, bm25Search } from "@/lib/search/thai-tokenize";
import {
  retrievability,
  fsrsIntervalDays,
  initialStability,
  nextStability,
} from "@/lib/learning/fsrs";
import {
  estimateThetaEAP,
  fisherInformation,
  selectNextItem,
} from "@/lib/psychometrics/irt-eap";

const ROOT = process.cwd();

describe("Bible Vol.06 - OKLCH themes + 36-pair contrast gate", () => {
  it("parses oklch() and lands near the original hex paper", () => {
    const rgb = parseColorToRgb("oklch(0.971 0.008 90)");
    expect(rgb.r).toBeGreaterThanOrEqual(240);
    expect(rgb.r).toBeLessThanOrEqual(252);
    expect(rgb.g).toBeGreaterThanOrEqual(238);
    expect(parseColorToRgb("#F7F6F2")).toEqual({ r: 247, g: 246, b: 242 });
  });

  it("all 4 reading themes pass WCAG AA normal for text/muted/accent", () => {
    const report = validateReadingThemeContrast();
    for (const id of Object.keys(READING_THEMES) as Array<keyof typeof READING_THEMES>) {
      expect(report[id].passesAA, id).toBe(true);
    }
  });

  it("9 domain accents pass UI/large contrast (>=3.0) on paper and dark themes (36-pair gate)", () => {
    const accents = Object.entries(DOMAIN_ACCENTS_OKLCH);
    expect(accents).toHaveLength(9);
    for (const [name, accent] of accents) {
      expect(contrastRatio(accent, READING_THEMES.paper.bg), `${name} on paper`).toBeGreaterThanOrEqual(3.0);
      expect(contrastRatio(accent, READING_THEMES.dark.bg), `${name} on dark`).toBeGreaterThanOrEqual(3.0);
      expect(contrastRatio(accent, READING_THEMES.sepia.bg), `${name} on sepia`).toBeGreaterThanOrEqual(3.0);
      expect(contrastRatio(accent, READING_THEMES.white.bg), `${name} on white`).toBeGreaterThanOrEqual(3.0);
    }
  });
});

describe("Bible Vol.03/Vol.09 - Thai segmenter + BM25 gate", () => {
  it("segments continuous Thai academic text with Intl.Segmenter('th')", () => {
    const tokens = segmentThai("การโยนออกทางจิตเป็นกลไกป้องกันตัว");
    expect(tokens).toContain("โยน");
    expect(tokens).toContain("ป้องกัน");
  });

  it("BM25 ranks the matching document first for a Thai query", () => {
    const index = buildBM25Index([
      { id: "a", title: "การโยนออก", text: "กลไกป้องกันตัว projection ฉายความรู้สึกของตนออกไป" },
      { id: "b", title: "อีโก้", text: "ศูนย์กลางของจิตสำนึกและความรู้สึกตัวตน" },
      { id: "c", title: "เงา", text: "ส่วนที่อัตตาปฏิเสธและกดทับไว้" },
    ]);
    const hits = bm25Search(index, "การโยนออก กลไกป้องกันตัว");
    expect(hits[0]?.id).toBe("a");
  });
});

describe("Bible Vol.04 - FSRS math gate", () => {
  it("retrievability: R(0)=1, R(S)=0.9 at target", () => {
    expect(retrievability(0, 5)).toBe(1);
    expect(retrievability(5, 5)).toBeCloseTo(0.9, 6);
    expect(retrievability(20, 5)).toBeLessThan(retrievability(5, 5));
  });

  it("interval at 90% retention equals stability (9S(1/0.9-1) = S)", () => {
    expect(fsrsIntervalDays(10, 0.9)).toBe(10);
    expect(fsrsIntervalDays(3, 0.9)).toBe(3);
  });

  it("stability growth is monotonic by grade: easy > good > hard > again", () => {
    const S = 5;
    const t = 5;
    expect(nextStability(S, t, "easy")).toBeGreaterThan(nextStability(S, t, "good"));
    expect(nextStability(S, t, "good")).toBeGreaterThan(nextStability(S, t, "hard"));
    expect(nextStability(S, t, "hard")).toBeGreaterThan(nextStability(S, t, "again"));
    expect(initialStability("easy")).toBeGreaterThan(initialStability("again"));
  });
});

describe("Bible Vol.05 - IRT/EAP math gate", () => {
  it("all-correct on easy items estimates theta > 0 with SE in (0,1)", () => {
    const est = estimateThetaEAP([
      { a: 1, b: -1, correct: true },
      { a: 1.2, b: -0.5, correct: true },
      { a: 0.8, b: 0, correct: true },
    ]);
    expect(est.theta).toBeGreaterThan(0);
    expect(est.se).toBeGreaterThan(0);
    expect(est.se).toBeLessThanOrEqual(1);
  });

  it("all-wrong estimates theta < 0; more items shrink SE", () => {
    const few = estimateThetaEAP([{ a: 1, b: 0, correct: false }]);
    const many = estimateThetaEAP(
      Array.from({ length: 12 }, () => ({ a: 1, b: 0, correct: false })),
    );
    expect(few.theta).toBeLessThan(0);
    expect(many.theta).toBeLessThan(few.theta);
    expect(many.se).toBeLessThan(few.se);
  });

  it("Fisher information peaks at theta=b and CAT picks the nearest item", () => {
    expect(fisherInformation(1.5, 0.7, 0.7)).toBeGreaterThan(fisherInformation(1.5, 0.7, 2.5));
    const pick = selectNextItem(
      [
        { id: "far", a: 1, b: -2.5 },
        { id: "near", a: 1, b: 0.1 },
        { id: "done", a: 2, b: 0 },
      ],
      new Set(["done"]),
      0,
    );
    expect(pick?.id).toBe("near");
  });

  it("empty responses fall back to prior (theta=0, SE=1) - honest uncertainty", () => {
    expect(estimateThetaEAP([])).toEqual({ theta: 0, se: 1 });
  });
});

describe("Bible Vol.08/Vol.09 - build-knowledge artifacts + offline SW", () => {
  it("compiler artifacts exist with the required structure", () => {
    const readJson = (rel: string) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8")) as Record<string, unknown>;
    const graph = readJson("public/data/graph.json") as { nodes: Array<{ slug: string }>; edges: Array<{ from: string; to: string }> };
    const slugs = new Set(graph.nodes.map((n) => n.slug));
    expect(graph.nodes.length).toBeGreaterThan(0);
    for (const e of graph.edges) {
      expect(slugs.has(e.from)).toBe(true);
    }
    const lex = readJson("public/data/lexicon.json") as { entries: Array<Record<string, unknown>> };
    expect(lex.entries.length).toBeGreaterThan(0);
    for (const layer of ["layer1Canonical", "layer2Etymology", "layer3Polysemy", "layer4Collocations", "layer5Epistemic", "layer6Links"]) {
      expect(lex.entries[0], layer).toHaveProperty(layer);
    }
    const search = readJson("public/data/search-index.json") as { docs: Array<{ tokens: string[] }> };
    expect(search.docs.length).toBeGreaterThan(0);
    expect(search.docs.some((d) => d.tokens.length > 0)).toBe(true);
  });

  it("service worker caches app shell and is registered production-only from layout", () => {
    const sw = fs.readFileSync(path.join(ROOT, "public/sw.js"), "utf8");
    expect(sw).toContain("archron");
    expect(sw).toContain("caches.open");
    const reg = fs.readFileSync(path.join(ROOT, "src/components/service-worker-register.tsx"), "utf8");
    expect(reg).toContain('process.env.NODE_ENV !== "production"');
    expect(fs.readFileSync(path.join(ROOT, "src/app/layout.tsx"), "utf8")).toContain("<ServiceWorkerRegister />");
  });
});

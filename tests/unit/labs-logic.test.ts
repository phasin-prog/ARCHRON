import { describe, expect, it } from "vitest";
import { findShortestPath } from "@/lib/content/graph-path";
import { summarizeCalibration, calibrationVerdict } from "@/lib/learning/calibration";
import { scoreForcedChoice } from "@/components/labs/forced-choice-compass";

describe("Bridge-Finder shortest path (Vol.04/07)", () => {
  const edges = [
    { from: "ego", to: "self" },
    { from: "self", to: "shadow" },
    { from: "shadow", to: "persona" },
    { from: "ego", to: "persona" },
  ];

  it("finds the direct edge first", () => {
    expect(findShortestPath(edges, "ego", "persona")).toEqual(["ego", "persona"]);
  });

  it("finds indirect path through intermediates", () => {
    expect(findShortestPath(edges, "ego", "shadow")).toEqual(["ego", "self", "shadow"]);
  });

  it("returns null when disconnected, [self] when same node", () => {
    expect(findShortestPath(edges, "ego", "isolated")).toBeNull();
    expect(findShortestPath(edges, "ego", "ego")).toEqual(["ego"]);
  });
});

describe("Calibration Mirror summary (Vol.04 §3)", () => {
  it("computes accuracy, mean confidence and bias", () => {
    const s = summarizeCalibration([
      { topic: "a", confidence: 90, correct: true, at: "2026-01-01T00:00:00Z" },
      { topic: "a", confidence: 80, correct: false, at: "2026-01-01T00:00:00Z" },
      { topic: "b", confidence: 60, correct: true, at: "2026-01-01T00:00:00Z" },
      { topic: "b", confidence: 95, correct: false, at: "2026-01-01T00:00:00Z" },
    ]);
    expect(s.count).toBe(4);
    expect(s.accuracy).toBeCloseTo(0.5, 6);
    expect(s.meanConfidence).toBeCloseTo(81.25, 6);
    expect(s.bias).toBeCloseTo(31.25, 6);
    expect(calibrationVerdict(s)).toContain("Overconfidence");
  });

  it("empty history is honest (no fake verdict)", () => {
    const s = summarizeCalibration([]);
    expect(s.count).toBe(0);
    expect(calibrationVerdict(s)).toContain("เล่น Prediction Lock");
  });
});

describe("Forced-Choice scoring (Vol.05 TIRT-lite)", () => {
  it("most-chosen dimension scores higher theta than least-chosen", () => {
    const choices = Array.from({ length: 12 }, () =>
      (Math.random() >= 0 ? { most: "autonomy" as const, least: "mastery" as const } : null) as unknown as {
        most: "autonomy" | "connection" | "mastery";
        least: "autonomy" | "connection" | "mastery";
      },
    );
    const scores = scoreForcedChoice(choices);
    const byDim = Object.fromEntries(scores.map((s) => [s.dim, s]));
    expect(byDim.autonomy.theta).toBeGreaterThan(byDim.mastery.theta);
    expect(byDim.autonomy.se).toBeGreaterThan(0);
    expect(byDim.autonomy.se).toBeLessThanOrEqual(1);
  });

  it("balanced choices keep thetas near the prior centre", () => {
    const cycle = [
      { most: "autonomy" as const, least: "connection" as const },
      { most: "connection" as const, least: "mastery" as const },
      { most: "mastery" as const, least: "autonomy" as const },
    ];
    const choices = Array.from({ length: 12 }, (_, i) => cycle[i % 3]);
    for (const s of scoreForcedChoice(choices)) {
      expect(Math.abs(s.theta)).toBeLessThan(1.5);
    }
  });
});

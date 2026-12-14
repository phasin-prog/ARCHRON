import { describe, it, expect } from "vitest";
import {
  getAllDisciplines,
  getPublishedCourses,
  getPublishedLearningPaths,
  getPublishedLibraryEntries,
  validateStaticContent,
} from "@/lib/content/core/loader";

describe("PRD Static Content Loader & Validation", () => {
  it("validates all static entries, learning paths, and courses with zero errors", () => {
    const report = validateStaticContent();
    expect(report.errors).toEqual([]);
    expect(report.validCount).toBeGreaterThan(0);
  });

  it("returns only published entries and never leaks drafts or archived items", () => {
    const items = getPublishedLibraryEntries();
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((e) => e.status === "published")).toBe(true);
  });

  it("provides all 9 PRD disciplines", () => {
    const disciplines = getAllDisciplines();
    expect(disciplines).toHaveLength(9);
    const slugs = disciplines.map((d) => d.slug);
    expect(slugs).toContain("psychology");
    expect(slugs).toContain("philosophy");
    expect(slugs).toContain("logic");
    expect(slugs).toContain("theology");
  });

  it("loads published learning paths and courses", () => {
    expect(getPublishedLearningPaths().length).toBeGreaterThan(0);
    expect(getPublishedCourses().length).toBeGreaterThan(0);
  });
});

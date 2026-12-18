import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  EXPLORE_LINKS,
  PRIMARY_HUBS,
  PROJECT_LINKS,
} from "@/lib/navigation/site-map";
import sitemap from "@/app/sitemap";

const APP_DIR = path.join(process.cwd(), "src", "app");

function walkPages(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkPages(full));
    else if (/^page\.(tsx|mdx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

function routeOf(file: string): string {
  const rel = path.relative(APP_DIR, file).replace(/\\/g, "/");
  const route = "/" + rel.replace(/\/?page\.(tsx|mdx)$/, "").replace(/^page\.(tsx|mdx)$/, "");
  return route === "/" ? "/" : route.replace(/\/$/, "");
}

const pageFiles = walkPages(APP_DIR);
const redirectRoutes = new Set(
  pageFiles
    .filter((file) => /redirect\(\s*["']/.test(fs.readFileSync(file, "utf8")))
    .map(routeOf),
);
const realRoutes = new Set(pageFiles.map(routeOf).filter((route) => !redirectRoutes.has(route)));

describe("Site navigation map (single source of truth)", () => {
  it("has exactly 6 primary hubs with unique hrefs", () => {
    expect(PRIMARY_HUBS).toHaveLength(6);
    expect(new Set(PRIMARY_HUBS.map((h) => h.href)).size).toBe(6);
    for (const hub of PRIMARY_HUBS) {
      expect(hub.label.length).toBeGreaterThan(0);
      expect(hub.description.length).toBeGreaterThan(0);
    }
  });

  it("every navigation destination is a real page, not a redirect", () => {
    const allLinks = [...PRIMARY_HUBS, ...EXPLORE_LINKS, ...PROJECT_LINKS];
    for (const link of allLinks) {
      expect(redirectRoutes.has(link.href), `${link.href} is a redirect`).toBe(false);
      expect(realRoutes.has(link.href), `${link.href} should be a real page`).toBe(true);
    }
  });

  it("has no duplicate destinations across the three groups", () => {
    const hrefs = [...PRIMARY_HUBS, ...EXPLORE_LINKS, ...PROJECT_LINKS].map((l) => l.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it("restores /disciplines and /learning as real index pages", () => {
    expect(realRoutes.has("/disciplines")).toBe(true);
    expect(realRoutes.has("/learning")).toBe(true);
    expect(redirectRoutes.has("/disciplines")).toBe(false);
    expect(redirectRoutes.has("/learning")).toBe(false);
  });
});

describe("Sitemap canonical coverage", () => {
  it("lists canonical hubs and new hub pages, and never lists redirect routes", async () => {
    const entries = await sitemap();
    const paths = entries.map((entry) => new URL(entry.url).pathname);

    for (const expected of [
      "/",
      "/library",
      "/lexicon",
      "/constellation",
      "/labs",
      "/thinkers",
      "/vault",
      "/schools",
      "/disciplines",
      "/learning",
      "/learning/flashcards",
      "/about",
      "/faq",
      "/manifesto",
      "/support",
    ]) {
      expect(paths, expected).toContain(expected);
    }

    for (const redirectRoute of redirectRoutes) {
      expect(paths, `${redirectRoute} is a redirect and must not be in sitemap`).not.toContain(redirectRoute);
    }

    // detail routes
    expect(paths).toContain("/disciplines/psychology");
    expect(paths).toContain("/learning/paths/foundations-of-human-psyche");
    expect(paths).toContain("/learning/courses/analytical-psychology-101");
    expect(paths).toContain("/learning/lessons/psyche-and-ego");
    expect(paths.some((p) => p.startsWith("/schools/"))).toBe(true);
  });

  it("every static sitemap path corresponds to a real page or dynamic detail route", async () => {
    const entries = await sitemap();
    const paths = entries.map((entry) => new URL(entry.url).pathname);
    const dynamicPrefixes = [
      "/articles/",
      "/concepts/",
      "/thinkers/",
      "/books/",
      "/disciplines/",
      "/schools/",
      "/learning/paths/",
      "/learning/courses/",
      "/learning/lessons/",
      "/reading-sets/",
      "/themes/",
    ];
    for (const p of paths) {
      if (realRoutes.has(p)) continue;
      const isDynamic = dynamicPrefixes.some((prefix) => p.startsWith(prefix) && p.length > prefix.length);
      expect(isDynamic, `${p} should map to a real page or dynamic detail route`).toBe(true);
    }
  });
});

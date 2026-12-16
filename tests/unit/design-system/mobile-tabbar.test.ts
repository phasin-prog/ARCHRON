import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("Mobile Bottom Tab Bar system (Tabbar + ReadingMobileBar + PWA)", () => {
  it("layout mounts Tabbar and sets viewportFit=cover + themeColor + manifest", () => {
    const layout = read("src/app/layout.tsx");
    expect(layout).toContain('import { Tabbar } from "@/components/tabbar"');
    expect(layout).toContain("<Tabbar />");
    expect(layout).toContain('viewportFit: "cover"');
    expect(layout).toContain("themeColor:");
    expect(layout).toContain('manifest: "/manifest.webmanifest"');
  });

  it("manifest.webmanifest is valid JSON with standalone display + paper theme", () => {
    const manifest = JSON.parse(read("public/manifest.webmanifest")) as {
      display?: string;
      theme_color?: string;
      background_color?: string;
      start_url?: string;
      icons?: Array<{ src?: string }>;
    };
    expect(manifest.display).toBe("standalone");
    expect(manifest.theme_color).toBe("#F7F6F2");
    expect(manifest.background_color).toBe("#F7F6F2");
    expect(manifest.start_url).toBe("/");
    expect(manifest.icons?.[0]?.src).toBe("/archron-logo.jpg");
  });

  it("tabbar: 5 destinations, aria-current, active indicator (not color alone), safe-area, ≥52px targets", () => {
    const tabbar = read("src/components/tabbar.tsx");
    expect(tabbar.match(/href: "\//g)?.length).toBe(5);
    expect(tabbar).toContain('aria-current={active ? "page" : undefined}');
    // indicator bar element (position cue in addition to color)
    expect(tabbar).toContain("absolute inset-x-4 top-0 h-0.5");
    expect(tabbar).toContain("env(safe-area-inset-bottom");
    expect(tabbar).toContain("min-h-[52px]");
    // token colors only, no legacy palette utilities
    expect(tabbar).toContain("bg-[var(--color-white)]");
    expect(tabbar).not.toContain("bg-white");
    expect(tabbar).not.toContain("border-accent");
    // hidden where another bottom bar owns the slot
    expect(tabbar).toContain('READING_DETAIL_RE = /^\\/(articles|concepts|books)\\/[^/]+$/');
    expect(tabbar).toContain('pathname.startsWith("/studio")');
    // re-tap active scrolls top, reduced-motion aware
    expect(tabbar).toContain("prefers-reduced-motion");
  });

  it("reading page mounts ReadingMobileBar; suite pill is raised above it on mobile", () => {
    const page = read("src/components/reading/reading-page.tsx");
    expect(page).toContain("ReadingMobileBar");
    expect(page).toContain("<ReadingMobileBar slug={entry.slug} />");

    const suite = read("src/components/reading/reading-experience-suite.tsx");
    expect(suite).toContain("bottom-[calc(64px+env(safe-area-inset-bottom,0px))]");
    expect(suite).toContain("lg:bottom-4");
    expect(suite).toContain("lg:bottom-16");

    const bar = read("src/components/reading/reading-mobile-bar.tsx");
    expect(bar).toContain('role="toolbar"');
    expect(bar).toContain("min-h-[44px]");
    expect(bar).not.toContain("bottom-[56px]");
  });
});

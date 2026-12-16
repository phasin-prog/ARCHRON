import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("PRD gap-fills (SEO/UX/mobile/performance contracts)", () => {
  it("layout sets metadataBase (PRD §20, kills build warning)", () => {
    expect(read("src/app/layout.tsx")).toContain("metadataBase: new URL(");
  });

  it("globals clips horizontal overflow (Bible §12) - articles decorative -inset overflow fix", () => {
    const css = read("src/app/globals.css");
    expect(css).toMatch(/html,\s*body\s*\{[^}]*overflow-x:\s*clip;/);
  });

  it("globals defines Mobile Snappy Mode durations below desktop (PRD §17)", () => {
    const css = read("src/app/globals.css");
    expect(css).toContain("@media (max-width: 1023px)");
    expect(css).toMatch(/--duration-slow:\s*150ms;/);
    expect(css).toContain("Mobile Snappy Mode");
  });

  it("no default Tailwind leading utilities remain in tsx (leading-ds-* only)", () => {
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith(".tsx")) {
          if (/leading-(tight|snug|relaxed|loose|none)\b/.test(fs.readFileSync(full, "utf8"))) {
            offenders.push(path.relative(ROOT, full));
          }
        }
      }
    };
    walk(path.join(ROOT, "src"));
    expect(offenders).toEqual([]);
  });

  it("comments are wired into the reading page behind a null-fallback gate (PRD §07)", () => {
    const page = read("src/components/reading/reading-page.tsx");
    expect(page).toContain("<CommentSectionGate section={section} slug={entry.slug} />");
    const gate = read("src/components/reading/comment-section-gate.tsx");
    expect(gate).toContain("getDerivedStateFromError");
    expect(gate).toContain("return null");
  });

  it("/vault hub exists and mounts Academic Seals section (PRD §14 + 6-Hub consolidation)", () => {
    const page = read("src/components/vault/sovereign-vault.tsx");
    expect(page).toContain("<SealProfileSection />");
    expect(read("src/app/vault/page.tsx")).toContain("ตู้นิรภัยความรู้ส่วนตัว");
  });

  it("exactly one reading progress bar exists (Bible §9.3): ReadingProgress bronze scaleX, ScrollProgressBar deleted", () => {
    const page = read("src/components/reading/reading-page.tsx");
    expect(page).not.toContain("ScrollProgressBar");
    expect(fs.existsSync(path.join(ROOT, "src/components/reading/scroll-progress-bar.tsx"))).toBe(false);
    const bar = read("src/components/reading/reading-progress.tsx");
    expect(bar).toContain("bg-[var(--color-bronze)]");
    expect(bar).toContain("scaleX(");
    expect(bar).not.toContain("lg:hidden");
  });

  it("micro-haptics helper exists and is wired to tab/bookmark/copy feedback (guarded, never throws)", () => {
    const helper = read("src/lib/mobile/feedback.ts");
    expect(helper).toContain("navigator.vibrate");
    expect(read("src/components/tabbar.tsx")).toContain("haptic(8)");
    expect(read("src/components/reading/reading-dock.tsx")).toContain("haptic(12)");
    expect(read("src/components/reading/reading-experience-suite.tsx")).toContain("haptic(10)");
  });

  it("PWA install prompt + offline banner are mounted from layout and mobile-only", () => {
    const layout = read("src/app/layout.tsx");
    expect(layout).toContain("<PwaInstallPrompt />");
    expect(layout).toContain("<OfflineBanner />");
    const prompt = read("src/components/pwa-install-prompt.tsx");
    expect(prompt).toContain("beforeinstallprompt");
    expect(prompt).toContain("archron:pwa-install-dismissed");
    expect(prompt).toContain("lg:hidden");
    const banner = read("src/components/offline-banner.tsx");
    expect(banner).toContain('addEventListener("offline"');
    expect(banner).toContain("pointer-events-none");
  });

  it("quick-open also opens with / outside form fields", () => {
    const qo = read("src/components/quick-open.tsx");
    expect(qo).toContain('e.key === "/"');
    expect(qo).toContain("isContentEditable");
  });

  it("list pages use summary payloads (no bodyMarkdown in RSC) with bodyLength preserved", () => {
    const src = read("src/lib/content/publishing/public-source.ts");
    expect(src).toContain("export const getPublicEntrySummaries");
    expect(src).toContain("bodyLength: e.bodyMarkdown?.length ?? 0");
    expect(read("src/app/sitemap.ts")).toContain("getPublicEntrySummaries");
    const card = read("src/components/articles/articles-browser.tsx");
    expect(card).toContain("entry.bodyLength");
  });

  it("brand mark serves the 6KB SVG, not the 901KB PNG", () => {
    const icons = read("src/components/icons.tsx");
    expect(icons).toContain('src="/spiral-of-becoming.svg"');
    expect(icons).not.toContain('src="/spiral_of_becoming_logo.png"');
    const cfg = read("next.config.mjs");
    expect(cfg).toContain("spiral-of-becoming.svg|archron-logo.jpg");
  });

  it("secondary fonts are not preloaded; footer has no Supabase telemetry or engineering jargon", () => {
    const layout = read("src/app/layout.tsx");
    expect(layout.match(/preload: false/g)?.length).toBeGreaterThanOrEqual(2);
    const footer = read("src/components/site-footer.tsx");
    expect(footer).not.toContain("Zero-API");
    expect(footer).not.toContain("supabase");
  });

  it("support CTA in reading page is a small, non-pressuring card (no big heading/gradient button)", () => {
    const page = read("src/components/reading/reading-page.tsx");
    expect(page).toContain("การ์ดเล็ก เชิญเบา ๆ ไม่กดดัน");
    expect(page).not.toContain("bg-gradient-to-br from-accent");
    expect(page).not.toContain("สนับสนุนคลังความรู้ที่คุณกำลังอ่าน");
  });

  it("404 is the playful Gestalt page (owner directive) - new copy present, old copy gone", () => {
    expect(fs.existsSync(path.join(ROOT, "src/app/not-found.tsx"))).toBe(true);
    const nf = read("src/app/not-found.tsx");
    expect(nf).toContain("หน้านี้ไม่มีอะไร");
    expect(nf).toContain("แต่มีอะไรให้กดเล่นอยู่นะ");
    expect(nf).toContain("NotFoundPlayground");
    const play = read("src/components/not-found-playground.tsx");
    expect(play).toContain("Similarity");
    expect(play).toContain("Figure-Ground");
    expect(play).toContain("Continuity");
    expect(play).toContain("Proximity");
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(tsx|ts|css)$/.test(entry.name)) {
          const text = fs.readFileSync(full, "utf8");
          if (text.includes("หน้านี้อาจถูกย้าย") || text.includes("ไม่พบหน้าที่ต้องการ")) {
            offenders.push(path.relative(ROOT, full));
          }
        }
      }
    };
    walk(path.join(ROOT, "src"));
    expect(offenders).toEqual([]);
  });

  it("reading toolbar bar is hidden by default and toggled by the Aa button (owner directive)", () => {
    const suite = read("src/components/reading/reading-experience-suite.tsx");
    expect(suite).toContain("const [barOpen, setBarOpen] = useState(false)");
    expect(suite).toContain('aria-label="แสดงแถบเครื่องมือการอ่าน"');
    expect(suite).toContain('aria-label="ซ่อนแถบเครื่องมือการอ่าน"');
    expect(suite).toContain('aria-expanded={barOpen}');
    // panels only render while the bar is open
    expect(suite).toContain('barOpen && openPanel === "settings"');
    expect(suite).toContain('barOpen && openPanel === "notes"');
    expect(suite).toContain('barOpen && openPanel === "tts"');
  });

  it("Study Mode exists: pref + settings toggle + references highlight rule", () => {
    expect(read("src/lib/persistence/preferences.ts")).toContain("studyMode: boolean");
    const suite = read("src/components/reading/reading-experience-suite.tsx");
    expect(suite).toContain('dataset.studyMode');
    expect(suite).toContain("Study Mode (เน้นแหล่งอ้างอิง)");
    const css = read("src/app/globals.css");
    expect(css).toContain('[data-study-mode="on"] #reading-references');
    expect(read("src/components/reading/reading-page.tsx")).toContain('id="reading-references"');
  });

  it("global search is instant (debounced) not submit-only", () => {
    const hooks = read("src/features/search/hooks.ts");
    expect(hooks).toContain("setTimeout(() => setSearchQuery(query), 200)");
  });

  it("skeleton bars no longer use fixed w-96/w-80 that overflow at 320px", () => {
    const skel = read("src/components/skeleton.tsx");
    expect(skel).not.toMatch(/(?:^|[\s"'])w-96(?:[\s"']|$)/m);
    expect(skel).not.toMatch(/(?:^|[\s"'])w-80(?:[\s"']|$)/m);
  });
});

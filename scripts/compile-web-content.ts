/**
 * Compiles all 220 Markdown chapters (series_*) AND all 371 concept pages (concepts/)
 * in content/web-content/ into content/web-content/compiled-entries.json (591 entries total).
 * Also emits public/data/psychometrics/retrieval-bank.json from embedded socraticPrompt & retrievalCue
 * and cleans any em/en dashes (U+2014 / U+2013) in-place to honor Editorial Hygiene.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { normalizeDisciplines, getCurriculumSeriesMeta } from "../src/lib/content/core/curriculum-series.ts";
import {
  frameworkFamilyOf,
  normalizeDifficulty,
  normalizeRelationType,
  normalizeStatus,
  normalizeTags,
  sortDisciplines,
} from "../src/lib/content/taxonomy/canonical.ts";
import {
  buildLexiconIndex,
  findLexiconIds,
  type LexiconTermLike,
} from "../src/lib/content/taxonomy/lexicon-links.ts";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const WEB_CONTENT_DIR = path.join(ROOT, "content", "web-content");

function loadLexiconIndex() {
  const lexiconPath = path.join(ROOT, "content", "lexicon", "lexicon_web_export.json");
  if (!fs.existsSync(lexiconPath)) return buildLexiconIndex([]);
  const raw = JSON.parse(fs.readFileSync(lexiconPath, "utf8")) as { entries?: LexiconTermLike[] };
  return buildLexiconIndex(raw.entries ?? []);
}

const LEXICON_INDEX = loadLexiconIndex();

function cleanDashes(text: string): string {
  return text
    .replace(/ \u2014 ARCHRON/g, " | ARCHRON")
    .replace(/ [\u2014\u2013] /g, " - ")
    .replace(/[\u2014\u2013]/g, "-");
}

function unquote(val: string): string {
  const s = val.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1).replace(/\\"/g, '"').replace(/\\n/g, "\n");
  }
  return s;
}

function parseInlineArray(raw: string): string[] {
  const trimmed = raw.trim();
  if (!trimmed.startsWith("[") || !trimmed.endsWith("]")) return [];
  const inner = trimmed.slice(1, -1).trim();
  if (!inner) return [];
  try {
    const parsed = JSON.parse(trimmed);
    if (Array.isArray(parsed)) return parsed.map(String);
  } catch {
    // Fallback comma split
  }
  const items: string[] = [];
  let cur = "";
  let inQuote = false;
  let quoteChar = "";
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (inQuote) {
      if (ch === "\\" && i + 1 < inner.length) {
        cur += inner[++i];
      } else if (ch === quoteChar) {
        inQuote = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"' || ch === "'") {
      inQuote = true;
      quoteChar = ch;
    } else if (ch === ",") {
      if (cur.trim()) items.push(unquote(cur));
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) items.push(unquote(cur));
  return items;
}

function parseScalar(raw: string): unknown {
  const s = raw.trim();
  if (s === "true") return true;
  if (s === "false") return false;
  if (s === "null") return null;
  if (s.startsWith("[") && s.endsWith("]")) return parseInlineArray(s);
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  return unquote(s);
}

function parseFrontmatter(yaml: string): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  const lines = yaml.split(/\r?\n/);

  let currentKey: string | null = null;
  let currentMode: "object" | "list" | null = null;
  let currentListObj: Record<string, unknown> | null = null;

  for (const rawLine of lines) {
    if (!rawLine.trim() || rawLine.trim().startsWith("#")) continue;

    const indent = rawLine.length - rawLine.trimStart().length;
    const trimmed = rawLine.trim();

    if (indent === 0) {
      currentListObj = null;
      const colonIdx = trimmed.indexOf(":");
      if (colonIdx === -1) continue;
      const key = trimmed.slice(0, colonIdx).trim();
      const val = trimmed.slice(colonIdx + 1).trim();
      if (val === "") {
        currentKey = key;
        currentMode = null;
      } else {
        result[key] = parseScalar(val);
        currentKey = null;
        currentMode = null;
      }
      continue;
    }

    if (!currentKey) continue;

    if (trimmed.startsWith("- ")) {
      if (currentMode !== "list") {
        result[currentKey] = [];
        currentMode = "list";
      }
      const rest = trimmed.slice(2).trim();
      const arr = result[currentKey] as unknown[];
      const colonIdx = rest.indexOf(":");
      if (colonIdx > 0 && !rest.startsWith('"') && !rest.startsWith("'")) {
        const subKey = rest.slice(0, colonIdx).trim();
        const subVal = rest.slice(colonIdx + 1).trim();
        currentListObj = { [subKey]: parseScalar(subVal) };
        arr.push(currentListObj);
      } else {
        currentListObj = null;
        arr.push(parseScalar(rest));
      }
      continue;
    }

    const colonIdx = trimmed.indexOf(":");
    if (colonIdx === -1) continue;
    const subKey = trimmed.slice(0, colonIdx).trim();
    const subVal = trimmed.slice(colonIdx + 1).trim();

    if (currentMode === "list" && currentListObj) {
      currentListObj[subKey] = parseScalar(subVal);
    } else {
      if (currentMode !== "object") {
        result[currentKey] = {};
        currentMode = "object";
      }
      (result[currentKey] as Record<string, unknown>)[subKey] = parseScalar(subVal);
    }
  }

  return result;
}

function normalizeEpistemic(raw: unknown): string | undefined {
  if (!raw) return undefined;
  const s = String(raw).trim();
  if (s === "empirical_consensus") return "established_knowledge";
  if (
    s === "established_knowledge" ||
    s === "research_interpretation" ||
    s === "theoretical_proposition" ||
    s === "archron_synthesis"
  ) {
    return s;
  }
  return "research_interpretation";
}

function parseMarkdownFile(
  fullPath: string,
  defaultType: "article" | "concept",
  series?: string,
  file?: string,
): Record<string, unknown> | null {
  const rawOrig = fs.readFileSync(fullPath, "utf8");
  const raw = cleanDashes(rawOrig);
  if (raw !== rawOrig) {
    fs.writeFileSync(fullPath, raw, "utf8");
  }

  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!fmMatch) return null;

  const meta = parseFrontmatter(fmMatch[1]);
  const bodyMarkdown = fmMatch[2].trim();

  const status = normalizeStatus(String(meta.status ?? "published"));
  const numMatch = file ? file.match(/^(\d+)_/) : null;
  const chapterNumber = numMatch ? Number.parseInt(numMatch[1], 10) : undefined;
  const rawDisciplines = Array.isArray(meta.discipline)
    ? meta.discipline.map(String)
    : undefined;

  const contentType =
    meta.contentType === "concept" || meta.contentType === "article"
      ? meta.contentType
      : defaultType;

  const normalizedDisciplines = normalizeDisciplines(rawDisciplines, series);
  const seriesMeta = getCurriculumSeriesMeta(series);
  const discipline = sortDisciplines(normalizedDisciplines);
  const primaryDiscipline = seriesMeta?.primaryDiscipline ?? normalizedDisciplines[0];
  const difficulty = normalizeDifficulty(meta.difficulty ? String(meta.difficulty) : undefined);
  const tags = normalizeTags(Array.isArray(meta.tags) ? meta.tags.map(String) : []);
  const frameworkFamily = frameworkFamilyOf(meta.framework ? String(meta.framework) : undefined);
  // หมายเหตุ: ฟิลด์ lexiconIds เดิมใน frontmatter อ้างถึงคลังศัพท์ภายในขนาดใหญ่
  // ส่วน publicLexiconIds คือลิงก์ที่ตรวจสอบได้กับพจนานุกรมศัพท์บัญญัติ 50 คำ (lexicon_web_export.json)
  const publicLexiconIds = findLexiconIds(
    {
      mainTerm: meta.mainTerm ? String(meta.mainTerm) : undefined,
      thaiName: meta.thaiName ? String(meta.thaiName) : undefined,
      originalTerm: meta.originalTerm ? String(meta.originalTerm) : undefined,
      title: meta.title ? String(meta.title) : undefined,
      aliases: Array.isArray(meta.aliases) ? meta.aliases.map(String) : [],
    },
    LEXICON_INDEX,
  );

  const rawRelated = Array.isArray(meta.relatedConcepts) ? meta.relatedConcepts : [];
  const relatedConcepts = rawRelated.map((item) => {
    if (!item || typeof item !== "object") return item;
    const rel = item as Record<string, unknown>;
    return {
      ...rel,
      relationType: normalizeRelationType(rel.relationType ? String(rel.relationType) : undefined),
    };
  });

  return {
    ...meta,
    status,
    contentType,
    epistemicStatus: normalizeEpistemic(meta.epistemicStatus),
    author: meta.author ?? "ARCHRON",
    publishedAt: meta.publishedAt ?? "2026-12-16",
    updatedAt: meta.updatedAt ?? "2026-12-16",
    language: meta.language ?? "th",
    discipline,
    primaryDiscipline,
    ...(frameworkFamily ? { frameworkFamily } : {}),
    ...(difficulty ? { difficulty } : { difficulty: undefined }),
    tags,
    publicLexiconIds,
    ...(series ? { series } : {}),
    ...(chapterNumber !== undefined ? { chapterNumber } : {}),
    relatedConcepts,
    references: Array.isArray(meta.references) ? meta.references : [],
    bodyMarkdown,
  };
}

export function compileWebContent() {
  if (!fs.existsSync(WEB_CONTENT_DIR)) return [];

  for (const name of ["WEB_HANDOFF_MANIFEST.json", "MASTER_CURRICULUM_11_SERIES_220_CHAPTERS.md"]) {
    const p = path.join(WEB_CONTENT_DIR, name);
    if (fs.existsSync(p)) {
      const orig = fs.readFileSync(p, "utf8");
      const next = cleanDashes(orig);
      if (next !== orig) fs.writeFileSync(p, next, "utf8");
    }
  }

  const entries: Record<string, unknown>[] = [];
  let articleCount = 0;
  let conceptCount = 0;

  // 1. Compile 11 Series (220 articles)
  const seriesDirs = fs
    .readdirSync(WEB_CONTENT_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name.startsWith("series_"))
    .map((d) => d.name)
    .sort();

  for (const series of seriesDirs) {
    const dirPath = path.join(WEB_CONTENT_DIR, series);
    const mdFiles = fs
      .readdirSync(dirPath)
      .filter((f) => f.endsWith(".md"))
      .sort();

    for (const file of mdFiles) {
      const entry = parseMarkdownFile(path.join(dirPath, file), "article", series, file);
      if (entry) {
        entries.push(entry);
        articleCount++;
      }
    }
  }

  // 2. Compile Concepts directory (371 concepts)
  const conceptsDir = path.join(WEB_CONTENT_DIR, "concepts");
  if (fs.existsSync(conceptsDir)) {
    const conceptFiles = fs
      .readdirSync(conceptsDir)
      .filter((f) => f.endsWith(".md"))
      .sort();
    for (const file of conceptFiles) {
      const entry = parseMarkdownFile(path.join(conceptsDir, file), "concept");
      if (entry) {
        entries.push(entry);
        conceptCount++;
      }
    }
  }

  const outPath = path.join(WEB_CONTENT_DIR, "compiled-entries.json");
  fs.writeFileSync(outPath, JSON.stringify(entries), "utf8");

  // 3. Emit Retrieval & Socratic Self-Assessment Item Bank (public/data/psychometrics/retrieval-bank.json)
  const psychoDir = path.join(ROOT, "public", "data", "psychometrics");
  fs.mkdirSync(psychoDir, { recursive: true });
  const retrievalItems = entries
    .filter((e) => e.socraticPrompt || e.retrievalCue)
    .map((e) => ({
      slug: e.slug,
      title: e.title,
      contentType: e.contentType,
      series: e.series ?? null,
      discipline: e.discipline ?? [],
      difficulty: e.difficulty ?? "intermediate",
      socraticPrompt: e.socraticPrompt ?? null,
      retrievalCue: e.retrievalCue ?? null,
    }));
  fs.writeFileSync(
    path.join(psychoDir, "retrieval-bank.json"),
    JSON.stringify({
      generatedAt: new Date().toISOString(),
      totalItems: retrievalItems.length,
      items: retrievalItems,
    }),
    "utf8",
  );

  console.log(
    `Compiled ${entries.length} entries (${articleCount} articles + ${conceptCount} concepts) and ${retrievalItems.length} retrieval items`,
  );
  return entries;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  compileWebContent();
}

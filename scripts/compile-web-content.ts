/**
 * Compiles all 220 Markdown chapters in content/web-content/series_*
 * into content/web-content/compiled-entries.json (Zero-API build-time step).
 * Also cleans any em/en dashes (U+2014 / U+2013) in-place to honor Editorial Hygiene.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { normalizeDisciplines } from "../src/lib/content/core/curriculum-series.ts";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const WEB_CONTENT_DIR = path.join(ROOT, "content", "web-content");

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

export function compileWebContent() {
  if (!fs.existsSync(WEB_CONTENT_DIR)) return [];

  // Also clean dashes in root manifest/curriculum files inside content/web-content
  for (const name of ["WEB_HANDOFF_MANIFEST.json", "MASTER_CURRICULUM_11_SERIES_220_CHAPTERS.md"]) {
    const p = path.join(WEB_CONTENT_DIR, name);
    if (fs.existsSync(p)) {
      const orig = fs.readFileSync(p, "utf8");
      const next = cleanDashes(orig);
      if (next !== orig) fs.writeFileSync(p, next, "utf8");
    }
  }

  const seriesDirs = fs
    .readdirSync(WEB_CONTENT_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name.startsWith("series_"))
    .map((d) => d.name)
    .sort();

  const entries: Record<string, unknown>[] = [];

  for (const series of seriesDirs) {
    const dirPath = path.join(WEB_CONTENT_DIR, series);
    const mdFiles = fs
      .readdirSync(dirPath)
      .filter((f) => f.endsWith(".md"))
      .sort();

    for (const file of mdFiles) {
      const fullPath = path.join(dirPath, file);
      const rawOrig = fs.readFileSync(fullPath, "utf8");
      const raw = cleanDashes(rawOrig);
      if (raw !== rawOrig) {
        fs.writeFileSync(fullPath, raw, "utf8");
      }

      const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
      if (!fmMatch) continue;

      const meta = parseFrontmatter(fmMatch[1]);
      const bodyMarkdown = fmMatch[2].trim();

      const statusRaw = String(meta.status ?? "published");
      const status = statusRaw === "ready-to-publish" ? "published" : statusRaw;
      const numMatch = file.match(/^(\d+)_/);
      const chapterNumber = numMatch ? Number.parseInt(numMatch[1], 10) : undefined;
      const rawDisciplines = Array.isArray(meta.discipline)
        ? meta.discipline.map(String)
        : undefined;

      const entry: Record<string, unknown> = {
        ...meta,
        status,
        contentType: "article",
        author: meta.author ?? "ARCHRON",
        publishedAt: meta.publishedAt ?? "2026-12-16",
        updatedAt: meta.updatedAt ?? "2026-12-16",
        language: meta.language ?? "th",
        discipline: normalizeDisciplines(rawDisciplines, series),
        series,
        chapterNumber,
        bodyMarkdown,
      };

      entries.push(entry);
    }
  }

  const outPath = path.join(WEB_CONTENT_DIR, "compiled-entries.json");
  fs.writeFileSync(outPath, JSON.stringify(entries), "utf8");
  console.log(`Compiled ${entries.length} web-content chapters -> ${path.relative(ROOT, outPath)}`);
  return entries;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  compileWebContent();
}

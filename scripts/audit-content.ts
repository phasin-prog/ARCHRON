// Content Health Audit CLI
// รัน: npm run audit:content  (หรือ node scripts/audit-content.ts)
// ตรวจ compiled-entries.json กับพจนานุกรม 50 คำ ก่อนปล่อยเข้า build - exit 1 เมื่อพบ error
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  auditContentHealth,
  type AuditableEntry,
} from "../src/lib/content/taxonomy/health.ts";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const COMPILED_PATH = path.join(ROOT, "content", "web-content", "compiled-entries.json");
const LEXICON_PATH = path.join(ROOT, "content", "lexicon", "lexicon_web_export.json");

function readJson<T>(filePath: string, fallback: T): T {
  if (!fs.existsSync(filePath)) return fallback;
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
}

const entries = readJson<AuditableEntry[]>(COMPILED_PATH, []);
const lexicon = readJson<{ entries?: Array<{ id: string }> }>(LEXICON_PATH, {});
const lexiconIds = new Set((lexicon.entries ?? []).map((entry) => entry.id));
const knownSlugs = new Set(
  entries.map((entry) => entry.slug).filter((slug): slug is string => Boolean(slug)),
);

const report = auditContentHealth(entries, {
  knownSlugs,
  publicLexiconIds: lexiconIds,
  requirePublished: true,
});

console.log(
  `content health: checked=${report.checked} errors=${report.errors} warnings=${report.warnings}`,
);
if (Object.keys(report.byCode).length > 0) {
  console.log(`byCode=${JSON.stringify(report.byCode)}`);
}
for (const issue of report.issues.slice(0, 40)) {
  console.log(`  ${issue.severity.toUpperCase()} ${issue.code} [${issue.slug ?? "-"}]: ${issue.message}`);
}
if (report.issues.length > 40) {
  console.log(`  ... และอีก ${report.issues.length - 40} รายการ`);
}

if (!report.ok) {
  process.exit(1);
}

import { conceptRegistry } from "@/lib/content/core/registry";
import { EXTERNAL_CATEGORIES } from "@/lib/content/utils/external-links";
import { NODE_TYPE_LABEL } from "@/lib/content/reading/graph";
import { PRD_DISCIPLINES } from "@/lib/content/core/seeds/prd-disciplines";
import { COURSES, LEARNING_PATHS } from "@/lib/content/core/seeds/learning";
import type { ContentEntry } from "@/types/content";
import type { SearchItem, SearchType } from "./types";
import { normalizeText } from "./tokenizer";

// ทางลัดไปยังหน้าจริงเท่านั้น (canonical routes - ไม่ชี้ไปเส้นทาง redirect เดิม)
const SECTIONS: { title: string; href: string; description: string }[] = [
  { title: "คลังความรู้รวม (Library)", href: "/library", description: "กรองตามศาสตร์ ประเภทเนื้อหา หัวข้อ และระดับ" },
  { title: "บทความ", href: "/library?type=article", description: "บทความที่อธิบายและตีความแนวคิด" },
  { title: "คลังแนวคิด", href: "/library?type=concept", description: "คำศัพท์และแนวคิดที่เชื่อมโยงกัน" },
  { title: "พจนานุกรมศัพท์บัญญัติ", href: "/lexicon", description: "ศัพท์บัญญัติ 50 คำ พร้อมเส้นแบ่งกระบวนทัศน์" },
  { title: "แผนที่ความสัมพันธ์", href: "/constellation", description: "แผนที่แนวคิดและสายความสัมพันธ์" },
  { title: "ศาสตร์วิชา (Disciplines)", href: "/disciplines", description: "สำรวจ 9 แขนงศาสตร์ว่าด้วยมนุษย์" },
  { title: "สำนักคิด (Schools)", href: "/schools", description: "ไดเรกทอรีสำนักคิดและนักปราชญ์ผู้ก่อตั้ง" },
  { title: "ระบบการเรียนรู้ (Learning)", href: "/learning", description: "เส้นทางการเรียนรู้ หลักสูตร และบทเรียน" },
  { title: "ห้องทดลองจิตใจ (Labs)", href: "/labs", description: "แบบทดสอบปฏิสัมพันธ์เพื่อสังเกตกลไกจิตใจ" },
  { title: "นักคิด", href: "/thinkers", description: "รายชื่อนักคิดและสำนักคิดที่เกี่ยวข้อง" },
  { title: "ตู้นิรภัยส่วนตัว (Vault)", href: "/vault", description: "บุ๊กมาร์ก บันทึกส่วนตัว และความก้าวหน้าในเครื่อง" },
  { title: "Manifesto", href: "/manifesto", description: "จุดยืนและแนวทางของโครงการ" },
  { title: "คำถามที่พบบ่อย", href: "/faq", description: "คำถามที่พบบ่อยเกี่ยวกับโครงการ วิธีอ่าน ระดับเนื้อหา และการอ้างอิง" },
  { title: "สนับสนุนโครงการ", href: "/support", description: "ช่องทางสนับสนุน ARCHRON" },
];

function buildKeywords(parts: (string | undefined | null)[]): string {
  return normalizeText(parts.filter(Boolean).join(" "));
}

export function buildStaticIndex(): SearchItem[] {
  const items: SearchItem[] = [];

  for (const c of conceptRegistry) {
    items.push({
      id: `concept:${c.slug}`,
      type: "concept" as SearchType,
      title: c.title,
      thaiTitle: c.thaiTitle,
      description: c.description,
      href: `/concepts/${c.slug}`,
      badge: NODE_TYPE_LABEL[c.nodeType],
      keywords: buildKeywords([c.title, c.thaiTitle, ...c.aliases, c.description, c.framework, c.slug]),
    });
  }

  for (const cat of EXTERNAL_CATEGORIES) {
    for (const r of cat.items) {
      items.push({
        id: `resource:${r.url}`,
        type: "resource" as SearchType,
        title: r.title,
        description: r.description,
        href: r.url,
        external: true,
        badge: cat.thaiLabel,
        keywords: buildKeywords([r.title, r.description, ...r.tags, cat.thaiLabel, cat.enLabel]),
      });
    }
  }

  for (const d of PRD_DISCIPLINES) {
    items.push({
      id: `discipline:${d.slug}`,
      type: "section" as SearchType,
      title: `${d.thaiTitle} (${d.enTitle})`,
      description: d.summary,
      href: `/disciplines/${d.slug}`,
      badge: "ศาสตร์วิชา",
      keywords: buildKeywords([d.thaiTitle, d.enTitle, d.summary, ...d.keyTopics, ...d.keyAuthors]),
    });
  }

  for (const lp of LEARNING_PATHS) {
    items.push({
      id: `learning-path:${lp.slug}`,
      type: "section" as SearchType,
      title: lp.title,
      description: lp.description,
      href: `/learning/paths/${lp.slug}`,
      badge: "Learning Path",
      keywords: buildKeywords([lp.title, lp.description, ...lp.objectives]),
    });
  }

  for (const c of COURSES) {
    items.push({
      id: `course:${c.slug}`,
      type: "section" as SearchType,
      title: c.title,
      description: c.description,
      href: `/learning/courses/${c.slug}`,
      badge: "Course",
      keywords: buildKeywords([c.title, c.description, c.discipline, ...c.objectives]),
    });
  }

  for (const s of SECTIONS) {
    items.push({
      id: `section:${s.href}`,
      type: "section" as SearchType,
      title: s.title,
      description: s.description,
      href: s.href,
      keywords: buildKeywords([s.title, s.description, s.href]),
    });
  }

  return items;
}

export function buildSearchIndex(entries: ContentEntry[]): SearchItem[] {
  const items: SearchItem[] = [];

  for (const c of conceptRegistry) {
    items.push({
      id: `concept:${c.slug}`,
      type: "concept" as SearchType,
      title: c.title,
      thaiTitle: c.thaiTitle,
      description: c.description,
      href: `/concepts/${c.slug}`,
      badge: NODE_TYPE_LABEL[c.nodeType],
      keywords: buildKeywords([c.title, c.thaiTitle, ...c.aliases, c.description, c.framework, c.slug]),
    });
  }

  for (const e of entries) {
    items.push({
      id: `article:${e.slug}`,
      type: "article" as SearchType,
      title: e.mainTerm ?? e.title,
      thaiTitle: e.thaiName,
      description: e.shortDescription,
      href: `/articles/${e.slug}`,
      badge: e.framework,
      keywords: buildKeywords([
        e.title,
        e.mainTerm,
        e.thaiName,
        e.shortDescription,
        e.framework,
        ...(e.mainThinkers ?? []),
        ...(e.tags ?? []),
        e.slug,
      ]),
    });
  }

  for (const cat of EXTERNAL_CATEGORIES) {
    for (const r of cat.items) {
      items.push({
        id: `resource:${r.url}`,
        type: "resource" as SearchType,
        title: r.title,
        description: r.description,
        href: r.url,
        external: true,
        badge: cat.thaiLabel,
        keywords: buildKeywords([r.title, r.description, ...r.tags, cat.thaiLabel, cat.enLabel]),
      });
    }
  }

  for (const d of PRD_DISCIPLINES) {
    items.push({
      id: `discipline:${d.slug}`,
      type: "section" as SearchType,
      title: `${d.thaiTitle} (${d.enTitle})`,
      description: d.summary,
      href: `/disciplines/${d.slug}`,
      badge: "ศาสตร์วิชา",
      keywords: buildKeywords([d.thaiTitle, d.enTitle, d.summary, ...d.keyTopics, ...d.keyAuthors]),
    });
  }

  for (const lp of LEARNING_PATHS) {
    items.push({
      id: `learning-path:${lp.slug}`,
      type: "section" as SearchType,
      title: lp.title,
      description: lp.description,
      href: `/learning/paths/${lp.slug}`,
      badge: "Learning Path",
      keywords: buildKeywords([lp.title, lp.description, ...lp.objectives]),
    });
  }

  for (const c of COURSES) {
    items.push({
      id: `course:${c.slug}`,
      type: "section" as SearchType,
      title: c.title,
      description: c.description,
      href: `/learning/courses/${c.slug}`,
      badge: "Course",
      keywords: buildKeywords([c.title, c.description, c.discipline, ...c.objectives]),
    });
  }

  for (const s of SECTIONS) {
    items.push({
      id: `section:${s.href}`,
      type: "section" as SearchType,
      title: s.title,
      description: s.description,
      href: s.href,
      keywords: buildKeywords([s.title, s.description, s.href]),
    });
  }

  return items;
}

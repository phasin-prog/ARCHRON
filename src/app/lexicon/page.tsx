import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { STRATA } from "@/lib/content/taxonomy/registry";
import {
  LexiconBrowser,
  type CanonicalLexiconTerm,
} from "@/components/lexicon/lexicon-browser";
import { Breadcrumb } from "@/components/breadcrumb";

export const metadata: Metadata = {
  title: "พจนานุกรมศัพท์บัญญัติ 50 คำ — ARCHRON Lexicon",
  description:
    "คลังศัพท์บัญญัติข้ามศาสตร์ 50 คำแรกแบบ Zero-API พร้อมรากศัพท์ ความหมายต่างบริบท คำที่ควรหลีกเลี่ยง และ Paradigm Collision Drawer",
};

function loadCanonicalTerms(): CanonicalLexiconTerm[] {
  const filePath = path.join(process.cwd(), "content", "lexicon", "lexicon_web_export.json");
  const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as {
    entries: CanonicalLexiconTerm[];
  };
  return raw.entries;
}

export default function LexiconPage() {
  const terms = loadCanonicalTerms();

  return (
    <main className="tpl-reference pb-24 pt-10">
      <Breadcrumb items={[{ label: "หน้าแรก", href: "/" }, { label: "พจนานุกรมศัพท์บัญญัติ" }]} />
      <header className="mt-4 max-w-[var(--container-article-header)]">
        <p className="ds-num text-[length:var(--type-micro)] font-medium tracking-[0.08em] text-[color:var(--color-bronze-dark)] uppercase">
          Lexicon &amp; Paradigm Collision · Zero-API
        </p>
        <h1 className="ds-balance mt-2 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
          พจนานุกรมศัพท์บัญญัติข้ามศาสตร์ ({terms.length} คำ)
        </h1>
        <p className="mt-3 max-w-[var(--container-longform)] font-serif text-[length:var(--type-body-lg)] leading-ds-body-lg text-[color:var(--color-graphite)]">
          คลังศัพท์มาตรฐานของ ARCHRON แยกนิยาม เหตุผลการบัญญัติ ความหมายต่างสำนัก คำที่ห้ามแปลปะปน
          และเส้นแบ่งกระบวนทัศน์ (Paradigm Collision Drawer) — ค้นหาในเครื่อง 100%
        </p>
        <div className="mt-5 flex flex-wrap gap-2" aria-label="ชั้นธรรมชาติมนุษย์ 10 ชั้น">
          {STRATA.map((s) => (
            <span
              key={s.index}
              className="ds-num inline-flex items-center rounded-full border border-[var(--color-line)] bg-[var(--color-white)] px-2.5 py-1 text-[length:var(--type-micro)] font-medium leading-ds-caption text-[color:var(--color-graphite)]"
            >
              {s.index} · {s.nameTh}
            </span>
          ))}
        </div>
      </header>

      <div className="mt-8">
        <LexiconBrowser terms={terms} />
      </div>
    </main>
  );
}

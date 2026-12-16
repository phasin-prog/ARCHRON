"use client";

import { useState } from "react";
import Link from "next/link";
import { putRecord } from "@/lib/persistence/indexed-db";
import { SocraticGateIcon } from "@/components/icons";
import { haptic } from "@/lib/mobile/feedback";

// Socratic Gate (Bible Vol.04 ขั้น Think) — หยุดก่อนอ่านต่อ ให้ผู้เรียนเรียบเรียง
// คำอธิบายด้วยภาษาตัวเองก่อนเทียบกับเนื้อหา (Generation Effect)
// คำตอบเก็บใน IndexedDB (notes store) บนเครื่องเท่านั้น — ไม่ส่งออกนอกเครื่อง
export function SocraticGate({
  slug,
  title,
  term,
}: {
  slug: string;
  title: string;
  term: string;
}) {
  const [answer, setAnswer] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(false);

  const save = async () => {
    const text = answer.trim();
    if (!text) return;
    haptic(12);
    try {
      const now = new Date().toISOString();
      await putRecord("notes", {
        id: `socratic-${slug}`,
        articleSlug: slug,
        articleTitle: title,
        title: `Socratic: ${term}`,
        body: text,
        createdAt: now,
        updatedAt: now,
      });
      setSaved(true);
      setError(false);
    } catch {
      setError(true);
    }
  };

  return (
    <section
      aria-label="คำถามคิดก่อนอ่านต่อ"
      className="mt-12 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5"
    >
      <h2 className="flex items-center gap-2 text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
        <SocraticGateIcon className="ds-icon ds-icon-sm text-[color:var(--color-bronze-dark)]" />
        หยุดคิดก่อนอ่านต่อ
        <span className="text-[length:var(--type-micro)] font-normal text-[color:var(--color-stone)]">(Socratic Gate)</span>
      </h2>
      <p className="mt-2 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-graphite)]">
        ลองอธิบาย “{term}” ด้วยคำของตัวเองใน 2–3 ประโยชน์ก่อนอ่านส่วนที่เหลือ —
        การสร้างคำอธิบายเองก่อนเห็นเฉลยทำให้จำและเข้าใจลึกกว่าแค่อ่านผ่านตา
      </p>

      <label htmlFor={`socratic-${slug}`} className="sr-only">
        คำอธิบายของท่านเกี่ยวกับ {term}
      </label>
      <textarea
        id={`socratic-${slug}`}
        value={answer}
        onChange={(e) => {
          setAnswer(e.target.value);
          setSaved(false);
        }}
        rows={3}
        placeholder={`เช่น ${term} คือ…`}
        className="mt-3 w-full rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] px-3 py-2.5 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-ink)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
      />

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => void save()}
          disabled={!answer.trim()}
          className="inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] bg-[var(--color-ink)] px-4 text-[length:var(--type-body-sm)] font-semibold text-[color:var(--color-paper)] transition-opacity duration-[var(--duration-fast)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
        >
          บันทึกคำอธิบายของฉัน
        </button>
        <span aria-live="polite" className="text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
          {saved
            ? "บันทึกไว้ในเครื่องแล้ว — ดูย้อนหลังได้ที่"
            : error
              ? "บันทึกไม่สำเร็จในรอบนี้ ลองอีกครั้ง"
              : "เก็บเฉพาะในเครื่องนี้ (IndexedDB) ไม่ส่งออกไปไหน"}
          {saved ? (
            <>
              {" "}
              <Link href="/my-learning" className="font-medium text-[color:var(--color-bronze-dark)] underline underline-offset-4">
                การเรียนของฉัน
              </Link>
            </>
          ) : null}
        </span>
      </div>
    </section>
  );
}

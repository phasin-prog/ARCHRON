"use client";

import { useState } from "react";
import Link from "next/link";
import { putRecord } from "@/lib/persistence/indexed-db";
import { scheduleNextReview, seedToFlashcardRecord } from "@/lib/learning/spaced-repetition";
import { haptic } from "@/lib/mobile/feedback";

// Fog of Memory (Vol.04 ขั้น Reflect/Retain + Retrieval Practice - Bjork)
// หมอกปิดศัพท์แกนกลางในย่อหน้าที่เคยอ่าน → นึกในหัวก่อน → ปัดหมอก → ประเมินตนเอง
// ผลถูกบันทึกเข้าคิวทบทวน FSRS ใน IndexedDB อัตโนมัติ (flashcards store)

interface FogTerm {
  id: string;
  term: string;
  back: string;
}

const TERMS: readonly FogTerm[] = [
  { id: "consciousness", term: "จิตสำนึก", back: "ส่วนของจิตที่รู้ตัวและรับรู้ได้ในขณะนั้น - ชั้นบนของภูเขาน้ำแข็งทางจิต" },
  { id: "self", term: "ตัวฉัน", back: "ความรู้สึกว่าเป็น ‘ตัวเรา’ ที่ต่อเนื่อง - ภาพลักษณ์ที่อัตตาสร้างและยึดไว้" },
  { id: "ego", term: "อัตตา (Ego)", back: "ศูนย์กลางของจิตสำนึกในกรอบ Jung - ตัวแทนของบุคลิกทั้งหมดที่รู้ตัว ไม่ใช่ความหยิ่ง" },
  { id: "shadow", term: "เงา", back: "ส่วนที่อัตตาปฏิเสธและกดทับไว้ - มักถูกฉายออกไปเห็นในคนอื่นก่อนเห็นในตัวเอง" },
];

// ย่อหน้า: ข้อความสลับ [termId] เป็นตำแหน่งศัพท์ที่ถูกหมอกปิด
const PARAGRAPH: readonly string[] = [
  "อีโก้คือศูนย์กลางของ",
  "จิตสำนึก",
  " เป็นส่วนที่บุคคลรู้สึกว่าเป็น",
  "ตัวฉัน",
  " ในชีวิตประจำวัน - ขณะเดียวกัน ส่วนที่มันปฏิเสธจะถูกกดลงไปเป็น",
  "เงา",
  " และมักโผล่มาให้เห็นในตัวคนอื่นก่อนเสมอ",
];

export function FogOfMemory() {
  const [revealed, setRevealed] = useState<ReadonlySet<string>>(new Set());
  const [saved, setSaved] = useState(false);
  const termByLabel = new Map(TERMS.map((t) => [t.term, t]));

  const reveal = (term: FogTerm) => {
    haptic(10);
    setRevealed((prev) => new Set(prev).add(term.id));
  };

  const grade = async (term: FogTerm, remembered: boolean) => {
    haptic(12);
    try {
      const now = new Date();
      const record = seedToFlashcardRecord(
        {
          id: `fog-ego-${term.id}`,
          front: `ศัพท์แกนจากบทความ Ego: “${term.term}” หมายถึงอะไรในกรอบนี้?`,
          back: term.back,
          explanation: "สร้างอัตโนมัติจาก Fog of Memory ในห้องทดลอง",
          source: "labs/fog-of-memory",
          tags: ["fog-of-memory", "ego"],
          difficulty: "beginner",
        },
        now,
      );
      const scheduled = scheduleNextReview(record, remembered ? "good" : "again", now);
      await putRecord("flashcards", scheduled);
      setSaved(true);
    } catch {
      // IndexedDB ไม่พร้อม - การเล่นไม่ควรพัง เพียงไม่บันทึกคิว
    }
  };

  return (
    <section aria-label="หมอกความจำ" className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
      <h3 className="text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
        หมอกความจำ <span className="text-[length:var(--type-micro)] font-normal text-[color:var(--color-stone)]">(Fog of Memory)</span>
      </h3>
      <p className="mt-1 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
        นึกกลไกในหัวก่อนแตะปัดหมอก - การนึกเองก่อนเห็นคำตอบ (Retrieval Practice) จำได้ทนกว่าอ่านซ้ำ
      </p>

      <p className="mt-4 font-serif text-[length:var(--type-body-lg)] leading-ds-body-lg text-[color:var(--color-ink)]">
        {PARAGRAPH.map((chunk, i) => {
          const term = termByLabel.get(chunk);
          if (!term) return <span key={i}>{chunk}</span>;
          const isRevealed = revealed.has(term.id);
          return isRevealed ? (
            <span key={i} className="font-semibold text-[color:var(--color-bronze-dark)]">
              {term.term}
            </span>
          ) : (
            <button
              key={i}
              type="button"
              onClick={() => reveal(term)}
              aria-label={`เปิดหมอกคำว่า ${term.term} (นึกคำตอบในหัวก่อนแตะ)`}
              title="นึกในหัวก่อน แล้วค่อยแตะเปิด"
              className="mx-0.5 inline-block min-h-[44px] cursor-pointer rounded-[var(--radius-sm)] bg-[var(--color-stone)]/25 px-2 align-baseline text-transparent blur-[6px] transition-[filter] duration-[var(--duration-normal)] hover:blur-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
            >
              {term.term}
            </button>
          );
        })}
      </p>

      <div className="mt-4 space-y-3">
        {TERMS.filter((t) => revealed.has(t.id)).map((term) => (
          <div key={term.id} className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-paper)] p-3" aria-live="polite">
            <p className="text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-ink)]">
              <span className="font-semibold">{term.term}</span> - {term.back}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void grade(term, true)}
                className="inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] bg-[var(--color-ink)] px-3 text-[length:var(--type-caption)] font-semibold text-[color:var(--color-paper)] transition-opacity duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
              >
                นึกถูก - เข้าคิวทบทวน
              </button>
              <button
                type="button"
                onClick={() => void grade(term, false)}
                className="inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] border border-[var(--color-line)] px-3 text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
              >
                นึกไม่ถูก - ทบทวนเร็วขึ้น
              </button>
            </div>
          </div>
        ))}
      </div>

      {saved ? (
        <p aria-live="polite" className="mt-3 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
          บันทึกเข้าคิวทบทวน FSRS ในเครื่องแล้ว - ไปดูต่อได้ที่{" "}
          <Link href="/learning/flashcards" className="font-medium text-[color:var(--color-bronze-dark)] underline underline-offset-4">
            บัตรทบทวน
          </Link>
        </p>
      ) : null}
    </section>
  );
}

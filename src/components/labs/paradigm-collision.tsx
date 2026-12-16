"use client";

import { useState } from "react";
import { haptic } from "@/lib/mobile/feedback";

// Paradigm Collision Split-Drawer (Vol.03 Layer 3 + Vol.10 หมวด D)
// คำเดียวกัน คนละกระบวนทัศน์ — กดสลับคำผิดให้เห็นความหมายเพี้ยนทันที

interface CollisionTerm {
  id: string;
  term: string;
  senses: readonly { paradigm: string; meaning: string }[];
  swapSentence: string;
  swapNote: string;
}

const TERMS: readonly CollisionTerm[] = [
  {
    id: "ego",
    term: "อีโก้ (Ego)",
    senses: [
      { paradigm: "Jung · จิตวิทยาวิเคราะห์", meaning: "ศูนย์กลางของจิตสำนึก — ส่วนของบุคลิกที่รู้สึกว่าเป็น ‘ตัวฉัน’ และเชื่อมกับตัวตนทั้งหมด เป็นโครงสร้าง ไม่ใช่ข้อเสีย" },
      { paradigm: "ภาษาพูดทั่วไป", meaning: "ความหยิ่ง/ถือตัวสูง — ใช้ตัดสินพฤติกรรมว่า ‘อีโก้สูง’ ทั้งที่ต้นทางหมายถึงโครงสร้างของจิต" },
    ],
    swapSentence: "“เขาต้องเสริมอีโก้ (ego) ให้แข็งแกร่งก่อน” — อ่านแบบภาษาพูดจะกลายเป็น ‘ต้องทำให้เขาหยิ่งขึ้น’ ซึ่งตรงข้ามกับความหมายเดิมสิ้นเชิง",
    swapNote: "สลับกรอบผิด ชีวิต/ทฤษฎีเพี้ยนทันที: เสริม ego ในกรอบ Jung = สร้างสำนึกที่มั่นคง ไม่ใช่สร้างความหยิ่ง",
  },
  {
    id: "atta",
    term: "อัตตา (Attā)",
    senses: [
      { paradigm: "พุทธศาสนา", meaning: "ตัวตนที่จิตยึดถือว่าเป็นแก่นแท้ถาวร — เป็นรากของอุปาทานและความทุกข์ การเห็นว่าไม่มีอัตตาถาวรคืออนัตตา" },
      { paradigm: "จิตวิทยาทั่วไป", meaning: "ใกล้กับ ego/self — ความรู้สึกเป็นตัวตนและการนับถือตนเอง ซึ่งในทางจิตวิทยาไม่ได้เป็นปัญหาในตัวเอง" },
    ],
    swapSentence: "“ลดอัตตาลงจะทุกข์น้อยลง” — ในกรอบจิตวิทยาอ่านเป็น ‘ลดความมั่นใจในตัวเอง’ แต่ในกรอบพุทธหมายถึง ‘คลายความยึดมั่นในตัวตน’ คนละทิศกันเลย",
    swapNote: "คำเดียวกัน ทิศทางการปฏิบัติตรงข้าม: ลด self-esteem (จิตวิทยาเชิงลบ) กับละอุปาทาน (พุทธ) ไม่ใช่เรื่องเดียวกัน",
  },
  {
    id: "shadow",
    term: "เงา (Shadow)",
    senses: [
      { paradigm: "Jung · จิตวิทยาวิเคราะห์", meaning: "ส่วนของบุคลิกที่อัตตาปฏิเสธและกดทับไว้ — สิ่งที่เราไม่ยอมรับว่าเป็นของตัวเอง แต่ฉายออกไปเห็นในคนอื่น" },
      { paradigm: "ภาษาทั่วไป", meaning: "เงาจากแสง / ภาพสะท้อน — เป็นปรากฏการณ์ทางกายภาพ ไม่มีชั้นความหมายเรื่องการปฏิเสธตัวเอง" },
    ],
    swapSentence: "“เผชิญเงาของตัวเอง” อ่านแบบกายภาพจะกลายเป็นยืนกลางแจ้งให้เงาตกกระทบ แต่ในกรอบ Jung คือการยอมรับส่วนที่ตัวเองปฏิเสธมาทั้งชีวิต",
    swapNote: "ไม่มีเส้นกั้นกระบวนทัศน์ คำว่า shadow จะถูกดึงไปทางกายภาพทันที ทั้งที่งานเชิงลึกหมายถึงอีกชั้นหนึ่งโดยสิ้นเชิง",
  },
];

export function ParadigmCollision() {
  const [term, setTerm] = useState<CollisionTerm>(TERMS[0]);
  const [swapped, setSwapped] = useState(false);

  const pick = (t: CollisionTerm) => {
    haptic(8);
    setTerm(t);
    setSwapped(false);
  };

  return (
    <section aria-label="ลิ้นชักแยกคำพ้องข้ามกระบวนทัศน์" className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
      <h3 className="text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
        เรดาร์แยกคำพ้อง <span className="text-[length:var(--type-micro)] font-normal text-[color:var(--color-stone)]">(Paradigm Collision)</span>
      </h3>
      <p className="mt-1 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
        แตะคำอันตราย คำเดียวกันแต่คนละกระบวนทัศน์ — ความหมายอยู่คนละฝั่งของเส้นกั้น
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="เลือกคำศัพท์">
        {TERMS.map((t) => {
          const selected = t.id === term.id;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={selected}
              onClick={() => pick(t)}
              className={`inline-flex min-h-[44px] items-center rounded-full border px-3 text-[length:var(--type-body-sm)] font-medium transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)] ${
                selected
                  ? "border-[var(--color-bronze)] bg-[var(--color-paper)] text-[color:var(--color-ink)]"
                  : "border-[var(--color-line)] text-[color:var(--color-graphite)] hover:border-[var(--color-bronze)]"
              }`}
            >
              {t.term}
            </button>
          );
        })}
      </div>

      <div className="relative mt-5 grid gap-4 sm:grid-cols-2" aria-live="polite">
        <span aria-hidden="true" className="absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-[var(--color-bronze)] opacity-60 sm:block" />
        {term.senses.map((s, i) => (
          <div key={s.paradigm} className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-paper)] p-3">
            <p className="ds-num text-[length:var(--type-micro)] font-semibold tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
              ฝั่ง{i === 0 ? "ซ้าย" : "ขวา"} · {s.paradigm}
            </p>
            <p className="mt-1.5 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-ink)]">{s.meaning}</p>
          </div>
        ))}
      </div>

      {!swapped ? (
        <button
          type="button"
          onClick={() => {
            haptic(12);
            setSwapped(true);
          }}
          className="mt-4 inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] border border-[var(--color-line)] px-3 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
        >
          ลองสลับคำผิด ดูว่าความหมายเพี้ยนยังไง
        </button>
      ) : (
        <div aria-live="polite" className="mt-4 rounded-[var(--radius-md)] border border-dashed border-[var(--color-danger)] bg-[var(--color-paper)] p-3">
          <p className="font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-ink)]">{term.swapSentence}</p>
          <p className="mt-1.5 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">{term.swapNote}</p>
          <button
            type="button"
            onClick={() => setSwapped(false)}
            className="mt-3 inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] border border-[var(--color-line)] px-3 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
          >
            กลับฝั่งเดิม
          </button>
        </div>
      )}
    </section>
  );
}

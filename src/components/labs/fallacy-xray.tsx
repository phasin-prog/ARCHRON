"use client";

import { useState } from "react";
import { haptic } from "@/lib/mobile/feedback";

// Fallacy & Pop-Psych X-Ray (Vol.04 Lab 3) - เลือกประโยคที่ตรรกะพัง แล้วสแกนเทียบเฉลย
// โหมดฝึกจับผิด ใช้ประโยคตัวอย่างที่เขียนขึ้นเพื่อการสอนโดยตรง ไม่ใช่คำอ้างของบุคคลจริง

interface Round {
  id: string;
  context: string;
  sentences: readonly string[];
  fallacyIndex: number;
  fallacyName: string;
  explanation: string;
}

const ROUNDS: readonly Round[] = [
  {
    id: "barnum",
    context: "โฆษณาแบบทดสอบบุคลิกภาพฟรีเขียนว่า:",
    sentences: [
      "คุณเป็นคนช่างคิดลึก แต่ข้างในลึก ๆ คุณต้องการให้คนอื่นยอมรับ",
      "บางครั้งคุณเงียบมากทั้งที่มีเรื่องอยากพูด และบางครั้งคุณพูดมากจนหยุดไม่อยู่",
      "คุณวิเคราะห์ตัวเองเก่ง แต่ชอบสงสัยว่าตัวเองวิเคราะห์ถูกหรือเปล่า",
      "ประโยคเหล่านี้แม่นกับคุณแค่ไหน ให้คะแนนความแม่น 1-5 จากผู้ทำแบบทดสอบ 4,200 คน",
    ],
    fallacyIndex: 1,
    fallacyName: "Barnum Effect (คำทำนายกว้างจนใครก็ตรง)",
    explanation:
      "ประโยคที่ 2 คือ Barnum ล้วน ๆ: ‘บางครั้งเงียบ บางครั้งพูดมาก’ เป็นจริงกับมนุษย์ทุกคนแทบทั้งโลก ยิ่งคำทำนายคลุมกว้างและเป็นบวก ผู้อ่านยิ่งรู้สึกว่า ‘ตรงเป๊ะ’ - วิธีแก้คือถามว่า ถ้าข้อความนี้กลับด้าน (เป็นคนตรงกันข้าม) มันยังฟังดูจริงไหม?",
  },
  {
    id: "strawman",
    context: "บทความโต้แย้งเรื่องการพักผ่อนเขียนว่า:",
    sentences: [
      "บางคนบอกว่าการนอนหลับเพียงพอสำคัญต่อสุขภาพจิต",
      "แปลว่าพวกเขาต้องการให้ทุกคนนอนวันละ 12 ชั่วโมงและเลิกทำงาน",
      "ซึ่งฟังดูไม่สมเหตุสมผลเลยในโลกความจริง",
      "ดังนั้นเราควรละเลยเรื่องการนอนไปเลย",
    ],
    fallacyIndex: 1,
    fallacyName: "Strawman (สร้างหุ่นฟางให้โจมตีง่าย ๆ)",
    explanation:
      "ประโยคที่ 2 บิดข้อเสนอเดิม (‘นอนเพียงพอ’) ให้กลายเป็นเวอร์ชันสุดโต่งที่ไม่มีใครพูด (‘นอน 12 ชั่วโมง เลิกทำงาน’) แล้วโจมตีหุ่นฟางนั้นแทนข้อเสนอจริง - เวลาเจอการโต้แย้ง ให้ถามก่อนว่า ‘นี่คือสิ่งที่อีกฝ่ายพูดจริง ๆ หรือเวอร์ชันที่ถูกขยายให้พังง่าย?’",
  },
];

export function FallacyXray() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [scanned, setScanned] = useState(false);
  const round = ROUNDS[roundIdx % ROUNDS.length];
  const isCorrect = picked === round.fallacyIndex;

  const scan = () => {
    if (picked === null || scanned) return;
    haptic(14);
    setScanned(true);
  };

  const next = () => {
    haptic(8);
    setPicked(null);
    setScanned(false);
    setRoundIdx((i) => i + 1);
  };

  return (
    <section aria-label="เอ็กซเรย์จับผิดเหตุผลวิบัติ" className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
      <h3 className="text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
        เอ็กซเรย์จับผิดตรรกะ <span className="text-[length:var(--type-micro)] font-normal text-[color:var(--color-stone)]">(Fallacy X-Ray)</span>
      </h3>
      <p className="mt-1 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
        {round.context} แตะเลือกประโยคที่ตรรกะพังที่สุด แล้วกดสแกน
      </p>

      <ol className="mt-4 space-y-2">
        {round.sentences.map((s, i) => {
          const selected = picked === i;
          const state = !scanned
            ? selected
              ? "picked"
              : "idle"
            : i === round.fallacyIndex
              ? "correct"
              : selected
                ? "wrong"
                : "idle";
          return (
            <li key={i}>
              <button
                type="button"
                disabled={scanned}
                onClick={() => {
                  haptic(8);
                  setPicked(i);
                }}
                aria-pressed={selected}
                className={`block min-h-[44px] w-full rounded-[var(--radius-md)] border px-3 py-2.5 text-left font-serif text-[length:var(--type-body)] leading-ds-body transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)] ${
                  state === "correct"
                    ? "border-[var(--color-danger)] bg-[var(--color-paper)] font-semibold text-[color:var(--color-ink)]"
                    : state === "wrong"
                      ? "border-[var(--color-danger)] border-dashed bg-[var(--color-paper)] text-[color:var(--color-graphite)]"
                      : state === "picked"
                        ? "border-[var(--color-bronze)] bg-[var(--color-paper)] text-[color:var(--color-ink)]"
                        : "border-[var(--color-line)] text-[color:var(--color-graphite)] hover:border-[var(--color-bronze)]"
                } disabled:cursor-default`}
              >
                <span className="ds-num me-2 font-semibold text-[color:var(--color-bronze-dark)]">{i + 1}</span>
                {s}
              </button>
            </li>
          );
        })}
      </ol>

      {!scanned ? (
        <button
          type="button"
          onClick={scan}
          disabled={picked === null}
          className="mt-4 inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] bg-[var(--color-ink)] px-4 text-[length:var(--type-body-sm)] font-semibold text-[color:var(--color-paper)] transition-opacity duration-[var(--duration-fast)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
        >
          สแกน X-Ray
        </button>
      ) : (
        <div aria-live="polite" className="mt-4">
          <p className={`text-[length:var(--type-body-sm)] font-semibold leading-ds-body-sm ${isCorrect ? "text-[color:var(--color-success)]" : "text-[color:var(--color-danger)]"}`}>
            {isCorrect ? `จับได้ตรงจุด - ${round.fallacyName}` : `พลาด - จุดพังจริงคือประโยคที่ ${round.fallacyIndex + 1}: ${round.fallacyName}`}
          </p>
          <p className="mt-2 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-graphite)]">{round.explanation}</p>
          <button
            type="button"
            onClick={next}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] border border-[var(--color-line)] px-4 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-bronze-dark)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
          >
            ยกตัวอย่างถัดไป
          </button>
        </div>
      )}
    </section>
  );
}

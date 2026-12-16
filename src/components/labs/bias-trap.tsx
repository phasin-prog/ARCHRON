"use client";

import { useState } from "react";
import { haptic } from "@/lib/mobile/feedback";

// Live Bias Trap (Vol.04 Lab 1) — ตัดสินใจสั้น ๆ ในโจทย์จำลอง แล้วเห็นกลไกหลอกทันที

interface Trap {
  id: string;
  bias: string;
  prompt: string;
  options: readonly { id: string; label: string; correct?: boolean }[];
  explain: string;
}

const TRAPS: readonly Trap[] = [
  {
    id: "framing",
    bias: "Framing Effect",
    prompt:
      "โรคระบาดกำลังจะคร่าชีวิตผู้คน 600 คน โปรแกรม A: ช่วยไว้ 200 คนแน่นอน โปรแกรม B: มีโอกาส 1/3 ช่วยไว้ครบ 600 คน และ 2/3 ไม่มีใครรอดเลย — คุณเลือกโปรแกรมไหน?",
    options: [
      { id: "a", label: "โปรแกรม A — ช่วยไว้ 200 คนชัวร์ ๆ", correct: true },
      { id: "b", label: "โปรแกรม B — เสี่ยงเพื่อช่วยครบ 600" },
    ],
    explain:
      "ค่าเฉลี่ยเท่ากันเป๊ะ (200 คน) — แต่ถ้าเปลี่ยนกรอบเป็น ‘ตาย 400 คน’ คนส่วนใหญ่จะเลือกเสี่ยงทันที ทั้งที่ตัวเลขเดียวกัน กรอบภาษาเปลี่ยนการตัดสินใจโดยข้อมูลไม่เปลี่ยนเลย",
  },
  {
    id: "anchoring",
    bias: "Anchoring Effect",
    prompt:
      "วงล้อสุ่มหมุนหยุดที่เลข 85 แล้วถามว่า ‘กระเป๋าใบนี้ราคาเท่าไรถึงจะซื้อ?’ โดยที่ราคาจริงในตลาดคือ 1,200 บาท เลข 85 ที่เห็นเมื่อกี้มีผลกับคำตอบของคุณไหม?",
    options: [
      { id: "no", label: "ไม่มีผล ผมคิดจากราคาตลาดล้วน ๆ" },
      { id: "yes", label: "มีผลนิดหน่อย — มันดึงราคาที่ผมคิดให้ต่ำลง", correct: true },
    ],
    explain:
      "ตัวเลขสุ่มที่ไร้สาระยังทำหน้าที่เป็น ‘สมอ’ (anchor) ให้การประเมินลอยวนรอบมัน — ในการทดลองคลาสสิกของ Tversky & Kahneman คนที่เห็นเลข 65 ให้ราคาสูงกว่ากลุ่มที่เห็นเลข 10 อย่างมีนัยสำคัญ ทั้งที่รู้ว่าเลขนั้นสุ่ม",
  },
  {
    id: "loss-aversion",
    bias: "Loss Aversion",
    prompt:
      "เสนอสองทางเลือก: (ก) ได้เงิน 100 บาทฟรี ๆ ทันทีชัวร์ ๆ (ข) โยนเหรียญ — หัวได้ 200 บาท ก้อยได้ 0 บาท คุณเลือกทางไหน?",
    options: [
      { id: "sure", label: "เอา 100 บาทชัวร์ ๆ ดีกว่า", correct: true },
      { id: "coin", label: "โยนเหรียญวัดดวงเอา 200" },
    ],
    explain:
      "มูลค่าคาดหวังเท่ากัน (100 บาท) แต่สมองส่วนใหญ่เลือกของชัวร์เมื่อเป็น ‘กำไร’ และกลับชอบเสี่ยงเมื่อเป็น ‘ขาดทุน’ — ความเจ็บจากการเสียหนักกว่าความสุขจากการได้ประมาณ 2 เท่า (Kahneman & Tversky, Prospect Theory)",
  },
];

export function BiasTrap() {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const trap = TRAPS[round % TRAPS.length];
  const pickedOption = trap.options.find((o) => o.id === picked);
  const done = picked !== null;

  return (
    <section aria-label="กับดักอคติ 30 วินาที" className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
          กับดักอคติ 30 วินาที <span className="text-[length:var(--type-micro)] font-normal text-[color:var(--color-stone)]">(Live Bias Trap)</span>
        </h3>
        <span className="ds-num shrink-0 text-[length:var(--type-micro)] leading-ds-caption text-[color:var(--color-stone)]">
          ข้อ {round + 1}/{TRAPS.length}
        </span>
      </div>

      <p className="mt-4 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-ink)]">{trap.prompt}</p>

      <div className="mt-4 space-y-2" role="radiogroup" aria-label={`โจทย์ ${trap.bias}`}>
        {trap.options.map((o) => {
          const selected = picked === o.id;
          const showState = done && (o.correct ? "good" : selected ? "bad" : "idle");
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={done}
              onClick={() => {
                haptic(10);
                setPicked(o.id);
              }}
              className={`block min-h-[44px] w-full rounded-[var(--radius-md)] border px-3 py-2.5 text-left text-[length:var(--type-body-sm)] leading-ds-body-sm transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)] ${
                showState === "good"
                  ? "border-[var(--color-success)] bg-[var(--color-paper)] font-semibold text-[color:var(--color-ink)]"
                  : showState === "bad"
                    ? "border-[var(--color-danger)] bg-[var(--color-paper)] text-[color:var(--color-graphite)]"
                    : selected
                      ? "border-[var(--color-bronze)] bg-[var(--color-paper)] text-[color:var(--color-ink)]"
                      : "border-[var(--color-line)] text-[color:var(--color-graphite)] hover:border-[var(--color-bronze)]"
              } disabled:cursor-default`}
            >
              {o.label}
            </button>
          );
        })}
      </div>

      {done ? (
        <div aria-live="polite" className="mt-4">
          <p className={`text-[length:var(--type-body-sm)] font-semibold leading-ds-body-sm ${pickedOption?.correct ? "text-[color:var(--color-success)]" : "text-[color:var(--color-danger)]"}`}>
            {pickedOption?.correct ? `หลบกับดัก ${trap.bias} ได้` : `สมองเพิ่งติดกับดัก ${trap.bias} ให้เห็นสด ๆ`}
          </p>
          <p className="mt-2 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-graphite)]">{trap.explain}</p>
          {round < TRAPS.length - 1 ? (
            <button
              type="button"
              onClick={() => {
                haptic(8);
                setPicked(null);
                setRound((r) => r + 1);
              }}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] border border-[var(--color-line)] px-4 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-bronze-dark)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
            >
              กับดักข้อถัดไป
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                haptic(8);
                setPicked(null);
                setRound(0);
              }}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] border border-[var(--color-line)] px-4 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-bronze-dark)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
            >
              เล่นวนอีกครั้ง
            </button>
          )}
        </div>
      ) : null}
    </section>
  );
}

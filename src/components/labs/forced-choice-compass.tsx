"use client";

import { useMemo, useState } from "react";
import { estimateThetaEAP, type ItemResponse } from "@/lib/psychometrics/irt-eap";
import { haptic } from "@/lib/mobile/feedback";

// Forced-Choice Dilemma Compass (Vol.05 TIRT-lite) — 12 รอบ เลือกมากที่สุด/น้อยที่สุด
// คะแนนต่อมิติคำนวณด้วย EAP (a=1,b=0 ทุกข้อ = ฉบับทดลอง ไม่ใช่ item bank ที่ calibrate แล้ว)
// จึงแสดงตำแหน่ง θ พร้อมแถบ ±1.96·SE(θ) และป้ายกำกับว่าไม่ใช่เครื่องมือวินิจฉัยเสมอ

type Dim = "autonomy" | "connection" | "mastery";

const DIM_LABEL: Record<Dim, string> = {
  autonomy: "อิสระ (Autonomy)",
  connection: "สัมพันธ์ (Connection)",
  mastery: "เชี่ยวชาญ (Mastery)",
};

const STATEMENTS: Record<Dim, readonly string[]> = {
  autonomy: [
    "ได้ตัดสินใจเองโดยไม่ต้องรอใครอนุมัติ",
    "มีเวลาเงียบ ๆ คนเดียวเพื่อคิดทบทวน",
    "ทำงานจากที่ไหนก็ได้ ไม่ถูกจับเวลาเข้าออฟฟิศ",
    "เลือกหัวข้อที่อยากเรียนรู้เองได้ทั้งหมด",
    "ปฏิเสธงานที่ไม่ตรงใจได้โดยไม่ต้องอธิบายยาว",
    "จัดตารางชีวิตตัวเองได้อิสระ",
    "ไม่ต้องรายงานความคืบหน้าทุกวันใครต่อใคร",
    "เดินทางคนเดียวไปไหนมาไหนเมื่ออยากไป",
    "มีพื้นที่ส่วนตัวที่ไม่ต้องแบ่งกับใคร",
    "เลือกวิธีทำงานในแบบของตัวเอง",
    "ไม่ต้องตอบแชตทันทีทุกข้อความ",
    "ได้ลองผิดลองถูกโดยไม่มีใครสั่งห้าม",
  ],
  connection: [
    "ได้คุยลึก ๆ กับเพื่อนที่ไว้ใจหนึ่งคน",
    "ครอบครัว/คนใกล้ชิดอยู่พร้อมหน้ากัน",
    "มีคนฟังเรื่องยาก ๆ โดยไม่ตัดสิน",
    "ได้ช่วยใครสักคนให้ผ่านเรื่องยาก",
    "เป็นส่วนหนึ่งของกลุ่มที่อบอุ่น",
    "ได้หัวเราะกับคนอื่นจนลืมเวลา",
    "มีคนจำรายละเอียดเล็ก ๆ ของเราได้",
    "ได้แบ่งปันอาหารกับคนที่รัก",
    "รู้ว่ามีคนอยู่ข้าง ๆ ตอนป่วยหรือเหนื่อย",
    "ได้ยินคำขอบคุณจากใจจริง",
    "มีวงสนทนาที่ทุกคนฟังกันจริง ๆ",
    "ได้กอดหรือจับมือให้กำลังใจใครสักคน",
  ],
  mastery: [
    "ได้ฝึกทักษะยากจนเก่งขึ้นทุกวัน",
    "เห็นผลงานตัวเองดีขึ้นชัดเจนเป็นรูปธรรม",
    "ได้โจทย์ท้าทายที่ต้องใช้สมาธิเต็มที่",
    "แก้ปัญหาซับซ้อนได้ด้วยตัวเอง",
    "มีครูหรือแบบอย่างให้เทียบระดับฝีมือ",
    "ได้แสดงผลงานต่อผู้รู้จริงและได้รับคำติชมตรง ๆ",
    "สะสมความเชี่ยวชาญในเรื่องหนึ่งลึก ๆ",
    "งานที่ทำเสร็จมีคุณภาพที่ตัวเองภูมิใจ",
    "ได้เรียนรู้เครื่องมือใหม่จนชำนาญ",
    "เอาชนะข้อจำกัดเดิมของตัวเองได้อีกขั้น",
    "มีระบบติดตามพัฒนาการของตัวเอง",
    "ได้สอนสิ่งที่รู้ให้คนอื่นจนเขาเข้าใจ",
  ],
};

interface RoundChoice {
  most: Dim;
  least: Dim;
}

export function scoreForcedChoice(choices: readonly RoundChoice[]) {
  const dims: Dim[] = ["autonomy", "connection", "mastery"];
  return dims.map((dim) => {
    const responses: ItemResponse[] = [];
    for (const c of choices) {
      responses.push({ a: 1, b: 0, correct: c.most === dim });
      responses.push({ a: 1, b: 0, correct: c.least !== dim });
    }
    const est = estimateThetaEAP(responses);
    return { dim, theta: est.theta, se: est.se };
  });
}

export function ForcedChoiceCompass() {
  const [choices, setChoices] = useState<RoundChoice[]>([]);
  const [pendingMost, setPendingMost] = useState<Dim | null>(null);
  const round = choices.length;
  const done = round >= 12;

  const roundStatements = useMemo(() => {
    if (done) return null;
    const dims: Dim[] = ["autonomy", "connection", "mastery"];
    return dims.map((d) => ({ dim: d, text: STATEMENTS[d][round] }));
  }, [round, done]);

  const scores = useMemo(() => (done ? scoreForcedChoice(choices) : null), [done, choices]);

  const pick = (dim: Dim) => {
    haptic(8);
    if (pendingMost === null) {
      setPendingMost(dim);
      return;
    }
    if (dim === pendingMost) return;
    setChoices((prev) => [...prev, { most: pendingMost, least: dim }]);
    setPendingMost(null);
  };

  const reset = () => {
    haptic(8);
    setChoices([]);
    setPendingMost(null);
  };

  return (
    <section aria-label="เข็มทิศสำรวจแรงขับแบบเลือกบังคับ" className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
      <h3 className="text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
        เข็มทิศแรงขับ <span className="text-[length:var(--type-micro)] font-normal text-[color:var(--color-stone)]">(Forced-Choice Compass)</span>
      </h3>
      <p className="mt-1 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
        12 รอบ — ไม่ต้องตอบตามที่สังคมอยากเห็น เลือก “ตรงกับคุณมากที่สุด” แล้ว “น้อยที่สุด” ในแต่ละสถานการณ์บีบคั้น
        <span className="mt-1 block font-semibold text-[color:var(--color-bronze-dark)]">
          ฉบับทดลองเพื่อสำรวจตนเอง — ไม่ใช่เครื่องมือวินิจฉัย ไม่ติดป้ายบุคลิกภาพให้ใคร ข้อมูลไม่ออกจากเครื่อง
        </span>
      </p>

      {!done && roundStatements ? (
        <>
          <p className="ds-num mt-4 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-stone)]" aria-live="polite">
            รอบ {round + 1} / 12 — {pendingMost ? "ขั้นตอนที่ 2: เลือก “น้อยที่สุด”" : "ขั้นตอนที่ 1: เลือก “มากที่สุด”"}
          </p>
          <div className="mt-3 space-y-2" role="radiogroup" aria-label={pendingMost ? "เลือกสิ่งตรงกับคุณน้อยที่สุด" : "เลือกสิ่งตรงกับคุณมากที่สุด"}>
            {roundStatements.map((s) => {
              const isMost = pendingMost === s.dim;
              return (
                <button
                  key={s.dim}
                  type="button"
                  role="radio"
                  aria-checked={isMost}
                  disabled={isMost}
                  onClick={() => pick(s.dim)}
                  className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[var(--radius-md)] border px-3 py-2.5 text-left text-[length:var(--type-body-sm)] leading-ds-body-sm transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)] ${
                    isMost
                      ? "border-[var(--color-bronze)] bg-[var(--color-paper)] font-semibold text-[color:var(--color-ink)]"
                      : "border-[var(--color-line)] text-[color:var(--color-graphite)] hover:border-[var(--color-bronze)]"
                  } disabled:cursor-default`}
                >
                  <span>{s.text}</span>
                  <span className="ds-num shrink-0 text-[length:var(--type-micro)] text-[color:var(--color-stone)]">{DIM_LABEL[s.dim]}</span>
                </button>
              );
            })}
          </div>
        </>
      ) : scores ? (
        <div className="mt-5" aria-live="polite">
          <h4 className="text-[length:var(--type-body-sm)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
            เข็มทิศแนวโน้มของคุณ (θ ± SE)
          </h4>
          <div className="mt-3 space-y-4">
            {scores.map((s) => {
              const pct = Math.min(100, Math.max(0, ((s.theta + 3) / 6) * 100));
              const half = Math.min(50, (1.96 * s.se * 100) / 6);
              return (
                <div key={s.dim}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[length:var(--type-caption)] font-medium leading-ds-caption text-[color:var(--color-ink)]">{DIM_LABEL[s.dim]}</span>
                    <span className="ds-num text-[length:var(--type-micro)] leading-ds-caption text-[color:var(--color-stone)]">
                      θ {s.theta.toFixed(2)} ± {s.se.toFixed(2)}
                    </span>
                  </div>
                  <div className="relative mt-1.5 h-2.5 rounded-full bg-[var(--color-paper)]" aria-hidden="true">
                    <span
                      className="absolute top-1/2 h-4 w-0.5 -translate-y-1/2 bg-[var(--color-stone)]"
                      style={{ left: `calc(${Math.max(0, pct - half)}% )`, width: `${half * 2}%`, height: 6, borderRadius: 999 }}
                    />
                    <span
                      className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--color-bronze-dark)] bg-[var(--color-white)]"
                      style={{ left: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
            แถบจางคือช่วง ±1.96·SE(θ) — ยิ่งข้อมูลน้อยช่วงยิ่งกว้าง แปลว่าควรอ่านเป็น ‘แนวโน้มคร่าว ๆ’ ไม่ใช่คำตัดสิน
            เป็นทิศทางแบบ ipsative (เทียบภายในตัวเอง) จึงเปรียบเทียบกับคนอื่นตรง ๆ ไม่ได้
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] border border-[var(--color-line)] px-4 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-bronze-dark)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
          >
            เล่นสำรวจอีกครั้ง
          </button>
        </div>
      ) : null}
    </section>
  );
}

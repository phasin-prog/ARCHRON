"use client";

import { useState } from "react";
import { saveCalibrationRecord } from "@/lib/learning/calibration";
import { LockIcon } from "@/components/icons";
import { haptic } from "@/lib/mobile/feedback";

// Prediction Lock (Bible Vol.04 §1-2 ขั้น Think) — ทายก่อนเห็นเฉลย + ลง JOL
// แล้วค่อยปลดล็อก: สร้าง Prediction Error ให้สมองแก้โมเดล (Pretesting Effect)

interface Scenario {
  id: string;
  topic: string;
  prompt: string;
  options: readonly { id: string; label: string; correct?: boolean }[];
  explanation: string;
  biasName: string;
}

const SCENARIOS: readonly Scenario[] = [
  {
    id: "shadow-colleague",
    topic: "เงานักจิตวิทยา (Shadow)",
    prompt:
      "‘มดิ’ หงุดหงิดเพื่อนร่วมงานที่ ‘ชอบแย่งซีน’ มากผิดปกติ ทั้งที่เรื่องก็ไม่ได้ใหญ่… ในกรอบจิตวิทยาวิเคราะห์ อะไรอธิบายแรงหงุดหงิดเกินเหตุนี้ได้ตรงที่สุด?",
    options: [
      { id: "projection", label: "การฉายภาพ (Projection) — ความอยากเด่นที่ตัวเองกดไว้ ถูกเห็นชัดในตัวเพื่อน", correct: true },
      { id: "sublimation", label: "การยกระดับแรงขับ (Sublimation) — เปลี่ยนแรงขับไปทำสิ่งสร้างสรรค์" },
      { id: "rationalization", label: "การหาเหตุผลเข้าข้างตัวเอง (Rationalization)" },
      { id: "regression", label: "การถดถอย (Regression) — กลับไปพฤติกรรมเด็ก" },
    ],
    explanation:
      "แรงกระแทกทางอารมณ์ที่มากเกินเหตุการณ์มักชี้ว่าเรื่องนั้นแตะปมที่เราปฏิเสธในตัวเอง — Jung เรียกกลไกนี้ว่า Projection: เราเห็น ‘ความอยากเด่น’ ในเพื่อนชัด เพราะมันคือส่วนที่เรากดทับไว้ในเงาของตัวเอง ไม่ใช่เพราะเพื่อนแย่จริงตามสัดส่วน",
    biasName: "Projection (การฉายภาพเงาของตัวเองออกไป)",
  },
  {
    id: "base-rate-cab",
    topic: "อคติเชิงสถิติ (Base-Rate)",
    prompt:
      "เมืองหนึ่ง รถแท็กซี่ 85% เป็นสีเขียว 15% เป็นสีน้ำเงิน พยานเห็นเหตุการณ์ตอนกลางคืนยืนยันว่า ‘คันที่ชนเป็นสีน้ำเงิน’ และพยานเชื่อถือได้ 80% — โอกาสที่รถคันนั้นเป็นสีน้ำเงินจริง คือเท่าไร?",
    options: [
      { id: "p80", label: "80% — พยานแม่น 80% ก็ต้องตามนั้น" },
      { id: "p95", label: "95% — พยานมั่นใจขนาดนั้น" },
      { id: "p41", label: "ประมาณ 41%", correct: true },
      { id: "p15", label: "15% — ตามสัดส่วนรถน้ำเงินในเมือง" },
    ],
    explanation:
      "Bayes: P(น้ำเงิน|พยานว่าน้ำเงิน) = (0.15×0.80) / (0.15×0.80 + 0.85×0.20) = 0.12/0.29 ≈ 41% — สมองมักทิ้ง Base Rate (รถน้ำเงินมีน้อยตั้งแต่ต้น) แล้วเชื่อพยานตรง ๆ นี่คือ Base-Rate Neglect",
    biasName: "Base-Rate Neglect (ทิ้งอัตราฐาน ทิ้งบริบทเดิม)",
  },
];

export function PredictionLock() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [jol, setJol] = useState(50);
  const [revealed, setRevealed] = useState(false);
  const scenario = SCENARIOS[index % SCENARIOS.length];
  const pickedOption = scenario.options.find((o) => o.id === picked);
  const isCorrect = Boolean(pickedOption?.correct);

  const reveal = () => {
    if (!picked || revealed) return;
    haptic(14);
    saveCalibrationRecord({
      topic: scenario.topic,
      confidence: jol,
      correct: isCorrect,
      at: new Date().toISOString(),
    });
    setRevealed(true);
  };

  const nextScenario = () => {
    haptic(8);
    setPicked(null);
    setJol(50);
    setRevealed(false);
    setIndex((i) => i + 1);
  };

  return (
    <section aria-label="Prediction Lock" className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
      <h3 className="flex items-center gap-2 text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
        <LockIcon className="ds-icon ds-icon-sm text-[color:var(--color-bronze-dark)]" />
        ล็อกคำทายก่อนเปิดเฉลย
        <span className="text-[length:var(--type-micro)] font-normal text-[color:var(--color-stone)]">(Prediction Lock)</span>
      </h3>
      <p className="mt-1 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
        {scenario.topic}
      </p>

      <p className="mt-4 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-ink)]">
        {scenario.prompt}
      </p>

      <div className="mt-4 space-y-2" role="radiogroup" aria-label="เลือกคำทาย">
        {scenario.options.map((o) => {
          const selected = picked === o.id;
          const showCorrect = revealed && o.correct;
          const showWrong = revealed && selected && !o.correct;
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={revealed}
              onClick={() => {
                haptic(8);
                setPicked(o.id);
              }}
              className={`block w-full rounded-[var(--radius-md)] border px-3 py-2.5 text-left text-[length:var(--type-body-sm)] leading-ds-body-sm transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)] ${
                showCorrect
                  ? "border-[var(--color-success)] bg-[var(--color-paper)] font-semibold text-[color:var(--color-ink)]"
                  : showWrong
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

      <div className="mt-5">
        <label htmlFor="jol-range" className="flex items-baseline justify-between text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
          <span>มั่นใจแค่ไหนว่าจะถูก? (Judgment of Learning)</span>
          <span className="ds-num font-semibold text-[color:var(--color-bronze-dark)]">{jol}%</span>
        </label>
        <input
          id="jol-range"
          type="range"
          min={0}
          max={100}
          step={5}
          value={jol}
          disabled={revealed}
          onChange={(e) => setJol(Number(e.target.value))}
          className="mt-2 w-full accent-[#76613F]"
          aria-label="ระดับความมั่นใจ 0 ถึง 100 เปอร์เซ็นต์"
        />
      </div>

      {!revealed ? (
        <button
          type="button"
          onClick={reveal}
          disabled={!picked}
          className="mt-4 inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] bg-[var(--color-ink)] px-4 text-[length:var(--type-body-sm)] font-semibold text-[color:var(--color-paper)] transition-opacity duration-[var(--duration-fast)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
        >
          ปลดล็อกเฉลย
        </button>
      ) : (
        <div className="mt-5" aria-live="polite">
          <p className={`text-[length:var(--type-body-sm)] font-semibold leading-ds-body-sm ${isCorrect ? "text-[color:var(--color-success)]" : "text-[color:var(--color-danger)]"}`}>
            {isCorrect ? `ทายถูก — กับดักที่ซ่อนอยู่คือ ${scenario.biasName}` : `ทายพลาด — สมองเพิ่งถูก${scenario.biasName}หลอกให้เห็นแล้ว`}
          </p>
          <p className="mt-2 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-graphite)]">
            {scenario.explanation}
          </p>
          <p className="ds-num mt-2 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-stone)]">
            บันทึก JOL {jol}% ไว้เทียบความแม่นจริงในกระจกด้านล่างแล้ว
          </p>
          <button
            type="button"
            onClick={nextScenario}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] border border-[var(--color-line)] px-4 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-bronze-dark)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
          >
            ล็อกคำทายเรื่องถัดไป
          </button>
        </div>
      )}
    </section>
  );
}

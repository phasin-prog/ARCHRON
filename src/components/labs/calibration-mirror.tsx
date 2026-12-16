"use client";

import { useEffect, useState } from "react";
import {
  CALIBRATION_EVENT,
  calibrationVerdict,
  loadCalibrationRecords,
  summarizeCalibration,
  type CalibrationRecord,
} from "@/lib/learning/calibration";

// Metacognitive Calibration Mirror (Vol.04 §3) — พล็อต JOL (แกนนอน) vs ผลจริง (แกนตั้ง)
// เส้นทแยง 45° = สอบเทียบตรงสมบูรณ์; จุดเหนือเส้น = มั่นใจเกิน, ใต้เส้น = ประเมินต่ำ
export function CalibrationMirror() {
  const [records, setRecords] = useState<CalibrationRecord[]>([]);

  useEffect(() => {
    const refresh = () => setRecords(loadCalibrationRecords());
    refresh();
    window.addEventListener(CALIBRATION_EVENT, refresh);
    return () => window.removeEventListener(CALIBRATION_EVENT, refresh);
  }, []);

  const summary = summarizeCalibration(records);

  return (
    <section aria-label="กระจกสอบเทียบความมั่นใจ" className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
      <h3 className="text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
        กระจกจับโป๊ะความมั่นใจ <span className="text-[length:var(--type-micro)] font-normal text-[color:var(--color-stone)]">(Calibration Mirror)</span>
      </h3>

      {records.length === 0 ? (
        <p className="mt-3 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
          ยังไม่มีข้อมูล — เล่น Prediction Lock ข้างบนก่อน กระจกจะสะท้อนท่าทีความมั่นใจของคุณจากตรงนั้น
        </p>
      ) : (
        <>
          <svg viewBox="0 0 200 160" className="mt-4 w-full" role="img" aria-label={`กราฟสอบเทียบ ${records.length} รายการ ความแม่นยำ ${Math.round(summary.accuracy * 100)} เปอร์เซ็นต์ ความมั่นใจเฉลี่ย ${Math.round(summary.meanConfidence)} เปอร์เซ็นต์`}>
            {/* axes */}
            <line x1="28" y1="8" x2="28" y2="132" stroke="var(--color-line)" strokeWidth="1" />
            <line x1="28" y1="132" x2="192" y2="132" stroke="var(--color-line)" strokeWidth="1" />
            {/* 45° diagonal: confidence == accuracy */}
            <line x1="28" y1="132" x2="192" y2="8" stroke="var(--color-stone)" strokeWidth="1" strokeDasharray="4 3" opacity="0.7" />
            {records.map((r, i) => {
              const x = 28 + (r.confidence / 100) * 164;
              const y = r.correct ? 132 - 124 : 132;
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={4}
                  fill={r.correct ? "var(--color-success)" : "var(--color-danger)"}
                  opacity="0.85"
                >
                  <title>{`${r.topic}: มั่นใจ ${r.confidence}% — ${r.correct ? "ถูก" : "พลาด"}`}</title>
                </circle>
              );
            })}
            <text x="28" y="148" fontSize="9" fill="var(--color-stone)">มั่นใจ 0%</text>
            <text x="150" y="148" fontSize="9" fill="var(--color-stone)">100%</text>
            <text x="150" y="20" fontSize="9" fill="var(--color-stone)">เส้นทแยง = สอบเทียบตรง</text>
          </svg>

          <dl className="mt-3 grid grid-cols-3 gap-3 text-center">
            <div>
              <dt className="text-[length:var(--type-micro)] leading-ds-caption text-[color:var(--color-stone)]">จำนวนครั้ง</dt>
              <dd className="ds-num text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">{summary.count}</dd>
            </div>
            <div>
              <dt className="text-[length:var(--type-micro)] leading-ds-caption text-[color:var(--color-stone)]">แม่นจริง</dt>
              <dd className="ds-num text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">{Math.round(summary.accuracy * 100)}%</dd>
            </div>
            <div>
              <dt className="text-[length:var(--type-micro)] leading-ds-caption text-[color:var(--color-stone)]">มั่นใจเฉลี่ย</dt>
              <dd className="ds-num text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">{Math.round(summary.meanConfidence)}%</dd>
            </div>
          </dl>

          <p aria-live="polite" className="mt-4 border-t border-[var(--color-line)] pt-3 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
            {calibrationVerdict(summary)}
            {summary.bias >= 15 ? " (จุดแดงที่อยู่ขวาเยอะ = มั่นใจสูงแต่พลาด — วง Overconfidence)" : ""}
          </p>
        </>
      )}
    </section>
  );
}

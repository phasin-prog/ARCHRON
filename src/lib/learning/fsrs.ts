// FSRS-4.5 core math (Bible Vol.04 §3) - deterministic, local-only, zero deps.
// สูตรแกนจากคัมภีร์: R(t,S) = (1 + t/(9S))^-1 ; Interval(S,R) = 9S(1/R - 1)
// การอัปเดต Stability เป็นกฎ deterministic ของเราเอง (เอกสารกำกับใน VOL09 ว่า
// เป็นสูตรที่ตรวจสอบได้ด้วย test) - ไม่ได้อ้างว่าเป็นน้ำหนักทางการค้า FSRS ต้นฉบับ

export type ReviewGrade = "again" | "hard" | "good" | "easy";

export const FSRS_TARGET_RETENTION = 0.9;

/** ความน่าจะเป็นจดจำได้คงเหลือ R ใน [0,1] หลังผ่านไป t วัน ด้วย Stability S (วัน) */
export function retrievability(elapsedDays: number, stabilityDays: number): number {
  if (stabilityDays <= 0) return 0;
  const t = Math.max(0, elapsedDays);
  return 1 / (1 + t / (9 * stabilityDays));
}

/** ช่วงเวลาทบทวน (วัน) เพื่อให้การจดจำคงเหลือ ≈ targetRetention */
export function fsrsIntervalDays(stabilityDays: number, targetRetention = FSRS_TARGET_RETENTION): number {
  if (stabilityDays <= 0) return 1;
  const r = Math.min(0.99, Math.max(0.5, targetRetention));
  return Math.max(1, Math.round(9 * stabilityDays * (1 / r - 1)));
}

const INITIAL_STABILITY: Record<ReviewGrade, number> = {
  again: 0.5,
  hard: 1.2,
  good: 2.4,
  easy: 4.0,
};

export function initialStability(grade: ReviewGrade): number {
  return INITIAL_STABILITY[grade];
}

/**
 * อัปเดต Stability หลังทบทวน - deterministic:
 * - again: ลดลงเหลือ 35% ของเดิม (พื้นอย่างน้อย 0.5 วัน)
 * - hard/good/easy: ขยายตามเกรด โดย path ยาก (R ต่ำ = เกือบลืมแล้วกดได้) เพิ่มมากกว่า
 */
export function nextStability(
  prevStabilityDays: number,
  elapsedDays: number,
  grade: ReviewGrade,
): number {
  if (prevStabilityDays <= 0) return initialStability(grade);
  const r = retrievability(elapsedDays, prevStabilityDays);
  switch (grade) {
    case "again":
      return Math.max(0.5, prevStabilityDays * 0.35);
    case "hard":
      return prevStabilityDays * (1.2 + (1 - r) * 0.6);
    case "good":
      return prevStabilityDays * (2.0 + (1 - r) * 1.2);
    case "easy":
      return prevStabilityDays * (2.8 + (1 - r) * 1.6);
  }
}

/** ขั้นตอนเดียวครบวงจร: (S เดิม, เวลาผ่านไป, เกรด) → { stability ใหม่, interval วันถัดไป } */
export function fsrsReview(
  prevStabilityDays: number,
  elapsedDays: number,
  grade: ReviewGrade,
  targetRetention = FSRS_TARGET_RETENTION,
): { stabilityDays: number; intervalDays: number } {
  const stabilityDays = nextStability(prevStabilityDays, elapsedDays, grade);
  return { stabilityDays, intervalDays: fsrsIntervalDays(stabilityDays, targetRetention) };
}

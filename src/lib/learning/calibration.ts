// Metacognitive Calibration (Bible Vol.04 §3) — เก็บสถิติ JOL ในเครื่องเท่านั้น
// (localStorage) ไม่มีข้อมูลออกนอกเครื่อง: { topic, confidence 0-100, correct, at }

export interface CalibrationRecord {
  readonly topic: string;
  readonly confidence: number;
  readonly correct: boolean;
  readonly at: string;
}

const KEY = "archron:calibration:v1";
export const CALIBRATION_EVENT = "archron:calibration-changed";

export function loadCalibrationRecords(): CalibrationRecord[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as CalibrationRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveCalibrationRecord(record: CalibrationRecord): void {
  try {
    const all = [...loadCalibrationRecords(), record].slice(-200);
    localStorage.setItem(KEY, JSON.stringify(all));
    window.dispatchEvent(new Event(CALIBRATION_EVENT));
  } catch {
    // storage ไม่พร้อม — การเล่นไม่ควรพังเพราะบันทึกสถิติ
  }
}

export interface CalibrationSummary {
  readonly count: number;
  readonly accuracy: number; // 0..1
  readonly meanConfidence: number; // 0..100
  readonly bias: number; // meanConfidence - accuracy*100 (+ = มั่นใจเกิน, - = ประเมินต่ำ)
  readonly meanConfWhenCorrect: number | null;
  readonly meanConfWhenWrong: number | null;
}

export function summarizeCalibration(records: readonly CalibrationRecord[]): CalibrationSummary {
  const count = records.length;
  if (count === 0) {
    return { count: 0, accuracy: 0, meanConfidence: 0, bias: 0, meanConfWhenCorrect: null, meanConfWhenWrong: null };
  }
  const correctRecs = records.filter((r) => r.correct);
  const wrongRecs = records.filter((r) => !r.correct);
  const mean = (rs: readonly CalibrationRecord[]) =>
    rs.length ? rs.reduce((s, r) => s + r.confidence, 0) / rs.length : null;
  const accuracy = correctRecs.length / count;
  const meanConfidence = mean(records) ?? 0;
  return {
    count,
    accuracy,
    meanConfidence,
    bias: meanConfidence - accuracy * 100,
    meanConfWhenCorrect: mean(correctRecs),
    meanConfWhenWrong: mean(wrongRecs),
  };
}

export function calibrationVerdict(summary: CalibrationSummary): string {
  if (summary.count < 3) {
    return "เล่น Prediction Lock อีกสักสองสามรอบก่อน กระจกจะเริ่มสะท้อนให้ชัด";
  }
  if (summary.bias >= 15) return "คะแนนมั่นใจนำความแม่นยำไปไกล — มีแวว Overconfidence ติดตัว ลองลดความมั่นใจตัวเองลงสัก 15% ดู";
  if (summary.bias <= -15) return "ประเมินตัวเองต่ำกว่าจริง — ความรู้ที่มีอาจมากกว่าที่คิด กล้าทายให้มั่นใจขึ้นอีกหน่อยได้";
  return "ความมั่นใจกับความแม่นยำใกล้เคียงกันดี — การสอบเทียบ (calibration) ค่อนข้างตรง";
}

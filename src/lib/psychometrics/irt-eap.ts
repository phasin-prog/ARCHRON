// IRT 2PL / EAP estimator (Bible Vol.05 §3) — deterministic pure math, local-only.
// Prior N(0,1), grid quadrature Q=41 จุดบน [-4, +4] ตามคัมภีร์
// ผลลัพธ์ต้องแสดง θ พร้อม SE(θ) เสมอ (กฎข้อ 2 ของ Vol.05) และเป็น Non-Diagnostic

export interface ItemResponse {
  /** Discrimination a > 0 */
  readonly a: number;
  /** Difficulty/Threshold b */
  readonly b: number;
  /** ตอบถูก/เห็นด้วยกับทิศทางของมิติ = true */
  readonly correct: boolean;
}

export interface ThetaEstimate {
  /** EAP estimate ของ θ (มิติต่อเนื่อง ไม่ใช่กล่องประเภท) */
  readonly theta: number;
  /** Standard Error of Measurement ของการประมาณนี้ */
  readonly se: number;
}

const GRID_POINTS = 41;
const GRID_MIN = -4;
const GRID_MAX = 4;

function probCorrect(theta: number, a: number, b: number): number {
  return 1 / (1 + Math.exp(-a * (theta - b)));
}

/** Fisher Information ของข้อคำถามที่ θ ปัจจุบัน (ใช้เลือกข้อถัดไปใน CAT) */
export function fisherInformation(a: number, b: number, theta: number): number {
  const p = probCorrect(theta, a, b);
  return a * a * p * (1 - p);
}

export function estimateThetaEAP(
  responses: readonly ItemResponse[],
  gridPoints = GRID_POINTS,
): ThetaEstimate {
  if (responses.length === 0) return { theta: 0, se: 1 };
  const step = (GRID_MAX - GRID_MIN) / (gridPoints - 1);
  const logPosts: number[] = [];
  let maxLog = -Infinity;
  for (let i = 0; i < gridPoints; i++) {
    const theta = GRID_MIN + i * step;
    let logPost = -0.5 * theta * theta;
    for (const r of responses) {
      const p = probCorrect(theta, r.a, r.b);
      logPost += Math.log(r.correct ? p : 1 - p);
    }
    logPosts.push(logPost);
    if (logPost > maxLog) maxLog = logPost;
  }
  let sumW = 0;
  let sumThetaW = 0;
  let sumTheta2W = 0;
  for (let i = 0; i < gridPoints; i++) {
    const theta = GRID_MIN + i * step;
    const w = Math.exp(logPosts[i] - maxLog);
    sumW += w;
    sumThetaW += theta * w;
    sumTheta2W += theta * theta * w;
  }
  if (sumW === 0) return { theta: 0, se: 1 };
  const theta = sumThetaW / sumW;
  const variance = Math.max(0, sumTheta2W / sumW - theta * theta);
  return { theta, se: Math.sqrt(variance) };
}

export interface CandidateItem {
  readonly id: string;
  readonly a: number;
  readonly b: number;
}

/** CAT: เลือกข้อที่ให้ Fisher Information สูงสุดที่ θ ปัจจุบัน จากข้อที่ยังไม่ตอบ */
export function selectNextItem(
  candidates: readonly CandidateItem[],
  answeredIds: ReadonlySet<string>,
  theta: number,
): CandidateItem | null {
  let best: CandidateItem | null = null;
  let bestInfo = -1;
  for (const item of candidates) {
    if (answeredIds.has(item.id)) continue;
    const info = fisherInformation(item.a, item.b, theta);
    if (info > bestInfo) {
      bestInfo = info;
      best = item;
    }
  }
  return best;
}

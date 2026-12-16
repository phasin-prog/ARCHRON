// Learning Logic Layer - Spaced Repetition Scheduler (PRD Sec 16.4, Bible Vol.04)
// ใช้ FSRS core (src/lib/learning/fsrs.ts) คำนวณ interval; easeFactor เก็บไว้เพื่อ
// แสดงผล/compat กับข้อมูลเดิม ไม่ใช่ตัวขับระยะทบทวนอีกต่อไป

import type { FlashcardRecord, ReviewRating } from "@/lib/persistence/indexed-db";
import type { FlashcardSeedItem } from "@/types/content-schemas";
import { fsrsReview, initialStability } from "./fsrs";

export function seedToFlashcardRecord(seed: FlashcardSeedItem, now = new Date()): FlashcardRecord {
  const iso = now.toISOString();
  return {
    id: seed.id,
    front: seed.front,
    back: seed.back,
    explanation: seed.explanation,
    source: seed.source,
    tags: seed.tags,
    difficulty: seed.difficulty,
    intervalDays: 0,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: iso,
    createdAt: iso,
    reviewHistory: [],
  };
}

export function scheduleNextReview(
  card: FlashcardRecord,
  rating: ReviewRating,
  now = new Date()
): FlashcardRecord {
  let { easeFactor, repetitions } = card;

  const lastHistory = card.reviewHistory[card.reviewHistory.length - 1];
  const lastAt = lastHistory ? new Date(lastHistory.reviewedAt).getTime() : new Date(card.createdAt).getTime();
  const elapsedDays = Math.max(0, (now.getTime() - lastAt) / (24 * 60 * 60 * 1000));
  const prevStability = card.intervalDays > 0 ? card.intervalDays : 0;

  const { stabilityDays, intervalDays: nextInterval } =
    prevStability > 0
      ? fsrsReview(prevStability, elapsedDays, rating)
      : { stabilityDays: initialStability(rating), intervalDays: Math.max(1, Math.round(initialStability(rating))) };
  const intervalDays = nextInterval;
  void stabilityDays;

  if (rating === "again") {
    repetitions = 0;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
  } else if (rating === "hard") {
    repetitions += 1;
    easeFactor = Math.max(1.3, easeFactor - 0.1);
  } else if (rating === "good") {
    repetitions += 1;
  } else {
    // easy
    repetitions += 1;
    easeFactor = Math.min(3.0, easeFactor + 0.1);
  }

  const next = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);

  return {
    ...card,
    intervalDays,
    easeFactor: Number(easeFactor.toFixed(2)),
    repetitions,
    nextReviewDate: next.toISOString(),
    reviewHistory: [
      ...card.reviewHistory,
      { reviewedAt: now.toISOString(), rating },
    ],
  };
}

export function isCardDue(card: FlashcardRecord, now = new Date()): boolean {
  return new Date(card.nextReviewDate).getTime() <= now.getTime();
}

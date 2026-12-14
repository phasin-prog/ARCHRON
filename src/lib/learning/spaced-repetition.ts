// Learning Logic Layer — Spaced Repetition Scheduler (PRD Sec 16.4)
// Simplified SM-2 style interval scheduling for browser-local flashcards.

import type { FlashcardRecord, ReviewRating } from "@/lib/persistence/indexed-db";
import type { FlashcardSeedItem } from "@/types/content-schemas";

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
  let { intervalDays, easeFactor, repetitions } = card;

  if (rating === "again") {
    repetitions = 0;
    intervalDays = 1;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
  } else if (rating === "hard") {
    repetitions += 1;
    intervalDays = repetitions === 1 ? 1 : Math.max(2, Math.round(intervalDays * 1.2));
    easeFactor = Math.max(1.3, easeFactor - 0.1);
  } else if (rating === "good") {
    repetitions += 1;
    if (repetitions === 1) intervalDays = 1;
    else if (repetitions === 2) intervalDays = 4;
    else intervalDays = Math.round(intervalDays * easeFactor);
  } else {
    // easy
    repetitions += 1;
    if (repetitions === 1) intervalDays = 3;
    else intervalDays = Math.round(intervalDays * easeFactor * 1.3);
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

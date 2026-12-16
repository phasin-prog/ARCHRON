import { describe, it, expect } from "vitest";
import {
  isCardDue,
  scheduleNextReview,
  seedToFlashcardRecord,
} from "@/lib/learning/spaced-repetition";
import { gradeExercise } from "@/lib/learning/assessment";
import type { ExerciseItem } from "@/types/content-schemas";

describe("Spaced Repetition Scheduler", () => {
  const baseDate = new Date("2026-12-14T00:00:00.000Z");

  it("creates a due flashcard record from seed", () => {
    const card = seedToFlashcardRecord(
      {
        id: "test-1",
        front: "Q",
        back: "A",
        tags: [],
        difficulty: "beginner",
      },
      baseDate
    );
    expect(isCardDue(card, baseDate)).toBe(true);
  });

  it("resets interval on 'again' and increases interval on 'good' / 'easy'", () => {
    let card = seedToFlashcardRecord(
      { id: "test-2", front: "Q", back: "A", tags: [], difficulty: "beginner" },
      baseDate
    );
    card = scheduleNextReview(card, "good", baseDate);
    // FSRS (Bible Vol.04): initial stability ของ good = 2.4 วัน → interval รอบแรก 2 วัน (เดิม SM-2 = 1)
    expect(card.intervalDays).toBe(2);
    expect(card.repetitions).toBe(1);

    card = scheduleNextReview(card, "good", baseDate);
    expect(card.intervalDays).toBe(4);
    expect(card.repetitions).toBe(2);

    const reset = scheduleNextReview(card, "again", baseDate);
    expect(reset.intervalDays).toBe(1);
    expect(reset.repetitions).toBe(0);
  });
});

describe("Exercise & Knowledge Check Grading", () => {
  it("auto-grades multiple-choice accurately", () => {
    const ex: ExerciseItem = {
      id: "ex-1",
      type: "multiple-choice",
      category: "knowledge-check",
      prompt: "Test?",
      options: ["A", "B"],
      correctAnswers: ["A"],
      explanation: "Because A",
      allowRetry: true,
    };
    expect(gradeExercise(ex, ["A"]).isCorrect).toBe(true);
    expect(gradeExercise(ex, ["B"]).isCorrect).toBe(false);
  });

  it("handles reflection exercises without auto-grading as right/wrong", () => {
    const ex: ExerciseItem = {
      id: "ex-2",
      type: "reflection",
      category: "practice-exercise",
      prompt: "Reflect",
      explanation: "Self reflection",
      allowRetry: true,
    };
    const res = gradeExercise(ex, ["My thoughts"]);
    expect(res.autoGraded).toBe(false);
    expect(res.isCorrect).toBe(true);
  });
});

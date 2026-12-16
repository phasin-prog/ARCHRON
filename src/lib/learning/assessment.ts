// Learning Logic Layer - Exercise & Knowledge Check Grading (PRD Sec 15)

import type { ExerciseItem } from "@/types/content-schemas";

export type GradeResult = {
  autoGraded: boolean;
  isCorrect: boolean;
  explanation: string;
};

export function gradeExercise(
  exercise: ExerciseItem,
  selectedAnswers: string[]
): GradeResult {
  if (exercise.type === "reflection" || exercise.type === "short-answer") {
    return {
      autoGraded: false,
      isCorrect: selectedAnswers.some((a) => a.trim().length > 0),
      explanation: exercise.explanation,
    };
  }

  const expected = new Set((exercise.correctAnswers ?? []).map((s) => s.trim()));
  const actual = new Set(selectedAnswers.map((s) => s.trim()));

  if (expected.size === 0) {
    return {
      autoGraded: false,
      isCorrect: false,
      explanation: exercise.explanation,
    };
  }

  const isCorrect =
    expected.size === actual.size &&
    [...expected].every((item) => actual.has(item));

  return {
    autoGraded: true,
    isCorrect,
    explanation: exercise.explanation,
  };
}

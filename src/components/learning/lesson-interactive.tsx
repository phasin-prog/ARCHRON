"use client";

import { useEffect, useState } from "react";
import type { ExerciseItem } from "@/types/content-schemas";
import { gradeExercise, type GradeResult } from "@/lib/learning/assessment";
import {
  getRecord,
  putRecord,
  type LessonProgressRecord,
  type LessonStatus,
} from "@/lib/persistence/indexed-db";

const CATEGORY_BADGE: Record<string, string> = {
  "knowledge-check": "Knowledge Check (ตรวจสอบความเข้าใจ)",
  "practice-exercise": "Practice Exercise (แบบฝึกหัด)",
  "formal-assessment": "Formal Assessment",
};

export function LessonInteractive({
  lessonSlug,
  courseSlug,
  exercises,
}: {
  lessonSlug: string;
  courseSlug: string;
  exercises: ExerciseItem[];
}) {
  const [status, setStatus] = useState<LessonStatus>("not-started");
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [results, setResults] = useState<Record<string, GradeResult>>({});

  useEffect(() => {
    let active = true;
    getRecord<LessonProgressRecord>("progress", lessonSlug).then((rec) => {
      if (!active) return;
      if (rec) {
        setStatus(rec.status);
      } else {
        setStatus("in-progress");
        putRecord<LessonProgressRecord>("progress", {
          lessonSlug,
          courseSlug,
          status: "in-progress",
          updatedAt: new Date().toISOString(),
        });
      }
    });
    return () => {
      active = false;
    };
  }, [lessonSlug, courseSlug]);

  const toggleCompletion = async () => {
    const next: LessonStatus = status === "completed" ? "in-progress" : "completed";
    setStatus(next);
    await putRecord<LessonProgressRecord>("progress", {
      lessonSlug,
      courseSlug,
      status: next,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleSelect = (ex: ExerciseItem, option: string) => {
    if (ex.type === "multiple-select") {
      const current = answers[ex.id] ?? [];
      const next = current.includes(option)
        ? current.filter((x) => x !== option)
        : [...current, option];
      setAnswers((prev) => ({ ...prev, [ex.id]: next }));
    } else {
      setAnswers((prev) => ({ ...prev, [ex.id]: [option] }));
    }
  };

  const handleCheck = (ex: ExerciseItem) => {
    const selected = answers[ex.id] ?? [];
    const res = gradeExercise(ex, selected);
    setResults((prev) => ({ ...prev, [ex.id]: res }));
  };

  return (
    <div className="space-y-8">
      {exercises.length > 0 && (
        <section className="space-y-5">
          <div>
            <h2 className="font-heading text-xl font-semibold text-text-heading">
              แบบฝึกหัดและตรวจสอบความเข้าใจ
            </h2>
            <p className="mt-1 text-xs text-text-secondary">
              หมายเหตุ: การทำแบบฝึกหัดผ่านมีไว้เพื่อทบทวนความเข้าใจ ไม่ได้เป็นเครื่องรับรองความเชี่ยวชาญในศาสตร์นั้น
            </p>
          </div>

          {exercises.map((ex, idx) => {
            const selected = answers[ex.id] ?? [];
            const res = results[ex.id];
            return (
              <div key={ex.id} className="rounded-2xl border border-border bg-bg-card p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                    {CATEGORY_BADGE[ex.category] ?? ex.category}
                  </span>
                  <span className="text-xs text-text-secondary">ข้อที่ {idx + 1}</span>
                </div>

                <p className="font-serif text-base font-medium text-text-heading">{ex.prompt}</p>

                {ex.options && ex.options.length > 0 ? (
                  <div className="space-y-2">
                    {ex.options.map((opt) => {
                      const checked = selected.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelect(ex, opt)}
                          className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                            checked
                              ? "border-accent bg-accent/10 text-text-heading font-medium"
                              : "border-border bg-bg text-text-body hover:border-accent/40"
                          }`}
                        >
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              checked ? "border-accent bg-accent" : "border-text-secondary/50"
                            }`}
                          />
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <textarea
                    rows={3}
                    value={selected[0] ?? ""}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [ex.id]: [e.target.value] }))}
                    placeholder="พิมพ์คำตอบหรือบันทึกความคิดของคุณ..."
                    className="w-full rounded-xl border border-border bg-bg p-3 text-sm text-text-heading focus:border-accent focus:outline-none"
                  />
                )}

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleCheck(ex)}
                    disabled={selected.length === 0 || selected.every((s) => !s.trim())}
                    className="rounded-full bg-accent px-5 py-2 text-xs font-semibold text-text-inverse disabled:opacity-40"
                  >
                    {ex.type === "reflection" || ex.type === "short-answer"
                      ? "บันทึกคำตอบ"
                      : "ตรวจคำตอบ"}
                  </button>
                  {res && ex.allowRetry && (
                    <button
                      type="button"
                      onClick={() => {
                        setResults((prev) => {
                          const copy = { ...prev };
                          delete copy[ex.id];
                          return copy;
                        });
                      }}
                      className="text-xs text-text-secondary hover:text-accent"
                    >
                      ทำซ้ำ
                    </button>
                  )}
                </div>

                {res && (
                  <div
                    className={`rounded-[var(--radius-md)] border p-4 text-[length:var(--type-body-sm)] ${
                      !res.autoGraded
                        ? "border-[var(--color-line)] bg-[var(--color-paper)] text-[color:var(--color-ink)]"
                        : res.isCorrect
                        ? "border-[var(--color-success)]/40 bg-[var(--color-success)]/10 text-[color:var(--color-ink)]"
                        : "border-[var(--color-warning)]/40 bg-[var(--color-warning)]/10 text-[color:var(--color-ink)]"
                    }`}
                  >
                    {res.autoGraded && (
                      <p className="font-semibold">
                        {res.isCorrect ? "ถูกต้อง" : "ยังไม่ตรงกับเฉลย"}
                      </p>
                    )}
                    <p className="mt-1 text-text-body">{res.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* Mark as Complete */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-bg-card p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-serif text-base font-semibold text-text-heading">
            สถานะบทเรียน: {status === "completed" ? "เรียนจบแล้ว (Completed)" : "กำลังศึกษา (In Progress)"}
          </p>
          <p className="mt-1 text-xs text-text-secondary">
            ความก้าวหน้าจะถูกบันทึกไว้ในเบราว์เซอร์ของอุปกรณ์นี้
          </p>
        </div>
        <button
          type="button"
          onClick={toggleCompletion}
          className={`min-h-[44px] rounded-[var(--radius-md)] px-5 py-2.5 text-[length:var(--type-body-sm)] font-semibold transition-colors cursor-pointer ${
            status === "completed"
              ? "border border-[var(--color-success)]/40 bg-[var(--color-success)]/10 text-[color:var(--color-success)]"
              : "bg-[var(--color-ink)] text-[color:var(--color-paper)] hover:bg-[var(--color-graphite)]"
          }`}
        >
          {status === "completed" ? "เรียนจบแล้ว (คลิกเพื่อยกเลิก)" : "ทำเครื่องหมายว่าเรียนจบ (Mark as Complete)"}
        </button>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { FLASHCARD_SEEDS } from "@/lib/content/core/seeds/learning";
import {
  deleteRecord,
  getAllRecords,
  putRecord,
  type FlashcardRecord,
  type ReviewRating,
} from "@/lib/persistence/indexed-db";
import {
  isCardDue,
  scheduleNextReview,
  seedToFlashcardRecord,
} from "@/lib/learning/spaced-repetition";

export function FlashcardsStudio() {
  const [cards, setCards] = useState<FlashcardRecord[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [frontInput, setFrontInput] = useState("");
  const [backInput, setBackInput] = useState("");
  const [sourceInput, setSourceInput] = useState("");
  const [showCreator, setShowCreator] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const existing = await getAllRecords<FlashcardRecord>("flashcards");
      if (!active) return;
      if (existing.length === 0) {
        const seeded = FLASHCARD_SEEDS.map((s) => seedToFlashcardRecord(s));
        for (const c of seeded) {
          await putRecord("flashcards", c);
        }
        if (active) setCards(seeded);
      } else {
        setCards(existing);
      }
      setLoaded(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  const dueCards = useMemo(() => cards.filter((c) => isCardDue(c)), [cards]);
  const current = dueCards[0];

  const handleRate = async (rating: ReviewRating) => {
    if (!current) return;
    const updated = scheduleNextReview(current, rating);
    await putRecord("flashcards", updated);
    setCards((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    setFlipped(false);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!frontInput.trim() || !backInput.trim()) return;
    const now = new Date().toISOString();
    const newCard: FlashcardRecord = {
      id: `custom-${Date.now()}`,
      front: frontInput.trim(),
      back: backInput.trim(),
      source: sourceInput.trim() || "บันทึกส่วนตัว",
      tags: ["custom"],
      difficulty: "beginner",
      intervalDays: 0,
      easeFactor: 2.5,
      repetitions: 0,
      nextReviewDate: now,
      createdAt: now,
      reviewHistory: [],
    };
    await putRecord("flashcards", newCard);
    setCards((prev) => [newCard, ...prev]);
    setFrontInput("");
    setBackInput("");
    setSourceInput("");
    setShowCreator(false);
  };

  const handleDelete = async (id: string) => {
    await deleteRecord("flashcards", id);
    setCards((prev) => prev.filter((c) => c.id !== id));
  };

  if (!loaded) {
    return <div className="h-64 animate-pulse rounded-2xl bg-bg-card" />;
  }

  return (
    <div className="space-y-8">
      {/* Status & Create Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-bg-card p-5">
        <div className="flex flex-wrap gap-6 text-sm">
          <div>
            <span className="text-text-secondary">ถึงกำหนดทบทวน: </span>
            <span className="font-semibold text-accent">{dueCards.length} ใบ</span>
          </div>
          <div>
            <span className="text-text-secondary">แฟลชการ์ดทั้งหมด: </span>
            <span className="font-semibold text-text-heading">{cards.length} ใบ</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowCreator((v) => !v)}
          className="rounded-full border border-accent/40 px-4 py-2 text-xs font-medium text-accent hover:bg-accent/10"
        >
          {showCreator ? "ปิดฟอร์มสร้างการ์ด" : "+ สร้างแฟลชการ์ดใหม่"}
        </button>
      </div>

      {/* Create Form */}
      {showCreator && (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-border bg-bg-card p-6 space-y-4"
        >
          <h2 className="font-heading text-lg font-semibold text-text-heading">
            สร้างแฟลชการ์ดใหม่
          </h2>
          <div>
            <label className="block text-xs font-medium text-text-secondary">
              ด้านหน้า (คำถาม / แนวคิด)
            </label>
            <input
              type="text"
              required
              value={frontInput}
              onChange={(e) => setFrontInput(e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm text-text-heading"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary">
              ด้านหลัง (คำตอบ / คำอธิบาย)
            </label>
            <textarea
              required
              rows={3}
              value={backInput}
              onChange={(e) => setBackInput(e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm text-text-heading"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary">
              แหล่งที่มา (ไม่บังคับ)
            </label>
            <input
              type="text"
              value={sourceInput}
              onChange={(e) => setSourceInput(e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm text-text-heading"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-text-inverse"
          >
            บันทึกแฟลชการ์ด
          </button>
        </form>
      )}

      {/* Active Review Card */}
      {current ? (
        <div className="rounded-2xl border border-border bg-bg-card p-6 sm:p-10 text-center space-y-6">
          <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            {flipped ? "คำตอบ (Back)" : "คำถาม (Front)"}
          </span>

          <div className="min-h-[120px] flex flex-col items-center justify-center">
            <p className="font-serif text-xl font-semibold text-text-heading sm:text-2xl">
              {flipped ? current.back : current.front}
            </p>
            {flipped && current.explanation && (
              <p className="mt-3 max-w-xl text-sm text-text-secondary">{current.explanation}</p>
            )}
            {flipped && current.source && (
              <p className="mt-2 text-xs text-accent">อ้างอิง: {current.source}</p>
            )}
          </div>

          {!flipped ? (
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="rounded-full bg-accent px-8 py-3 text-sm font-semibold text-text-inverse"
            >
              แสดงคำตอบ (Reveal Answer)
            </button>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-text-secondary">
                ประเมินความจำของคุณเพื่อจัดตารางทบทวนครั้งถัดไป:
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleRate("again")}
                  className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300"
                >
                  จำไม่ได้ (Again · 1 วัน)
                </button>
                <button
                  type="button"
                  onClick={() => handleRate("hard")}
                  className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-700 dark:text-amber-300"
                >
                  ยาก (Hard)
                </button>
                <button
                  type="button"
                  onClick={() => handleRate("good")}
                  className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-semibold text-accent"
                >
                  จำได้ (Good)
                </button>
                <button
                  type="button"
                  onClick={() => handleRate("easy")}
                  className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                >
                  ง่ายมาก (Easy)
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-bg-card p-10 text-center">
          <p className="font-serif text-xl font-semibold text-text-heading">
            ทบทวนครบทั้งหมดสำหรับวันนี้แล้ว!
          </p>
          <p className="mt-2 text-sm text-text-secondary">
            ระบบจะแจ้งเตือนรายการที่ถึงกำหนดทบทวนอีกครั้งตามรอบ Spaced Repetition หรือคุณสามารถสร้างการ์ดเพิ่มได้
          </p>
        </div>
      )}

      {/* Deck List */}
      <section className="space-y-3">
        <h2 className="font-heading text-lg font-semibold text-text-heading">
          คลังแฟลชการ์ดทั้งหมด ({cards.length})
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {cards.map((c) => (
            <div
              key={c.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-bg-card p-4"
            >
              <div>
                <p className="font-serif text-sm font-semibold text-text-heading">{c.front}</p>
                <p className="mt-1 text-xs text-text-secondary line-clamp-2">{c.back}</p>
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-text-secondary">
                <span>
                  ทบทวนถัดไป: {new Date(c.nextReviewDate).toLocaleDateString("th-TH")}
                </span>
                <button
                  type="button"
                  onClick={() => handleDelete(c.id)}
                  className="text-rose-600 hover:underline"
                >
                  ลบ
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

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
    return <div className="h-64 animate-pulse rounded-[var(--radius-lg)] bg-[var(--color-white)]" />;
  }

  return (
    <div className="space-y-8">
      {/* Status & Create Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
        <div className="flex flex-wrap gap-6 text-[length:var(--type-body-sm)]">
          <div>
            <span className="text-[color:var(--color-graphite)]">ถึงกำหนดทบทวน: </span>
            <span className="font-semibold text-[color:var(--color-bronze-dark)]">{dueCards.length} ใบ</span>
          </div>
          <div>
            <span className="text-[color:var(--color-graphite)]">แฟลชการ์ดทั้งหมด: </span>
            <span className="font-semibold text-[color:var(--color-ink)]">{cards.length} ใบ</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowCreator((v) => !v)}
          className="rounded-full border border-[var(--color-bronze-dark)]/40 px-4 py-2 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)] hover:bg-[var(--color-bronze-dark)]/10"
        >
          {showCreator ? "ปิดฟอร์มสร้างการ์ด" : "+ สร้างแฟลชการ์ดใหม่"}
        </button>
      </div>

      {/* Create Form */}
      {showCreator && (
        <form
          onSubmit={handleCreate}
          className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6 space-y-4"
        >
          <h2 className="font-serif text-[length:var(--type-body-lg)] font-semibold text-[color:var(--color-ink)]">
            สร้างแฟลชการ์ดใหม่
          </h2>
          <div>
            <label htmlFor="fc-front" className="block text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite)]">
              ด้านหน้า (คำถาม / แนวคิด)
            </label>
            <input
              id="fc-front"
              type="text"
              required
              value={frontInput}
              onChange={(e) => setFrontInput(e.target.value)}
              className="mt-1 h-[44px] w-full rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] px-3 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="fc-back" className="block text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite)]">
              ด้านหลัง (คำตอบ / คำอธิบาย)
            </label>
            <textarea
              id="fc-back"
              required
              rows={3}
              value={backInput}
              onChange={(e) => setBackInput(e.target.value)}
              className="mt-1 w-full rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] px-3 py-2 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="fc-source" className="block text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite)]">
              แหล่งที่มา (ไม่บังคับ)
            </label>
            <input
              id="fc-source"
              type="text"
              value={sourceInput}
              onChange={(e) => setSourceInput(e.target.value)}
              className="mt-1 h-[44px] w-full rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] px-3 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-10 rounded-[var(--radius-md)] bg-[var(--color-ink)] px-5 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-paper)] transition-colors hover:bg-[var(--color-graphite)] cursor-pointer"
          >
            บันทึกแฟลชการ์ด
          </button>
        </form>
      )}

      {/* Active Review Card */}
      {current ? (
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6 sm:p-10 text-center space-y-6">
          <span className="inline-block rounded-full bg-[var(--color-bronze-dark)]/10 px-3 py-1 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)]">
            {flipped ? "คำตอบ (Back)" : "คำถาม (Front)"}
          </span>

          <div className="min-h-[120px] flex flex-col items-center justify-center">
            <p className="font-serif text-[length:var(--type-h4)] font-semibold text-[color:var(--color-ink)] sm:text-[length:var(--type-h3)]">
              {flipped ? current.back : current.front}
            </p>
            {flipped && current.explanation && (
              <p className="mt-3 max-w-xl text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]">{current.explanation}</p>
            )}
            {flipped && current.source && (
              <p className="mt-2 text-[length:var(--type-caption)] text-[color:var(--color-bronze-dark)]">อ้างอิง: {current.source}</p>
            )}
          </div>

          {!flipped ? (
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="rounded-full bg-[var(--color-bronze-dark)] px-8 py-3 text-[length:var(--type-body-sm)] font-semibold text-[color:var(--color-paper)]"
            >
              แสดงคำตอบ (Reveal Answer)
            </button>
          ) : (
            <div className="space-y-3">
              <p className="text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
                ประเมินความจำของคุณเพื่อจัดตารางทบทวนครั้งถัดไป:
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleRate("again")}
                  className="ds-num min-h-[40px] rounded-[var(--radius-md)] border border-[var(--color-danger)]/40 bg-[var(--color-danger)]/10 px-4 py-2 text-[length:var(--type-caption)] font-semibold text-[color:var(--color-danger)] cursor-pointer"
                >
                  จำไม่ได้ (Again · 1 วัน)
                </button>
                <button
                  type="button"
                  onClick={() => handleRate("hard")}
                  className="ds-num min-h-[40px] rounded-[var(--radius-md)] border border-[var(--color-warning)]/40 bg-[var(--color-warning)]/10 px-4 py-2 text-[length:var(--type-caption)] font-semibold text-[color:var(--color-warning)] cursor-pointer"
                >
                  ยาก (Hard)
                </button>
                <button
                  type="button"
                  onClick={() => handleRate("good")}
                  className="ds-num min-h-[40px] rounded-[var(--radius-md)] border border-[var(--color-bronze)]/50 bg-[var(--color-paper)] px-4 py-2 text-[length:var(--type-caption)] font-semibold text-[color:var(--color-bronze-dark)] cursor-pointer"
                >
                  จำได้ (Good)
                </button>
                <button
                  type="button"
                  onClick={() => handleRate("easy")}
                  className="ds-num min-h-[40px] rounded-[var(--radius-md)] border border-[var(--color-success)]/40 bg-[var(--color-success)]/10 px-4 py-2 text-[length:var(--type-caption)] font-semibold text-[color:var(--color-success)] cursor-pointer"
                >
                  ง่ายมาก (Easy)
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-10 text-center">
          <p className="font-serif text-[length:var(--type-h4)] font-semibold text-[color:var(--color-ink)]">
            ทบทวนครบทั้งหมดสำหรับวันนี้แล้ว!
          </p>
          <p className="mt-2 text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]">
            ระบบจะแจ้งเตือนรายการที่ถึงกำหนดทบทวนอีกครั้งตามรอบ Spaced Repetition หรือคุณสามารถสร้างการ์ดเพิ่มได้
          </p>
        </div>
      )}

      {/* Deck List */}
      <section className="space-y-3">
        <h2 className="font-serif text-[length:var(--type-body-lg)] font-semibold text-[color:var(--color-ink)]">
          คลังแฟลชการ์ดทั้งหมด ({cards.length})
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {cards.map((c) => (
            <div
              key={c.id}
              className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-4"
            >
              <div>
                <p className="font-serif text-[length:var(--type-body-sm)] font-semibold text-[color:var(--color-ink)]">{c.front}</p>
                <p className="mt-1 text-[length:var(--type-caption)] text-[color:var(--color-graphite)] line-clamp-2">{c.back}</p>
              </div>
              <div className="mt-3 flex items-center justify-between text-[length:var(--type-micro)] text-[color:var(--color-graphite)]">
                <span>
                  ทบทวนถัดไป: {new Date(c.nextReviewDate).toLocaleDateString("th-TH")}
                </span>
                <button
                  type="button"
                  onClick={() => handleDelete(c.id)}
                  className="min-h-[36px] px-2.5 text-[length:var(--type-caption)] font-medium text-[color:var(--color-danger)] hover:underline cursor-pointer"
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

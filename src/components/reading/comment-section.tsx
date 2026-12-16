"use client";

import { useEffect, useState } from "react";
import { EditIcon, LocalVaultIcon, CloseIcon } from "@/components/icons";

interface LocalNote {
  id: string;
  body: string;
  createdAt: string;
}

function storageKey(section: string, slug: string) {
  return `archron:marginalia:${section}:${slug}`;
}

function fmt(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("th-TH", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

/**
 * 100% Local-First Personal Marginalia / Reflections (Bible Vol.08 Zero-API)
 * เก็บบันทึกการอ่านไว้ในเครื่องผู้ใช้เท่านั้น ไม่มี Server PII หรือบัญชี Cloud
 */
export function CommentSection({
  section,
  slug,
}: {
  section: string;
  slug: string;
}) {
  const [notes, setNotes] = useState<LocalNote[]>([]);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey(section, slug));
      setNotes(raw ? (JSON.parse(raw) as LocalNote[]) : []);
    } catch {
      setNotes([]);
    }
  }, [section, slug]);

  const persist = (next: LocalNote[]) => {
    setNotes(next);
    try {
      window.localStorage.setItem(storageKey(section, slug), JSON.stringify(next));
    } catch {
      // storage full or disabled
    }
  };

  const handleAdd = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    const next: LocalNote[] = [
      { id: `${Date.now()}`, body: trimmed, createdAt: new Date().toISOString() },
      ...notes,
    ];
    persist(next);
    setDraft("");
  };

  const handleDelete = (id: string) => {
    persist(notes.filter((n) => n.id !== id));
  };

  return (
    <section
      aria-label="บันทึกขอบหน้าหนังสือส่วนตัว"
      className="mt-14 border-t border-[var(--color-line)] pt-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-serif text-[length:var(--type-h3)] font-semibold leading-ds-h3 text-[color:var(--color-ink)]">
          <EditIcon className="ds-icon ds-icon-sm text-[color:var(--color-bronze-dark)]" />
          บันทึกขอบหน้าส่วนตัว (Marginalia)
        </h2>
        <span className="inline-flex items-center gap-1.5 text-[length:var(--type-micro)] text-[color:var(--color-stone)]">
          <LocalVaultIcon className="ds-icon ds-icon-xs" />
          เก็บเฉพาะในเครื่องนี้ · Zero-API
        </span>
      </div>

      <div className="mt-4">
        <label htmlFor={`marginalia-${slug}`} className="sr-only">
          เขียนบันทึกหรือข้อสังเกตส่วนตัว
        </label>
        <textarea
          id={`marginalia-${slug}`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={3}
          maxLength={1000}
          placeholder="จดข้อสังเกต คำถามโต้แย้ง หรือความเชื่อมโยงกับประสบการณ์ของคุณ..."
          className="w-full resize-y rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] p-3 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-ink)] placeholder:text-[color:var(--color-stone)]"
        />
        <div className="mt-2 flex justify-end">
          <button
            type="button"
            onClick={handleAdd}
            disabled={!draft.trim()}
            className="inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] bg-[var(--color-ink)] px-4 py-2 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-white)] disabled:opacity-40"
          >
            บันทึกโน้ต
          </button>
        </div>
      </div>

      {notes.length > 0 ? (
        <ul className="mt-6 space-y-3">
          {notes.map((n) => (
            <li
              key={n.id}
              className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="whitespace-pre-wrap text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-ink)]">
                  {n.body}
                </p>
                <button
                  type="button"
                  onClick={() => handleDelete(n.id)}
                  aria-label="ลบบันทึกนี้"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-[color:var(--color-stone)] hover:text-[color:var(--color-ink)]"
                >
                  <CloseIcon className="ds-icon ds-icon-xs" />
                </button>
              </div>
              <p className="mt-2 text-[length:var(--type-micro)] text-[color:var(--color-stone)]">
                {fmt(n.createdAt)}
              </p>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

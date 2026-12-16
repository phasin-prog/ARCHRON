"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import {
  deleteRecord,
  getAllRecords,
  putRecord,
  type BookmarkRecord,
  type FlashcardRecord,
  type LessonProgressRecord,
  type NoteRecord,
} from "@/lib/persistence/indexed-db";
import {
  clearAllPersonalData,
  exportPersonalData,
  importPersonalData,
} from "@/lib/persistence/backup";

type Tab = "bookmarks" | "notes" | "progress";

export default function MyLearningPage() {
  const [tab, setTab] = useState<Tab>("bookmarks");
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [notes, setNotes] = useState<NoteRecord[]>([]);
  const [progress, setProgress] = useState<LessonProgressRecord[]>([]);
  const [flashcards, setFlashcards] = useState<FlashcardRecord[]>([]);
  const [typeFilter, setTypeFilter] = useState("all");

  // Note editor state
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const reloadAll = async () => {
    const [b, n, p, f] = await Promise.all([
      getAllRecords<BookmarkRecord>("bookmarks"),
      getAllRecords<NoteRecord>("notes"),
      getAllRecords<LessonProgressRecord>("progress"),
      getAllRecords<FlashcardRecord>("flashcards"),
    ]);
    setBookmarks(b.sort((x, y) => y.savedAt.localeCompare(x.savedAt)));
    setNotes(n.sort((x, y) => y.updatedAt.localeCompare(x.updatedAt)));
    setProgress(p);
    setFlashcards(f);
  };

  useEffect(() => {
    let active = true;
    (async () => {
      const [b, n, p, f] = await Promise.all([
        getAllRecords<BookmarkRecord>("bookmarks"),
        getAllRecords<NoteRecord>("notes"),
        getAllRecords<LessonProgressRecord>("progress"),
        getAllRecords<FlashcardRecord>("flashcards"),
      ]);
      if (!active) return;
      setBookmarks(b.sort((x, y) => y.savedAt.localeCompare(x.savedAt)));
      setNotes(n.sort((x, y) => y.updatedAt.localeCompare(x.updatedAt)));
      setProgress(p);
      setFlashcards(f);
    })();
    return () => {
      active = false;
    };
  }, []);

  const saveNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteBody.trim()) return;
    const now = new Date().toISOString();
    const existing = notes.find((n) => n.id === editingId);
    const rec: NoteRecord = {
      id: editingId ?? `note-${Date.now()}`,
      articleSlug: existing?.articleSlug ?? "general",
      articleTitle: existing?.articleTitle,
      title: noteTitle.trim(),
      body: noteBody.trim(),
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };
    await putRecord("notes", rec);
    setNoteTitle("");
    setNoteBody("");
    setEditingId(null);
    await reloadAll();
  };

  const handleExport = async () => {
    const data = await exportPersonalData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `archron-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg("ส่งออกไฟล์สำรองข้อมูลเรียบร้อยแล้ว");
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = await importPersonalData(text);
    if (res.ok) {
      await reloadAll();
      setStatusMsg("นำเข้าข้อมูลเรียบร้อยแล้ว");
    } else {
      setStatusMsg(res.error ?? "นำเข้าข้อมูลไม่สำเร็จ");
    }
    e.target.value = "";
  };

  const handleClear = async () => {
    await clearAllPersonalData();
    await reloadAll();
    setConfirmClear(false);
    setStatusMsg("ล้างข้อมูลในอุปกรณ์นี้เรียบร้อยแล้ว");
  };

  const filteredBookmarks = bookmarks.filter((b) =>
    typeFilter === "all" ? true : b.contentType === typeFilter
  );

  const completedCount = progress.filter((p) => p.status === "completed").length;

  return (
    <main className="tpl-content py-10 space-y-8">
      <Breadcrumb items={[{ label: "หน้าแรก", href: "/" }, { label: "การเรียนของฉัน" }]} />

      <header className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Personal Learning System
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-text-heading">
            การเรียนและบันทึกของฉัน
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="rounded-full border border-accent/40 px-4 py-2 text-xs font-medium text-accent hover:bg-accent/10"
          >
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-full border border-border px-4 py-2 text-xs font-medium text-text-heading hover:border-accent"
          >
            Import JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImport}
            className="hidden"
          />
          {confirmClear ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleClear}
                className="min-h-[40px] rounded-[var(--radius-md)] bg-[var(--color-danger)] px-4 py-2 text-[length:var(--type-caption)] font-medium text-[color:var(--color-white)] cursor-pointer"
              >
                ยืนยันล้างข้อมูลทั้งหมด
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="min-h-[40px] rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-3 py-2 text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite)] cursor-pointer"
              >
                ยกเลิก
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="min-h-[40px] rounded-[var(--radius-md)] border border-[var(--color-danger)]/40 px-4 py-2 text-[length:var(--type-caption)] font-medium text-[color:var(--color-danger)] hover:bg-[var(--color-danger)]/10 cursor-pointer"
            >
              ล้างข้อมูลในเครื่อง
            </button>
          )}
        </div>
      </header>

      {/* No-API Local Storage Notice (PRD Sec 13.4 & 23.2) */}
      <div className="rounded-2xl border border-accent/25 bg-accent/5 p-4 text-xs leading-ds-body-sm text-text-body sm:text-sm">
        <strong className="text-text-heading">การจัดเก็บข้อมูลบนอุปกรณ์ (Browser Storage):</strong>{" "}
        บุ๊กมาร์ก บันทึกส่วนตัว แฟลชการ์ด และความก้าวหน้าการเรียนทั้งหมดถูกบันทึกไว้ในเบราว์เซอร์ของอุปกรณ์นี้เท่านั้น
        ยังไม่ซิงก์ข้ามอุปกรณ์อัตโนมัติ แนะนำให้กด <strong>Export JSON</strong> เพื่อสำรองข้อมูลเป็นระยะ
      </div>

      {statusMsg && (
        <div className="rounded-xl border border-border bg-bg-card px-4 py-3 text-sm text-accent">
          {statusMsg}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-border bg-bg-card p-4">
          <p className="text-xs text-text-secondary">บุ๊กมาร์ก</p>
          <p className="mt-1 font-heading text-2xl font-bold text-text-heading">{bookmarks.length}</p>
        </div>
        <div className="rounded-xl border border-border bg-bg-card p-4">
          <p className="text-xs text-text-secondary">บันทึกส่วนตัว</p>
          <p className="mt-1 font-heading text-2xl font-bold text-text-heading">{notes.length}</p>
        </div>
        <div className="rounded-xl border border-border bg-bg-card p-4">
          <p className="text-xs text-text-secondary">บทเรียนที่จบแล้ว</p>
          <p className="mt-1 font-heading text-2xl font-bold text-text-heading">{completedCount}</p>
        </div>
        <Link
          href="/learning/flashcards"
          className="rounded-xl border border-border bg-bg-card p-4 transition-colors hover:border-accent/40"
        >
          <p className="text-xs text-text-secondary">แฟลชการ์ดในคลัง</p>
          <p className="mt-1 font-heading text-2xl font-bold text-accent">{flashcards.length}</p>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border pb-3">
        {(
          [
            ["bookmarks", "บุ๊กมาร์ก (Bookmarks)"],
            ["notes", "บันทึกส่วนตัว (Notes)"],
            ["progress", "ความก้าวหน้า (Progress)"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              tab === key
                ? "bg-accent text-text-inverse"
                : "text-text-secondary hover:text-text-heading"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "bookmarks" && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <select
              aria-label="กรองบุ๊กมาร์กตามประเภท"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-lg border border-border bg-bg px-3 py-1.5 text-sm"
            >
              <option value="all">ทุกประเภท</option>
              <option value="article">บทความ</option>
              <option value="concept">แนวคิด</option>
              <option value="book">หนังสือ</option>
            </select>
          </div>
          {filteredBookmarks.length === 0 ? (
            <p className="rounded-xl border border-border bg-bg-card p-8 text-center text-sm text-text-secondary">
              ยังไม่มีบุ๊กมาร์กที่บันทึกไว้ — กดบันทึกได้จากหน้าอ่านบทความหรือแนวคิด
            </p>
          ) : (
            <div className="space-y-3">
              {filteredBookmarks.map((b) => (
                <div
                  key={b.slug}
                  className="flex items-center justify-between rounded-xl border border-border bg-bg-card p-4"
                >
                  <div>
                    <Link href={b.href} className="font-serif text-base font-semibold text-text-heading hover:text-accent">
                      {b.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-text-secondary">
                      {b.contentType} · บันทึกเมื่อ {new Date(b.savedAt).toLocaleDateString("th-TH")}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteRecord("bookmarks", b.slug);
                      await reloadAll();
                    }}
                    className="min-h-[36px] px-2.5 text-[length:var(--type-caption)] font-medium text-[color:var(--color-danger)] hover:underline cursor-pointer"
                  >
                    นำออก
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {tab === "notes" && (
        <section className="space-y-6">
          <form onSubmit={saveNote} className="rounded-2xl border border-border bg-bg-card p-5 space-y-3">
            <h2 className="font-heading text-base font-semibold text-text-heading">
              {editingId ? "แก้ไขบันทึก" : "สร้างบันทึกใหม่"}
            </h2>
            <input
              type="text"
              required
              placeholder="หัวข้อบันทึก..."
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              className="w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm"
            />
            <textarea
              required
              rows={3}
              placeholder="เขียนสรุปความคิดหรือข้อสังเกต..."
              value={noteBody}
              onChange={(e) => setNoteBody(e.target.value)}
              className="w-full rounded-xl border border-border bg-bg p-3 text-sm"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="rounded-full bg-accent px-5 py-2 text-xs font-semibold text-text-inverse"
              >
                {editingId ? "อัปเดตบันทึก" : "บันทึก"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setNoteTitle("");
                    setNoteBody("");
                  }}
                  className="rounded-full border border-border px-4 py-2 text-xs"
                >
                  ยกเลิก
                </button>
              )}
            </div>
          </form>

          {notes.length === 0 ? (
            <p className="rounded-xl border border-border bg-bg-card p-8 text-center text-sm text-text-secondary">
              ยังไม่มีบันทึกส่วนตัว
            </p>
          ) : (
            <div className="space-y-3">
              {notes.map((n) => (
                <div key={n.id} className="rounded-xl border border-border bg-bg-card p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-base font-semibold text-text-heading">{n.title}</h3>
                      {n.articleSlug !== "general" && (
                        <p className="text-xs text-accent">เชื่อมโยงกับ: {n.articleTitle ?? n.articleSlug}</p>
                      )}
                    </div>
                    <div className="flex gap-1 text-[length:var(--type-caption)]">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(n.id);
                          setNoteTitle(n.title);
                          setNoteBody(n.body);
                        }}
                        className="min-h-[36px] px-2.5 font-medium text-[var(--color-bronze-dark)] hover:underline cursor-pointer"
                      >
                        แก้ไข
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteRecord("notes", n.id);
                          await reloadAll();
                        }}
                        className="min-h-[36px] px-2.5 font-medium text-[var(--color-danger)] hover:underline cursor-pointer"
                      >
                        ลบ
                      </button>
                    </div>
                  </div>
                  <p className="mt-2 whitespace-pre-wrap text-sm text-text-body">{n.body}</p>
                  <p className="mt-2 text-[length:var(--type-micro)] text-text-secondary">
                    แก้ไขล่าสุด: {new Date(n.updatedAt).toLocaleString("th-TH")}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {tab === "progress" && (
        <section className="space-y-3">
          {progress.length === 0 ? (
            <div className="rounded-xl border border-border bg-bg-card p-8 text-center space-y-3">
              <p className="text-sm text-text-secondary">ยังไม่มีประวัติการเรียนบทเรียน</p>
              <Link
                href="/learning"
                className="inline-block rounded-full bg-accent px-5 py-2 text-xs font-medium text-text-inverse"
              >
                ไปที่ศูนย์การเรียนรู้
              </Link>
            </div>
          ) : (
            progress.map((p) => (
              <Link
                key={p.lessonSlug}
                href={`/learning/lessons/${p.lessonSlug}`}
                className="flex items-center justify-between rounded-xl border border-border bg-bg-card p-4 hover:border-accent/40"
              >
                <div>
                  <p className="font-serif text-base font-medium text-text-heading">{p.lessonSlug}</p>
                  <p className="text-xs text-text-secondary">หลักสูตร: {p.courseSlug}</p>
                </div>
                <span
                  className={`rounded-[var(--radius-sm)] border px-2.5 py-1 text-[length:var(--type-caption)] font-medium ${
                    p.status === "completed"
                      ? "border-[var(--color-success)]/40 bg-[var(--color-success)]/10 text-[color:var(--color-success)]"
                      : "border-[var(--color-bronze)]/40 bg-[var(--color-paper)] text-[color:var(--color-bronze-dark)]"
                  }`}
                >
                  {p.status === "completed" ? "เรียนจบแล้ว" : "กำลังศึกษา"}
                </span>
              </Link>
            ))
          )}
        </section>
      )}
    </main>
  );
}

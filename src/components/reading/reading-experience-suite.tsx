"use client";

import { useEffect, useRef, useState } from "react";
import {
  DEFAULT_READING_PREFS,
  loadReadingPreferences,
  resetReadingPreferences,
  saveReadingPreferences,
  type ReadingFontFamily,
  type ReadingPreferences,
  type ReadingTheme,
} from "@/lib/persistence/preferences";
import {
  deleteRecord,
  getAllRecords,
  getRecord,
  putRecord,
  type BookmarkRecord,
  type NoteRecord,
  type ReadingPositionRecord,
} from "@/lib/persistence/indexed-db";

const THEME_STYLES: Record<
  ReadingTheme,
  { attr: "paper" | "white" | "sepia" | "dark"; bg: string; text: string; heading: string }
> = {
  paper: { attr: "paper", bg: "#F7F6F2", text: "#20201E", heading: "#20201E" },
  sepia: { attr: "sepia", bg: "#F1E8D7", text: "#463C30", heading: "#2E261E" },
  night: { attr: "dark", bg: "#191A1C", text: "#E7E5DF", heading: "#F7F6F2" },
  contrast: { attr: "white", bg: "#FFFFFF", text: "#252525", heading: "#20201E" },
};

export function ReadingExperienceSuite({
  slug,
  title,
  contentType,
  href,
}: {
  slug: string;
  title: string;
  contentType: string;
  href: string;
}) {
  const [prefs, setPrefs] = useState<ReadingPreferences>(DEFAULT_READING_PREFS);
  const [bookmarked, setBookmarked] = useState(false);
  const [notes, setNotes] = useState<NoteRecord[]>([]);
  const [resumePct, setResumePct] = useState<number | null>(null);
  const [openPanel, setOpenPanel] = useState<"settings" | "notes" | "tts" | null>(null);

  // Notes form
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");

  // TTS state
  const [ttsPlaying, setTtsPlaying] = useState(false);
  const [ttsRate, setTtsRate] = useState(1);
  const ttsSupported = typeof window !== "undefined" && "speechSynthesis" in window;
  const scrollTimerRef = useRef<number | null>(null);

  // Apply reading preferences to #reading-article
  useEffect(() => {
    const loaded = loadReadingPreferences();
    setPrefs(loaded);
  }, []);

  useEffect(() => {
    const articleEl = document.getElementById("reading-article");
    const gridEl = document.querySelector(".reading-grid") as HTMLElement | null;
    if (!articleEl) return;

    articleEl.style.fontSize = `${prefs.fontSize}px`;
    articleEl.style.lineHeight = String(prefs.lineHeight);
    articleEl.style.maxWidth = `${prefs.width}px`;
    articleEl.style.marginLeft = "auto";
    articleEl.style.marginRight = "auto";
    articleEl.style.fontFamily =
      prefs.fontFamily === "sans" ? "var(--font-sans)" : "var(--font-serif)";

    const theme = THEME_STYLES[prefs.theme];
    articleEl.setAttribute("data-reading-theme", theme.attr);
    if (prefs.theme !== "paper") {
      articleEl.style.backgroundColor = theme.bg;
      articleEl.style.color = theme.text;
      articleEl.style.paddingLeft = "1.5rem";
      articleEl.style.paddingRight = "1.5rem";
      articleEl.style.borderRadius = "6px";
    } else {
      articleEl.style.backgroundColor = "";
      articleEl.style.color = "";
      articleEl.style.paddingLeft = "";
      articleEl.style.paddingRight = "";
      articleEl.style.borderRadius = "";
    }

    if (gridEl) {
      const sidebars = gridEl.querySelectorAll("aside");
      sidebars.forEach((s) => {
        (s as HTMLElement).style.opacity = prefs.distractionFree ? "0" : prefs.focusMode ? "0.25" : "";
        (s as HTMLElement).style.pointerEvents = prefs.distractionFree ? "none" : "";
      });
    }
  }, [prefs]);

  // Load bookmark, notes, and saved reading position
  useEffect(() => {
    let active = true;
    (async () => {
      const [bm, allNotes, pos] = await Promise.all([
        getRecord<BookmarkRecord>("bookmarks", slug),
        getAllRecords<NoteRecord>("notes"),
        getRecord<ReadingPositionRecord>("readingPositions", slug),
      ]);
      if (!active) return;
      setBookmarked(Boolean(bm));
      setNotes(allNotes.filter((n) => n.articleSlug === slug));
      if (pos && pos.scrollPercent > 10 && pos.scrollPercent < 95) {
        setResumePct(pos.scrollPercent);
      }
    })();
    return () => {
      active = false;
    };
  }, [slug]);

  // Auto-save reading position
  useEffect(() => {
    const onScroll = () => {
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight <= 0) return;
        const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
        putRecord<ReadingPositionRecord>("readingPositions", {
          slug,
          scrollPercent: pct,
          updatedAt: new Date().toISOString(),
        });
      }, 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    };
  }, [slug]);

  const updatePref = <K extends keyof ReadingPreferences>(key: K, val: ReadingPreferences[K]) => {
    const next = { ...prefs, [key]: val };
    setPrefs(next);
    saveReadingPreferences(next);
  };

  const toggleBookmark = async () => {
    if (bookmarked) {
      await deleteRecord("bookmarks", slug);
      setBookmarked(false);
    } else {
      await putRecord<BookmarkRecord>("bookmarks", {
        slug,
        contentType,
        title,
        href,
        savedAt: new Date().toISOString(),
      });
      setBookmarked(true);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteBody.trim()) return;
    const now = new Date().toISOString();
    const rec: NoteRecord = {
      id: `note-${Date.now()}`,
      articleSlug: slug,
      articleTitle: title,
      title: noteTitle.trim(),
      body: noteBody.trim(),
      createdAt: now,
      updatedAt: now,
    };
    await putRecord("notes", rec);
    setNotes((prev) => [rec, ...prev]);
    setNoteTitle("");
    setNoteBody("");
  };

  const handleDeleteNote = async (id: string) => {
    await deleteRecord("notes", id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const toggleTts = () => {
    if (!ttsSupported) return;
    if (ttsPlaying) {
      window.speechSynthesis.cancel();
      setTtsPlaying(false);
      return;
    }
    const articleEl = document.getElementById("reading-article");
    const text = articleEl?.innerText?.slice(0, 6000) ?? title;
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = ttsRate;
    utter.lang = "th-TH";
    utter.onend = () => setTtsPlaying(false);
    utter.onerror = () => setTtsPlaying(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
    setTtsPlaying(true);
  };

  return (
    <>
      {/* Resume Reading Toast */}
      {resumePct !== null && (
        <div className="fixed bottom-20 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border border-accent/30 bg-bg-card px-4 py-2 text-xs shadow-lg">
          <span className="text-text-body">อ่านค้างไว้ที่ {resumePct}%</span>
          <button
            type="button"
            onClick={() => {
              const docHeight = document.documentElement.scrollHeight - window.innerHeight;
              window.scrollTo({ top: (docHeight * resumePct) / 100, behavior: "smooth" });
              setResumePct(null);
            }}
            className="font-semibold text-accent hover:underline"
          >
            อ่านต่อ
          </button>
          <button
            type="button"
            onClick={() => setResumePct(null)}
            className="text-text-secondary hover:text-text-heading"
            aria-label="ปิดการแจ้งเตือน"
          >
            ✕
          </button>
        </div>
      )}

      {/* Compact Floating Toolbar */}
      <div className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-border bg-bg-card/95 px-3 py-1.5 shadow-lg backdrop-blur">
        <button
          type="button"
          onClick={toggleBookmark}
          className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            bookmarked ? "bg-accent text-text-inverse" : "text-text-body hover:text-accent"
          }`}
          aria-pressed={bookmarked}
        >
          {bookmarked ? "★ บันทึกแล้ว" : "☆ บุ๊กมาร์ก"}
        </button>
        <button
          type="button"
          onClick={() => setOpenPanel(openPanel === "settings" ? null : "settings")}
          className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            openPanel === "settings" ? "bg-accent/15 text-accent" : "text-text-body hover:text-accent"
          }`}
        >
          Aa ตั้งค่าการอ่าน
        </button>
        <button
          type="button"
          onClick={() => setOpenPanel(openPanel === "notes" ? null : "notes")}
          className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            openPanel === "notes" ? "bg-accent/15 text-accent" : "text-text-body hover:text-accent"
          }`}
        >
          ✎ บันทึก ({notes.length})
        </button>
        {ttsSupported && (
          <button
            type="button"
            onClick={() => setOpenPanel(openPanel === "tts" ? null : "tts")}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              ttsPlaying || openPanel === "tts"
                ? "bg-accent/15 text-accent"
                : "text-text-body hover:text-accent"
            }`}
          >
            {ttsPlaying ? "🔊 กำลังอ่าน" : "🔈 ฟังเสียง"}
          </button>
        )}
      </div>

      {/* Settings Drawer */}
      {openPanel === "settings" && (
        <div className="fixed bottom-16 left-1/2 z-40 w-[min(92vw,420px)] -translate-x-1/2 rounded-2xl border border-border bg-bg-card p-5 shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-sm font-semibold text-text-heading">
              ตั้งค่าการอ่าน (Reading Settings)
            </h3>
            <button
              type="button"
              onClick={() => {
                setPrefs(resetReadingPreferences());
              }}
              className="text-xs text-accent hover:underline"
            >
              คืนค่าเริ่มต้น
            </button>
          </div>

          <div>
            <p className="text-xs text-text-secondary mb-1.5">ธีมการอ่าน (Theme)</p>
            <div className="grid grid-cols-4 gap-1.5">
              {(
                [
                  ["paper", "Paper"],
                  ["sepia", "Sepia"],
                  ["night", "Night"],
                  ["contrast", "Contrast"],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => updatePref("theme", k)}
                  className={`rounded-lg border py-1.5 text-xs font-medium ${
                    prefs.theme === k
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-border text-text-body"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="text-text-secondary">ขนาดตัวอักษร: {prefs.fontSize}px</span>
              <input
                type="range"
                min={14}
                max={22}
                value={prefs.fontSize}
                onChange={(e) => updatePref("fontSize", Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="space-y-1">
              <span className="text-text-secondary">ระยะบรรทัด: {prefs.lineHeight}</span>
              <input
                type="range"
                min={1.4}
                max={2.2}
                step={0.1}
                value={prefs.lineHeight}
                onChange={(e) => updatePref("lineHeight", Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="space-y-1">
              <span className="text-text-secondary">ความกว้าง: {prefs.width}px</span>
              <input
                type="range"
                min={600}
                max={880}
                step={20}
                value={prefs.width}
                onChange={(e) => updatePref("width", Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="space-y-1">
              <span className="text-text-secondary">ฟอนต์</span>
              <select
                value={prefs.fontFamily}
                onChange={(e) => updatePref("fontFamily", e.target.value as ReadingFontFamily)}
                className="w-full rounded-lg border border-border bg-bg px-2 py-1"
              >
                <option value="serif">Serif (มาตรฐาน)</option>
                <option value="sans">Sans (อ่านง่าย)</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap gap-3 text-xs pt-1">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={prefs.focusMode}
                onChange={(e) => updatePref("focusMode", e.target.checked)}
              />
              <span>Focus Mode</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={prefs.distractionFree}
                onChange={(e) => updatePref("distractionFree", e.target.checked)}
              />
              <span>Distraction-Free Mode</span>
            </label>
          </div>
        </div>
      )}

      {/* Notes Drawer */}
      {openPanel === "notes" && (
        <div className="fixed bottom-16 left-1/2 z-40 max-h-[70vh] w-[min(92vw,440px)] -translate-x-1/2 overflow-y-auto rounded-2xl border border-border bg-bg-card p-5 shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-sm font-semibold text-text-heading">
              บันทึกส่วนตัวสำหรับหน้านี้
            </h3>
            <button type="button" onClick={() => setOpenPanel(null)} className="text-xs text-text-secondary">
              ปิด
            </button>
          </div>
          <p className="text-[11px] text-text-secondary">
            บันทึกถูกเก็บไว้ในเบราว์เซอร์ของอุปกรณ์นี้เท่านั้น
          </p>
          <form onSubmit={handleAddNote} className="space-y-2">
            <input
              type="text"
              required
              placeholder="หัวข้อบันทึก..."
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              className="w-full rounded-lg border border-border bg-bg px-3 py-1.5 text-xs"
            />
            <textarea
              required
              rows={2}
              placeholder="จดประเด็นสำคัญ..."
              value={noteBody}
              onChange={(e) => setNoteBody(e.target.value)}
              className="w-full rounded-lg border border-border bg-bg p-2.5 text-xs"
            />
            <button
              type="submit"
              className="rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-text-inverse"
            >
              บันทึกโน้ต
            </button>
          </form>
          {notes.length > 0 && (
            <div className="space-y-2 border-t border-border pt-3">
              {notes.map((n) => (
                <div key={n.id} className="rounded-xl border border-border/60 bg-bg p-3 text-xs">
                  <div className="flex justify-between">
                    <span className="font-semibold text-text-heading">{n.title}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteNote(n.id)}
                      className="text-rose-600 hover:underline"
                    >
                      ลบ
                    </button>
                  </div>
                  <p className="mt-1 text-text-body">{n.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TTS Panel */}
      {openPanel === "tts" && ttsSupported && (
        <div className="fixed bottom-16 left-1/2 z-40 w-[min(92vw,360px)] -translate-x-1/2 rounded-2xl border border-border bg-bg-card p-5 shadow-2xl space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-sm font-semibold text-text-heading">
              อ่านออกเสียง (Text-to-Speech)
            </h3>
            <button type="button" onClick={() => setOpenPanel(null)} className="text-xs text-text-secondary">
              ปิด
            </button>
          </div>
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={toggleTts}
              className="rounded-full bg-accent px-5 py-2 text-xs font-semibold text-text-inverse"
            >
              {ttsPlaying ? "หยุดอ่าน" : "เริ่มอ่านเนื้อหา"}
            </button>
            <label className="flex items-center gap-1.5 text-xs">
              <span>ความเร็ว</span>
              <select
                value={ttsRate}
                onChange={(e) => setTtsRate(Number(e.target.value))}
                className="rounded border border-border bg-bg px-2 py-1"
              >
                <option value={0.75}>0.75x</option>
                <option value={1}>1.0x</option>
                <option value={1.25}>1.25x</option>
                <option value={1.5}>1.5x</option>
              </select>
            </label>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookmarkActiveIcon,
  BookmarkIcon,
  CloseIcon,
  EditIcon,
  VolumeIcon,
} from "@/components/icons";
import { haptic } from "@/lib/mobile/feedback";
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
  paper: { attr: "paper", bg: "oklch(0.971 0.008 90)", text: "oklch(0.240 0.006 95)", heading: "oklch(0.240 0.006 95)" },
  sepia: { attr: "sepia", bg: "oklch(0.928 0.024 78)", text: "oklch(0.355 0.028 65)", heading: "oklch(0.300 0.030 65)" },
  night: { attr: "dark", bg: "oklch(0.215 0.006 260)", text: "oklch(0.920 0.008 85)", heading: "oklch(0.971 0.008 90)" },
  contrast: { attr: "white", bg: "oklch(0.995 0.000 0)", text: "oklch(0.260 0.000 0)", heading: "oklch(0.240 0.006 95)" },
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
  // แถบเครื่องมือการอ่านซ่อนเป็นค่าเริ่มต้น - กดปุ่ม Aa ที่ลอยอยู่เพื่อเปิด/ปิด (ไม่บังเนื้อหา)
  const [barOpen, setBarOpen] = useState(false);
  const closeBar = () => {
    setBarOpen(false);
    setOpenPanel(null);
  };

  // Notes form
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");

  // TTS state (initialized false for SSR hydration safety, checked in useEffect)
  const [ttsPlaying, setTtsPlaying] = useState(false);
  const [ttsRate, setTtsRate] = useState(1);
  const [ttsSupported, setTtsSupported] = useState(false);
  const scrollTimerRef = useRef<number | null>(null);

  // Apply reading preferences to #reading-article
  useEffect(() => {
    setTtsSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    const loaded = loadReadingPreferences();
    setPrefs(loaded);
  }, []);

  // Dismiss active reading drawer on Escape
  useEffect(() => {
    if (!openPanel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPanel(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openPanel]);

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
    articleEl.dataset.studyMode = prefs.studyMode ? "on" : "off";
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

  useEffect(() => {
    if (!openPanel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPanel(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openPanel]);

  const updatePref = <K extends keyof ReadingPreferences>(key: K, val: ReadingPreferences[K]) => {
    const next = { ...prefs, [key]: val };
    setPrefs(next);
    saveReadingPreferences(next);
  };

  const toggleBookmark = async () => {
    haptic(10);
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
        <div className="ds-num fixed bottom-[calc(116px+env(safe-area-inset-bottom,0px))] lg:bottom-16 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-bronze)] bg-[var(--color-white)] px-4 py-2 text-[length:var(--type-caption)]">
          <span className="text-[color:var(--color-ink)]">อ่านค้างไว้ที่ {resumePct}%</span>
          <button
            type="button"
            onClick={() => {
              const docHeight = document.documentElement.scrollHeight - window.innerHeight;
              window.scrollTo({ top: (docHeight * resumePct) / 100, behavior: "smooth" });
              setResumePct(null);
            }}
            className="font-semibold text-[color:var(--color-bronze-dark)] hover:underline cursor-pointer"
          >
            อ่านต่อ
          </button>
          <button
            type="button"
            onClick={() => setResumePct(null)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-sm)] text-[color:var(--color-stone)] hover:text-[color:var(--color-ink)] cursor-pointer"
            aria-label="ปิดการแจ้งเตือน"
          >
            <CloseIcon className="ds-icon ds-icon-sm" />
          </button>
        </div>
      )}

      {/* Editorial Reading Bar (4 Themes directly clickable + Controls, zero blur/shadow)
          ซ่อนเป็นค่าเริ่มต้น - แสดงเฉพาะเมื่อกดปุ่ม Aa (toggle ด้านล่าง) */}
      {barOpen ? (
      <div className="fixed bottom-[calc(64px+env(safe-area-inset-bottom,0px))] left-1/2 z-40 flex max-w-[96vw] -translate-x-1/2 flex-wrap items-center justify-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-3 py-1.5 lg:bottom-4">
        {/* Direct 1-click 4 Reading Themes */}
        <div className="flex items-center gap-1 pr-1.5 border-r border-[var(--color-line)]" role="group" aria-label="เลือกธีมการอ่าน">
          {(
            [
              ["paper", "Paper", "#F7F6F2", "#20201E"],
              ["contrast", "White", "#FFFFFF", "#252525"],
              ["sepia", "Sepia", "#F1E8D7", "#463C30"],
              ["night", "Dark", "#191A1C", "#E7E5DF"],
            ] as const
          ).map(([k, label, bg, fg]) => {
            const active = prefs.theme === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => updatePref("theme", k)}
                aria-pressed={active}
                title={`ธีม ${label}`}
                style={{ backgroundColor: bg, color: fg }}
                className={`ds-num rounded-[var(--radius-sm)] border px-2 py-1 text-[length:var(--type-micro)] font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--color-bronze-dark)] ring-1 ring-[var(--color-bronze-dark)]"
                    : "border-[var(--color-line)] hover:border-[var(--color-bronze)]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={toggleBookmark}
          className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1 text-[length:var(--type-caption)] font-medium transition-colors cursor-pointer ${
            bookmarked
              ? "bg-[var(--color-ink)] text-[color:var(--color-paper)]"
              : "text-[color:var(--color-graphite)] hover:text-[color:var(--color-ink)]"
          }`}
          aria-pressed={bookmarked}
        >
          {bookmarked ? (
            <BookmarkActiveIcon className="ds-icon ds-icon-xs" />
          ) : (
            <BookmarkIcon className="ds-icon ds-icon-xs" />
          )}
          <span>{bookmarked ? "บันทึกแล้ว" : "บุ๊กมาร์ก"}</span>
        </button>
        <button
          type="button"
          onClick={() => setOpenPanel(openPanel === "settings" ? null : "settings")}
          className={`rounded-[var(--radius-sm)] px-2.5 py-1 text-[length:var(--type-caption)] font-medium transition-colors cursor-pointer ${
            openPanel === "settings"
              ? "bg-[var(--color-paper)] text-[color:var(--color-bronze-dark)] border border-[var(--color-bronze)]"
              : "text-[color:var(--color-graphite)] hover:text-[color:var(--color-ink)]"
          }`}
        >
          Aa ตั้งค่า
        </button>
        <button
          type="button"
          onClick={() => setOpenPanel(openPanel === "notes" ? null : "notes")}
          className={`ds-num inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1 text-[length:var(--type-caption)] font-medium transition-colors cursor-pointer ${
            openPanel === "notes"
              ? "bg-[var(--color-paper)] text-[color:var(--color-bronze-dark)] border border-[var(--color-bronze)]"
              : "text-[color:var(--color-graphite)] hover:text-[color:var(--color-ink)]"
          }`}
        >
          <EditIcon className="ds-icon ds-icon-xs" />
          <span>บันทึก ({notes.length})</span>
        </button>
        {ttsSupported && (
          <button
            type="button"
            onClick={() => setOpenPanel(openPanel === "tts" ? null : "tts")}
            className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1 text-[length:var(--type-caption)] font-medium transition-colors cursor-pointer ${
              ttsPlaying || openPanel === "tts"
                ? "bg-[var(--color-paper)] text-[color:var(--color-bronze-dark)] border border-[var(--color-bronze)]"
                : "text-[color:var(--color-graphite)] hover:text-[color:var(--color-ink)]"
            }`}
          >
            <VolumeIcon className="ds-icon ds-icon-xs" />
            <span>{ttsPlaying ? "กำลังอ่าน" : "ฟังเสียง"}</span>
          </button>
        )}
        <button
          type="button"
          onClick={closeBar}
          aria-label="ซ่อนแถบเครื่องมือการอ่าน"
          title="ซ่อนแถบเครื่องมือ"
          className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[color:var(--color-stone)] transition-colors duration-[var(--duration-fast)] hover:text-[color:var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
        >
          <CloseIcon className="ds-icon ds-icon-sm" />
        </button>
      </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            haptic(8);
            setBarOpen(true);
          }}
          aria-expanded={barOpen}
          aria-label="แสดงแถบเครื่องมือการอ่าน"
          title="เครื่องมือการอ่าน (ธีม / บุ๊กมาร์ก / ตั้งค่า)"
          className="fixed bottom-[calc(64px+env(safe-area-inset-bottom,0px))] left-1/2 z-40 flex min-h-[44px] min-w-[44px] -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--color-line)] bg-[var(--color-white)] font-serif text-[length:var(--type-body-sm)] font-semibold text-[color:var(--color-bronze-dark)] transition-transform duration-[var(--duration-fast)] ease-[var(--ease-standard)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)] lg:bottom-4 print:hidden"
        >
          Aa
        </button>
      )}

      {/* Settings Drawer */}
      {barOpen && openPanel === "settings" && (
        <div
          role="dialog"
          aria-label="ตั้งค่าการอ่าน"
          className="ds-num fixed bottom-[calc(116px+env(safe-area-inset-bottom,0px))] lg:bottom-16 left-1/2 z-40 w-[min(92vw,420px)] -translate-x-1/2 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2.5">
            <h3 className="text-[length:var(--type-body-sm)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
              ตั้งค่าการอ่าน (Reading Settings)
            </h3>
            <button
              type="button"
              onClick={() => {
                setPrefs(resetReadingPreferences());
              }}
              className="text-[length:var(--type-caption)] text-[color:var(--color-bronze-dark)] hover:underline cursor-pointer"
            >
              คืนค่าเริ่มต้น
            </button>
          </div>

          <div>
            <p className="text-[length:var(--type-caption)] text-[color:var(--color-stone)] mb-1.5">ธีมการอ่าน (Theme)</p>
            <div className="grid grid-cols-4 gap-1.5">
              {(
                [
                  ["paper", "Paper"],
                  ["contrast", "White"],
                  ["sepia", "Sepia"],
                  ["night", "Dark"],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => updatePref("theme", k)}
                  className={`rounded-[var(--radius-md)] border py-1.5 text-[length:var(--type-caption)] font-medium cursor-pointer ${
                    prefs.theme === k
                      ? "border-[var(--color-bronze-dark)] bg-[var(--color-paper)] text-[color:var(--color-bronze-dark)]"
                      : "border-[var(--color-line)] text-[color:var(--color-graphite)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-[length:var(--type-caption)]">
            <label className="space-y-1">
              <span className="text-[color:var(--color-graphite)]">ขนาดตัวอักษร: {prefs.fontSize}px</span>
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
              <span className="text-[color:var(--color-graphite)]">ระยะบรรทัด: {prefs.lineHeight}</span>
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
              <span className="text-[color:var(--color-graphite)]">ความกว้าง: {prefs.width}px</span>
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
              <span className="text-[color:var(--color-graphite)]">ฟอนต์</span>
              <select
                value={prefs.fontFamily}
                onChange={(e) => updatePref("fontFamily", e.target.value as ReadingFontFamily)}
                className="w-full rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-paper)] px-2 py-1"
              >
                <option value="serif">Serif (มาตรฐาน)</option>
                <option value="sans">Sans (อ่านง่าย)</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap gap-3 text-[length:var(--type-caption)] pt-1">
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
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={prefs.studyMode}
                onChange={(e) => {
                  const on = e.target.checked;
                  updatePref("studyMode", on);
                  if (on) {
                    window.setTimeout(() => {
                      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                      document
                        .getElementById("reading-references")
                        ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
                    }, 60);
                  }
                }}
              />
              <span>Study Mode (เน้นแหล่งอ้างอิง)</span>
            </label>
          </div>
        </div>
      )}

      {/* Notes Drawer */}
      {barOpen && openPanel === "notes" && (
        <div
          role="dialog"
          aria-label="บันทึกส่วนตัวสำหรับหน้านี้"
          className="fixed bottom-[calc(116px+env(safe-area-inset-bottom,0px))] lg:bottom-16 left-1/2 z-40 max-h-[70vh] w-[min(92vw,440px)] -translate-x-1/2 overflow-y-auto rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2.5">
            <h3 className="text-[length:var(--type-body-sm)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
              บันทึกส่วนตัวสำหรับหน้านี้
            </h3>
            <button type="button" onClick={() => setOpenPanel(null)} className="text-[length:var(--type-caption)] text-[color:var(--color-stone)] hover:text-[color:var(--color-ink)] cursor-pointer">
              ปิด
            </button>
          </div>
          <p className="text-[length:var(--type-caption)] text-[color:var(--color-stone)]">
            บันทึกถูกเก็บไว้ในเบราว์เซอร์ของอุปกรณ์นี้เท่านั้น
          </p>
          <form onSubmit={handleAddNote} className="space-y-2.5">
            <input
              type="text"
              required
              placeholder="หัวข้อบันทึก..."
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] px-3 text-[length:var(--type-body)] text-[color:var(--color-ink)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
            />
            <textarea
              required
              rows={2}
              placeholder="จดประเด็นสำคัญ..."
              value={noteBody}
              onChange={(e) => setNoteBody(e.target.value)}
              className="w-full rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] p-2.5 text-[length:var(--type-body)] text-[color:var(--color-ink)] focus:border-[var(--color-bronze-dark)] focus:outline-none"
            />
            <button
              type="submit"
              className="h-9 rounded-[var(--radius-md)] bg-[var(--color-ink)] px-4 text-[length:var(--type-caption)] font-medium text-[color:var(--color-paper)] transition-colors hover:bg-[var(--color-graphite)] cursor-pointer"
            >
              บันทึกโน้ต
            </button>
          </form>
          {notes.length > 0 && (
            <div className="space-y-2 border-t border-[var(--color-line)] pt-3">
              {notes.map((n) => (
                <div key={n.id} className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-paper)] p-3 text-[length:var(--type-caption)]">
                  <div className="flex justify-between">
                    <span className="font-semibold text-[color:var(--color-ink)]">{n.title}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteNote(n.id)}
                      className="text-[color:var(--color-danger)] hover:underline cursor-pointer"
                    >
                      ลบ
                    </button>
                  </div>
                  <p className="mt-1 text-[color:var(--color-graphite)]">{n.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TTS Panel */}
      {barOpen && openPanel === "tts" && ttsSupported && (
        <div
          role="dialog"
          aria-label="อ่านออกเสียง"
          className="ds-num fixed bottom-[calc(116px+env(safe-area-inset-bottom,0px))] lg:bottom-16 left-1/2 z-40 w-[min(92vw,360px)] -translate-x-1/2 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 space-y-3"
        >
          <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2">
            <h3 className="text-[length:var(--type-body-sm)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
              อ่านออกเสียง (Text-to-Speech)
            </h3>
            <button type="button" onClick={() => setOpenPanel(null)} className="text-[length:var(--type-caption)] text-[color:var(--color-stone)] hover:text-[color:var(--color-ink)] cursor-pointer">
              ปิด
            </button>
          </div>
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={toggleTts}
              className="h-9 rounded-[var(--radius-md)] bg-[var(--color-ink)] px-4 text-[length:var(--type-caption)] font-medium text-[color:var(--color-paper)] transition-colors hover:bg-[var(--color-graphite)] cursor-pointer"
            >
              {ttsPlaying ? "หยุดอ่าน" : "เริ่มอ่านเนื้อหา"}
            </button>
            <label className="flex items-center gap-1.5 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
              <span>ความเร็ว</span>
              <select
                value={ttsRate}
                onChange={(e) => setTtsRate(Number(e.target.value))}
                className="h-8 rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] px-2 text-[length:var(--type-caption)] text-[color:var(--color-ink)]"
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

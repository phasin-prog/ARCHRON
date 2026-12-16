"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArchronLogomark,
  HeartIcon,
  ManifestoIcon,
  ArrowUpIcon,
  PersonIcon,
  ExplorerIcon,
  BookIcon,
  EyeIcon,
} from "@/components/icons";
import { createClerkSupabaseClient } from "@/lib/supabase/client";
import { getTotalPageViews } from "@/lib/content/community/views-db";

const EXPLORE = [
  { label: "คลังความรู้ (Library)", href: "/library" },
  { label: "ศาสตร์วิชา (Disciplines)", href: "/disciplines" },
  { label: "ระบบการเรียนรู้ (Learning)", href: "/learning" },
  { label: "การเรียนของฉัน", href: "/my-learning" },
  { label: "รากแนวคิด (ตระกูลแนวคิด)", href: "/constellation" },
  { label: "เปรียบเทียบแนวคิด", href: "/compare" },
  { label: "เส้นเวลาประวัติศาสตร์", href: "/timeline" },
  { label: "พจนานุกรม (Lexicon)", href: "/lexicon" },
];

const ABOUT = [
  { label: "เกี่ยวกับ ARCHRON", href: "/about" },
  { label: "ปฏิญญา (Manifesto)", href: "/manifesto" },
  { label: "แหล่งอ้างอิง", href: "/sources" },
  { label: "คำถามที่พบบ่อย", href: "/faq" },
  { label: "สนับสนุนโครงการ", href: "/support" },
];

export function SiteFooter() {
  const [totalViews, setTotalViews] = useState<number | null>(null);

  const footerRef = useRef<HTMLElement | null>(null);

  // โหลดยอดผู้เยี่ยมชมเฉพาะเมื่อ footer ใกล้เข้ามาในจอ (เลื่อนการเรียก RPC
  // ออกจากทุกหน้าแรกที่เปิด — ไม่ต้องจ่าย network + supabase client ทันที)
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    let active = true;
    const load = () => {
      if (!active) return;
      try {
        const supabase = createClerkSupabaseClient(async () => null);
        getTotalPageViews(supabase).then((t) => {
          if (active) setTotalViews(t);
        });
      } catch {
        // env ไม่พร้อม — ซ่อนยอดอย่างเงียบ ๆ ตามดีไซน์เดิม
      }
    };
    if (typeof IntersectionObserver === "undefined") {
      load();
      return () => {
        active = false;
      };
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          load();
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      active = false;
      io.disconnect();
    };
  }, []);

  const linkClass =
    "inline-flex items-center gap-2 text-sm text-[var(--color-graphite)] transition-colors hover:text-[var(--color-ink)]";

  return (
    <footer ref={footerRef} id="footer" className="relative z-10 w-full border-t border-[var(--color-line)] bg-[var(--color-paper)] py-14">
      <div className="mx-auto grid max-w-[var(--container-main)] grid-cols-1 gap-10 px-5 sm:px-8 md:grid-cols-12 md:gap-x-12 lg:px-12">
        {/* Brand */}
        <div className="md:col-span-6">
          <h6 className="mb-3 flex items-center gap-1.5 text-[length:var(--type-caption)] font-medium leading-ds-caption text-[color:var(--color-stone)]">
            <PersonIcon className="ds-icon ds-icon-sm shrink-0 text-[var(--color-bronze-dark)]" aria-hidden="true" /> ผู้เขียน
          </h6>
          <div className="flex items-center gap-2.5 text-[var(--color-ink)]">
            <ArchronLogomark className="h-7 w-7 shrink-0" />
            <span className="font-wordmark text-[length:var(--type-h4)] font-semibold tracking-[0.18em]">ARCHRON</span>
          </div>
          <p className="mt-3 font-serif text-[length:var(--type-body)] italic text-[color:var(--color-bronze-dark)]">
            Nature gives us Being. Choice writes our Story.
          </p>
          <p className="mt-2 max-w-md text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
            คลังความเข้าใจมนุษย์ที่มีชีวิต — ค่อย ๆ เขียน รวบรวม และเชื่อมโยงศาสตร์ต่าง ๆ
            ตั้งแต่จุดกำเนิด ผ่านกาลเวลา
          </p>
          <p className="mt-4 text-[length:var(--type-caption)] text-[color:var(--color-stone)]">
            บันทึกโดย{" "}
            <span className="font-wordmark tracking-[0.12em] text-[var(--color-ink)]">Archeon</span> — ผู้แสวงหาต้นกำเนิด
          </p>
          <div className="mt-5 flex gap-3">
            <Link
              href="/support"
              aria-label="สนับสนุนโครงการ"
              className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] text-[var(--color-graphite)] transition-colors hover:border-[var(--color-bronze)] hover:text-[var(--color-ink)]"
            >
              <HeartIcon className="ds-icon" />
            </Link>
            <Link
              href="/manifesto"
              aria-label="ปฏิญญา"
              className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] text-[var(--color-graphite)] transition-colors hover:border-[var(--color-bronze)] hover:text-[var(--color-ink)]"
            >
              <ManifestoIcon className="ds-icon" />
            </Link>
          </div>
        </div>

        {/* Explore */}
        <div className="md:col-span-3">
          <h6 className="mb-3 flex items-center gap-1.5 text-[length:var(--type-caption)] font-medium leading-ds-caption text-[color:var(--color-stone)]">
            <ExplorerIcon className="ds-icon ds-icon-sm shrink-0 text-[var(--color-bronze-dark)]" aria-hidden="true" /> สำรวจ
          </h6>
          <ul className="flex flex-col gap-2.5">
            {EXPLORE.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* เกี่ยวกับ */}
        <div className="md:col-span-3">
          <h6 className="mb-3 flex items-center gap-1.5 text-[length:var(--type-caption)] font-medium leading-ds-caption text-[color:var(--color-stone)]">
            <BookIcon className="ds-icon ds-icon-sm shrink-0 text-[var(--color-bronze-dark)]" aria-hidden="true" /> เกี่ยวกับ
          </h6>
          <ul className="flex flex-col gap-2.5">
            {ABOUT.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-(--width-content) flex-col items-center justify-between gap-4 border-t border-accent/10 px-4 sm:px-6 pt-8 sm:flex-row">
        <p className="text-center text-xs leading-ds-caption text-text-secondary/55 sm:text-left">
          © 2026 <span className="text-accent">ARCHRON</span>
          {totalViews != null && totalViews > 0 ? (
            <>
              <span className="px-1.5 text-text-secondary/50">·</span>
              <span className="inline-flex items-center gap-1 text-text-secondary/70">
                <EyeIcon className="ds-icon ds-icon-xs shrink-0 text-accent/70 stroke-[1.75]" aria-hidden="true" />
                ผู้เยี่ยมชม {totalViews.toLocaleString("th-TH")} ครั้ง
              </span>
            </>
          ) : null}
        </p>
        <div className="flex items-center gap-6">
          <p className="text-center font-serif text-sm italic text-text-secondary/70 sm:text-right">
            สร้างเพื่อการอ่านและการตีความอย่างมีบริบท
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 font-serif text-xs leading-ds-caption text-text-secondary/60 transition-colors hover:text-accent"
            aria-label="เลื่อนขึ้นบนสุด"
          >
            ขึ้นบนสุด
            <ArrowUpIcon className="ds-icon ds-icon-xs" />
          </button>
        </div>
      </div>
    </footer>
  );
}

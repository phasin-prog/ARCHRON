"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
];

const ABOUT = [
  { label: "เกี่ยวกับ ARCHRON", href: "/about" },
  { label: "ปฏิญญา (Manifesto)", href: "/manifesto" },
  { label: "แหล่งอ้างอิง", href: "/sources" },
  { label: "วิเคราะห์บุคลิกภาพ (Guide)", href: "/guide" },
  { label: "คำถามที่พบบ่อย", href: "/faq" },
  { label: "สนับสนุนโครงการ", href: "/support" },
];

export function SiteFooter() {
  const pathname = usePathname();
  const [totalViews, setTotalViews] = useState<number | null>(null);

  useEffect(() => {
    const supabase = createClerkSupabaseClient(async () => null);
    let active = true;
    getTotalPageViews(supabase).then((t) => {
      if (active) setTotalViews(t);
    });
    return () => {
      active = false;
    };
  }, []);

  if (pathname?.startsWith("/studio")) return null;

  const linkClass =
    "inline-flex items-center gap-2 text-sm text-[var(--color-graphite)] transition-colors hover:text-[var(--color-ink)]";

  return (
    <footer id="footer" className="relative z-10 w-full border-t border-[var(--color-line)] bg-[var(--color-paper)] py-14">
      <div className="mx-auto grid max-w-[var(--container-main)] grid-cols-1 gap-10 px-5 sm:px-8 md:grid-cols-12 md:gap-x-12 lg:px-12">
        {/* Brand */}
        <div className="md:col-span-6">
          <h6 className="mb-3 flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.06em] text-[var(--color-stone)]">
            <PersonIcon className="h-4 w-4 shrink-0 text-[var(--color-bronze-dark)]" aria-hidden="true" /> ผู้เขียน
          </h6>
          <div className="flex items-center gap-2.5 text-[var(--color-ink)]">
            <ArchronLogomark className="h-7 w-7 shrink-0" />
            <span className="font-wordmark text-[20px] font-semibold tracking-[0.18em]">ARCHRON</span>
          </div>
          <p className="mt-3 font-serif text-[16px] italic text-[var(--color-bronze-dark)]">
            Nature gives us Being. Choice writes our Story.
          </p>
          <p className="mt-2 max-w-md text-[14px] leading-[1.7] text-[var(--color-graphite)]">
            คลังความเข้าใจมนุษย์ที่มีชีวิต — ค่อย ๆ เขียน รวบรวม และเชื่อมโยงศาสตร์ต่าง ๆ
            ตั้งแต่จุดกำเนิด ผ่านกาลเวลา
          </p>
          <p className="mt-4 text-[13px] text-[var(--color-stone)]">
            บันทึกโดย{" "}
            <span className="font-wordmark tracking-[0.12em] text-[var(--color-ink)]">Archeon</span> — ผู้แสวงหาต้นกำเนิด
          </p>
          <div className="mt-5 flex gap-3">
            <Link
              href="/support"
              aria-label="สนับสนุนโครงการ"
              className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] text-[var(--color-graphite)] transition-colors hover:border-[var(--color-bronze)] hover:text-[var(--color-ink)]"
            >
              <HeartIcon className="h-[18px] w-[18px]" />
            </Link>
            <Link
              href="/manifesto"
              aria-label="ปฏิญญา"
              className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] text-[var(--color-graphite)] transition-colors hover:border-[var(--color-bronze)] hover:text-[var(--color-ink)]"
            >
              <ManifestoIcon className="h-[18px] w-[18px]" />
            </Link>
          </div>
        </div>

        {/* Explore */}
        <div className="md:col-span-3">
          <h6 className="mb-3 flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.06em] text-[var(--color-stone)]">
            <ExplorerIcon className="h-4 w-4 shrink-0 text-[var(--color-bronze-dark)]" aria-hidden="true" /> สำรวจ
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
          <h6 className="mb-3 flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.06em] text-[var(--color-stone)]">
            <BookIcon className="h-4 w-4 shrink-0 text-[var(--color-bronze-dark)]" aria-hidden="true" /> เกี่ยวกับ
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
        <p className="text-center text-xs leading-relaxed tracking-wide text-text-secondary/55 sm:text-left">
          © 2026 <span className="text-accent">ARCHRON</span>
          {totalViews != null && totalViews > 0 ? (
            <>
              <span className="px-1.5 text-text-secondary/50">·</span>
              <span className="inline-flex items-center gap-1 text-text-secondary/70">
                <EyeIcon className="h-3.5 w-3.5 shrink-0 text-accent/70 stroke-[1.75]" aria-hidden="true" />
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
            className="inline-flex items-center gap-1.5 font-serif text-xs tracking-[0.08em] text-text-secondary/60 transition-colors hover:text-accent"
            aria-label="เลื่อนขึ้นบนสุด"
          >
            ขึ้นบนสุด
            <ArrowUpIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

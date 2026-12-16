"use client";

import Link from "next/link";
import {
  ArchronLogomark,
  HeartIcon,
  ManifestoIcon,
  ArrowUpIcon,
  ExplorerIcon,
  ZeroApiShieldIcon,
} from "@/components/icons";

const HUBS = [
  { label: "คลังความรู้ (Library)", href: "/library" },
  { label: "พจนานุกรมศัพท์ (Lexicon)", href: "/lexicon" },
  { label: "แผนที่ความสัมพันธ์ (Constellation)", href: "/constellation" },
  { label: "ห้องทดลองจิตใจ (Labs)", href: "/labs" },
  { label: "สำนักคิด (Schools)", href: "/schools" },
  { label: "นักปราชญ์และสำนักคิด (Thinkers)", href: "/thinkers" },
  { label: "ตู้นิรภัยส่วนตัว (Vault)", href: "/vault" },
];

const ABOUT = [
  { label: "เกี่ยวกับ ARCHRON", href: "/about" },
  { label: "ปฏิญญา (Manifesto)", href: "/manifesto" },
  { label: "คำถามที่พบบ่อย", href: "/faq" },
  { label: "สนับสนุนโครงการ", href: "/support" },
];

export function SiteFooter() {
  const linkClass =
    "inline-flex items-center gap-2 text-sm text-[var(--color-graphite)] transition-colors hover:text-[var(--color-ink)]";

  return (
    <footer
      id="footer"
      className="relative z-10 w-full border-t border-[var(--color-line)] bg-[var(--color-paper)] py-14"
    >
      <div className="mx-auto grid max-w-[var(--container-main)] grid-cols-1 gap-10 px-5 sm:px-8 md:grid-cols-12 md:gap-x-12 lg:px-12">
        {/* Brand */}
        <div className="md:col-span-6">
          <h6 className="mb-3 flex items-center gap-1.5 text-[length:var(--type-caption)] font-medium leading-ds-caption text-[color:var(--color-stone)]">
            <ArchronLogomark className="h-5 w-5 shrink-0" />
            <span className="font-wordmark tracking-[0.18em] text-[color:var(--color-ink)]">
              ARCHRON PROTOKALIA
            </span>
          </h6>
          <p className="max-w-md font-serif text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
            สำนักศึกษามนุษย์ข้ามศาสตร์ — เชื่อมจิตวิทยา ปรัชญา ประวัติศาสตร์ ภาษา และวิทยาศาสตร์ว่าด้วยมนุษย์เข้าด้วยกันอย่างแยกแยะแหล่งที่มาและสถานะความรู้
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-white)] px-3 py-1 text-[length:var(--type-micro)] font-medium text-[color:var(--color-graphite)]">
            <ZeroApiShieldIcon className="ds-icon ds-icon-xs text-[color:var(--color-bronze-dark)]" />
            <span>100% Zero-API Sovereign Local-First · 0 External Requests</span>
          </div>
        </div>

        {/* 6 Hubs */}
        <div className="md:col-span-3">
          <h6 className="mb-3 flex items-center gap-1.5 text-[length:var(--type-caption)] font-semibold uppercase tracking-[0.08em] text-[color:var(--color-bronze-dark)]">
            <ExplorerIcon className="ds-icon ds-icon-xs" />
            6 ศูนย์กลางความรู้
          </h6>
          <ul className="space-y-2">
            {HUBS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Governance & About */}
        <div className="md:col-span-3">
          <h6 className="mb-3 flex items-center gap-1.5 text-[length:var(--type-caption)] font-semibold uppercase tracking-[0.08em] text-[color:var(--color-bronze-dark)]">
            <ManifestoIcon className="ds-icon ds-icon-xs" />
            ธรรมาภิบาลและโครงการ
          </h6>
          <ul className="space-y-2">
            {ABOUT.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-3">
            <Link
              href="/support"
              className="inline-flex items-center gap-1.5 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)] hover:underline"
            >
              <HeartIcon className="ds-icon ds-icon-xs" />
              สนับสนุน ARCHRON
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="กลับขึ้นด้านบน"
              className="ml-auto flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] text-[color:var(--color-graphite)] hover:border-[var(--color-bronze)] hover:text-[color:var(--color-ink)]"
            >
              <ArrowUpIcon className="ds-icon ds-icon-sm" />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[var(--container-main)] flex-wrap items-center justify-between gap-4 border-t border-[var(--color-line)] px-5 pt-6 text-[length:var(--type-micro)] text-[color:var(--color-stone)] sm:px-8 lg:px-12">
        <p>© {new Date().getFullYear()} ARCHRON PROTOKALIA — Local-First Sovereign Knowledge Archive</p>
        <p>ไม่มีการเก็บข้อมูลส่วนตัวบนเซิร์ฟเวอร์ · ไม่ใช่เครื่องมือวินิจฉัยทางการแพทย์</p>
      </div>
    </footer>
  );
}

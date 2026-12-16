"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArchronLogomark,
  KnowledgeHubIcon,
  ManifestoIcon,
  HelpIcon,
  HeartIcon,
  SearchIcon,
  MenuIcon,
  CloseIcon,
  ArrowRightIcon,
  SchoolIcon,
  ChevronDownIcon,
  BookIcon,
  ConceptIcon,
  PathIcon,
  RootIcon,
  SynthesisIcon,
} from "@/components/icons";
import { ThemeSwitcher } from "@/components/theme-switcher";

type IconComponent = React.ComponentType<{ className?: string }>;
type NavItem = { label: string; href: string; Icon: IconComponent };

const NAV: NavItem[] = [
  { label: "หน้าแรก", href: "/", Icon: ManifestoIcon },
  { label: "คลังความรู้", href: "/library", Icon: KnowledgeHubIcon },
  { label: "ศาสตร์วิชา", href: "/disciplines", Icon: SchoolIcon },
  { label: "การเรียนรู้", href: "/learning", Icon: PathIcon },
  { label: "เกี่ยวกับ", href: "/about", Icon: HelpIcon },
];

const KNOWLEDGE_SUB = [
  { label: "คลังความรู้รวม (Library)", href: "/library", desc: "กรองตามศาสตร์ ประเภท และระดับ", Icon: KnowledgeHubIcon },
  { label: "อ่านงานเขียน", href: "/articles", desc: "บทความอธิบายแนวคิดสำคัญ", Icon: BookIcon },
  { label: "คลังแนวคิด", href: "/concepts", desc: "ระบบความรู้แบบเชื่อมโยง", Icon: ConceptIcon },
  { label: "นักปราชญ์", href: "/thinkers", desc: "ประวัติและคุณูปการ", Icon: SchoolIcon },
  { label: "แผนที่ความสัมพันธ์", href: "/constellation", desc: "โครงข่ายความรู้", Icon: SynthesisIcon },
  { label: "เปรียบเทียบแนวคิด", href: "/compare", desc: "ตารางวิเคราะห์ข้ามศาสตร์", Icon: RootIcon },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname?.startsWith(href + "/");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 1024 && open) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("keydown", onEsc);
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  const readingPaths = ["/articles/", "/concepts/", "/books/"];
  const isReadingPage = readingPaths.some((p) => pathname?.startsWith(p));
  if (isReadingPage) return null;

  const navLinkClass = (href: string) =>
    `whitespace-nowrap px-2 py-1.5 text-[length:var(--type-body-sm)] font-medium tracking-[0.01em] transition-colors ${
      isActive(href)
        ? "text-[var(--color-bronze-dark)] border-b-2 border-[var(--color-bronze-dark)]"
        : "text-[var(--color-graphite)] hover:text-[var(--color-ink)]"
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[var(--color-paper)]">
        {/* Desktop (>lg) */}
        <div className="hidden lg:block">
          <div className="mx-auto flex h-16 max-w-[var(--container-main)] items-center justify-between gap-6 px-8 lg:px-12">
            <div className="flex items-center gap-10">
              <Link
                href="/"
                className="flex items-center gap-2.5 text-[var(--color-ink)] transition-opacity hover:opacity-80"
                aria-label="ARCHRON หน้าแรก"
              >
                <ArchronLogomark className="h-6 w-6 shrink-0" />
                <span className="font-wordmark text-[length:var(--type-body-lg)] font-semibold tracking-[0.18em]">ARCHRON</span>
              </Link>

              <nav className="flex items-center gap-4 xl:gap-6" aria-label="เมนูหลัก">
                <Link href="/" className={navLinkClass("/")} data-nav-label="หน้าแรก">
                  หน้าแรก
                </Link>
                <div className="group relative">
                  <Link
                    href="/library"
                    className={`${navLinkClass("/library")} inline-flex items-center gap-1`}
                    data-nav-label="คลังความรู้"
                  >
                    คลังความรู้
                    <ChevronDownIcon className="ds-icon ds-icon-xs transition-transform duration-150 group-hover:rotate-180" />
                  </Link>
                  <div className="pointer-events-none absolute left-0 top-[calc(100%+8px)] z-50 w-[440px] max-w-[calc(100vw-2rem)] rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-2 opacity-0 transition-opacity duration-150 group-hover:pointer-events-auto group-hover:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100">
                    <div className="grid grid-cols-2 gap-0.5">
                      {KNOWLEDGE_SUB.map((sub) => {
                        const subActive = pathname === sub.href || pathname?.startsWith(sub.href + "/");
                        return (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={`flex items-start gap-3 rounded-[var(--radius-md)] px-3 py-2.5 transition-colors ${
                              subActive
                                ? "bg-[var(--color-paper)] text-[var(--color-bronze-dark)]"
                                : "text-[var(--color-ink)] hover:bg-[var(--color-paper)]"
                            }`}
                          >
                            <sub.Icon className={`mt-0.5 h-[18px] w-[18px] shrink-0 ${subActive ? "text-[var(--color-bronze-dark)]" : "text-[var(--color-stone)]"}`} />
                            <div>
                              <div className="text-sm font-medium">{sub.label}</div>
                              <div className="text-xs text-[var(--color-stone)]">{sub.desc}</div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="mx-2 my-1 h-px bg-[var(--color-line)]" />
                    <Link
                      href="/library"
                      className="flex items-center gap-2 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium text-[var(--color-bronze-dark)] transition-colors hover:bg-[var(--color-paper)]"
                    >
                      เปิดคลังความรู้ทั้งหมด
                      <ArrowRightIcon className="ds-icon ds-icon-xs" />
                    </Link>
                  </div>
                </div>
                {NAV.filter((item) => item.href !== "/" && item.href !== "/library").map((item) => (
                  <Link key={item.href} href={item.href} className={navLinkClass(item.href)} data-nav-label={item.label}>
                    {item.label}
                  </Link>
                ))}
                <ThemeSwitcher />
              </nav>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/search"
                aria-label="ค้นหา"
                className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-graphite)] transition-colors hover:bg-[var(--color-white)] hover:text-[var(--color-ink)]"
              >
                <SearchIcon className="ds-icon ds-icon-sm" />
              </Link>
              <Link
                href="/my-learning"
                aria-label="การเรียนและบุ๊กมาร์กของฉัน"
                title="การเรียนของฉัน (บุ๊กมาร์ก / บันทึก / แฟลชการ์ด)"
                className="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-3 text-[length:var(--type-caption)] font-medium text-[color:var(--color-ink)] transition-colors hover:border-[var(--color-bronze)]"
              >
                <BookIcon className="ds-icon ds-icon-sm shrink-0 text-[var(--color-bronze-dark)]" />
                <span>บันทึกของฉัน</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile (<lg) */}
        <div className="flex h-14 items-center justify-between px-5 lg:hidden">
          <Link
            href="/"
            className="flex items-center gap-2 text-[var(--color-ink)] transition-opacity hover:opacity-80"
            aria-label="ARCHRON หน้าแรก"
          >
            <ArchronLogomark className="h-6 w-6 shrink-0" />
            <span className="font-wordmark text-[length:var(--type-body)] font-semibold tracking-[0.18em]">ARCHRON</span>
          </Link>
          <div className="flex items-center gap-1">
            <ThemeSwitcher />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-white)]"
              aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? <CloseIcon className="ds-icon ds-icon-lg" /> : <MenuIcon className="ds-icon ds-icon-lg" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {open ? (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="เมนูนำทาง"
          className="fixed inset-0 z-[60] flex flex-col justify-between overflow-y-auto bg-[var(--color-paper)] lg:hidden print:hidden"
        >
          <div className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between border-b border-[var(--color-line)] bg-[var(--color-paper)] px-5">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 text-[var(--color-ink)]"
              aria-label="ARCHRON หน้าแรก"
            >
              <ArchronLogomark className="h-6 w-6 shrink-0" />
              <span className="font-wordmark text-[length:var(--type-body)] font-semibold tracking-[0.18em]">ARCHRON</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] text-[var(--color-ink)]"
              aria-label="ปิดเมนู"
            >
              <CloseIcon className="ds-icon" />
            </button>
          </div>

          <div className="flex-1 space-y-6 px-5 py-6">
            <Link
              href="/search"
              onClick={() => setOpen(false)}
              className="flex h-[44px] w-full items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] px-3.5 text-[length:var(--type-body-sm)] text-[color:var(--color-stone)] hover:border-[var(--color-bronze)] hover:text-[color:var(--color-ink)]"
            >
              <SearchIcon className="ds-icon ds-icon-sm text-[var(--color-bronze-dark)]" />
              <span>ค้นหาความรู้ แนวคิด หรือสำนักคิด...</span>
            </Link>

            <div className="space-y-2.5">
              {NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    data-nav-label={item.label}
                    className={`flex items-center gap-3 rounded-[var(--radius-md)] border p-3.5 transition-colors ${
                      active
                        ? "border-[var(--color-bronze-dark)] bg-[var(--color-white)] text-[var(--color-bronze-dark)]"
                        : "border-[var(--color-line)] bg-[var(--color-white)] text-[var(--color-ink)] hover:border-[var(--color-bronze)]"
                    }`}
                  >
                    <item.Icon className="h-5 w-5 shrink-0 text-[var(--color-bronze-dark)]" />
                    <span className="text-[length:var(--type-body-sm)] font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-auto shrink-0 space-y-3 border-t border-[var(--color-line)] bg-[var(--color-paper)] px-5 py-5">
            <Link
              href="/my-learning"
              onClick={() => setOpen(false)}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-ink)] hover:border-[var(--color-bronze)]"
            >
              <BookIcon className="ds-icon ds-icon-sm text-[var(--color-bronze-dark)]" />
              <span>การเรียนและบันทึกของฉัน</span>
            </Link>
            <div className="text-center">
              <Link
                href="/support"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 text-[length:var(--type-caption)] text-[color:var(--color-stone)] hover:text-[color:var(--color-ink)]"
              >
                <HeartIcon className="ds-icon ds-icon-xs text-[var(--color-bronze-dark)]" />
                <span>สนับสนุนโครงการ ARCHRON</span>
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

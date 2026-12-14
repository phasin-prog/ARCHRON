"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArchronLogomark,
  KnowledgeHubIcon,
  ManifestoIcon,
  QuoteIcon,
  ExternalLinkIcon,
  HelpIcon,
  HeartIcon,
  SearchIcon,
  MenuIcon,
  CloseIcon,
  LoginIcon,
  EditIcon,
  LogoutIcon,
  PersonIcon,
  ArrowRightIcon,
  HistoryIcon,
  SchoolIcon,
  ChevronDownIcon,
  BookIcon,
  ConceptIcon,
  PathIcon,
  RootIcon,
  SynthesisIcon,
} from "@/components/icons";
import { SignedIn, SignedOut, useClerk, useUser } from "@clerk/nextjs";
import { roleFromMetadata, isAdmin } from "@/lib/content/utils/roles";
import { AccountPortalSummary } from "@/components/guide/account-portal-summary";

type IconComponent = React.ComponentType<{ className?: string }>;
type Tier = "primary" | "standard";
type NavItem = { label: string; href: string; Icon: IconComponent; tier: Tier };

// ลิงก์ระดับบน — ลดเหลือ 5-6 จุดตัดสินใจ (Hick's Law / Miller's Law)
// primary = เด่นสุด, standard = ปานกลาง, utility = dropdown "เพิ่มเติม", support = pill
const NAV: NavItem[] = [
  { label: "หน้าแรก", href: "/", Icon: ManifestoIcon, tier: "standard" },
  { label: "คลังความรู้", href: "/library", Icon: KnowledgeHubIcon, tier: "primary" },
  { label: "ศาสตร์วิชา", href: "/disciplines", Icon: SchoolIcon, tier: "standard" },
  { label: "การเรียนรู้", href: "/learning", Icon: PathIcon, tier: "standard" },
  { label: "เกี่ยวกับ", href: "/about", Icon: HelpIcon, tier: "standard" },
];

const KNOWLEDGE_SUB = [
  { label: "คลังความรู้รวม (Library)", href: "/library", desc: "กรองตามศาสตร์ ประเภท และระดับ", Icon: KnowledgeHubIcon },
  { label: "อ่านงานเขียน", href: "/articles", desc: "บทความอธิบายแนวคิดสำคัญ", Icon: BookIcon },
  { label: "คลังแนวคิด", href: "/concepts", desc: "ระบบความรู้แบบเชื่อมโยง", Icon: ConceptIcon },
  { label: "นักปราชญ์", href: "/thinkers", desc: "ประวัติและคุณูปการ", Icon: SchoolIcon },
  { label: "รากแนวคิด (ตระกูลแนวคิด)", href: "/constellation", desc: "สายตระกูลและการสืบทอดแนวคิด", Icon: SynthesisIcon },
  { label: "เปรียบเทียบแนวคิด", href: "/compare", desc: "ตารางวิเคราะห์ข้ามศาสตร์", Icon: RootIcon },
];

// สีลิงก์เดสก์ท็อปตาม tier (ไม่มีไอคอนบนเดสก์ท็อป — ลดความแน่น)
function tierClass(tier: Tier, isActive: boolean): string {
  if (isActive) return "text-accent font-semibold";
  if (tier === "primary") return "text-text-heading hover:text-accent";
  return "text-text-secondary hover:text-accent";
}

const HAS_CLERK = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

function ClerkDesktopAccount({
  acctOpen,
  setAcctOpen,
  menuItem,
}: {
  acctOpen: boolean;
  setAcctOpen: React.Dispatch<React.SetStateAction<boolean>>;
  menuItem: string;
}) {
  const clerk = useClerk();
  const { user } = useUser();
  const role = roleFromMetadata(user?.publicMetadata);
  const admin = isAdmin(role);

  return (
    <>
      <SignedIn>
        <Link
          href="/profile"
          aria-label="โปรไฟล์ของฉัน"
          className="flex h-11 w-11 items-center justify-center rounded-full text-text-secondary transition-colors hover:text-accent"
        >
          <PersonIcon className="h-[20px] w-[20px]" />
        </Link>
      </SignedIn>
      <div className="relative">
        <button
          type="button"
          onClick={() => setAcctOpen((v) => !v)}
          aria-expanded={acctOpen}
          aria-haspopup="menu"
          aria-controls="account-menu"
          aria-label="เมนูบัญชี"
          className="flex items-center gap-2 rounded-full border border-accent/20 py-1.5 pl-2.5 pr-3 text-sm font-serif text-accent transition-colors hover:border-accent/40 hover:text-accent"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10">
            <PersonIcon className="h-[16px] w-[16px]" />
          </span>
          <span>บัญชี</span>
          <ChevronDownIcon
            className={`h-3.5 w-3.5 transition-transform duration-200 ${acctOpen ? "rotate-180" : ""}`}
          />
        </button>
        <div
          id="account-menu"
          role="menu"
          className={`absolute right-0 top-[calc(100%+10px)] min-w-[280px] rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-1.5 transition-all duration-150 ${
            acctOpen ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none -translate-y-1"
          }`}
        >
          <SignedOut>
            <p className="px-3 pb-1 pt-2 text-sm font-medium text-text-secondary/80">ยินดีต้อนรับ</p>
            <Link href="/th/login" onClick={() => setAcctOpen(false)} className={menuItem} role="menuitem">
              <LoginIcon className="h-[18px] w-[18px] text-accent" />
              เข้าสู่ระบบ
            </Link>
          </SignedOut>
          <SignedIn>
            <p className="px-3 pb-1 pt-2 text-sm font-medium text-text-secondary/80">บัญชีของคุณ</p>
            <Link href="/profile" onClick={() => setAcctOpen(false)} className={menuItem} role="menuitem">
              <PersonIcon className="h-[18px] w-[18px] text-accent" />
              โปรไฟล์ของฉัน
            </Link>
            <Link href="/studio" onClick={() => setAcctOpen(false)} className={menuItem} role="menuitem">
              <EditIcon className="h-[18px] w-[18px] text-accent" />
              Studio
            </Link>
            {admin && (
              <Link href="/studio/invoices" onClick={() => setAcctOpen(false)} className={menuItem} role="menuitem">
                <HistoryIcon className="h-[18px] w-[18px] text-accent" />
                Invoices
              </Link>
            )}
            <span className="my-1.5 block h-px bg-border/30" aria-hidden="true" />
            <div className="rounded-lg bg-bg-elevated/50 mx-1">
              <AccountPortalSummary />
            </div>
            <span className="my-1.5 block h-px bg-border/30" aria-hidden="true" />
            <button
              type="button"
              onClick={() => { setAcctOpen(false); clerk.signOut(); }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-error transition-colors hover:bg-error/10"
              role="menuitem"
            >
              <LogoutIcon className="h-[18px] w-[18px]" />
              ออกจากระบบ
            </button>
          </SignedIn>
        </div>
      </div>
    </>
  );
}

function ClerkMobileAccount({ setOpen }: { setOpen: (v: boolean) => void }) {
  const clerk = useClerk();
  return (
    <>
      <SignedOut>
        <Link
          href="/th/login"
          onClick={() => setOpen(false)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent py-3 text-base font-semibold text-bg transition-all hover:opacity-95"
        >
          <LoginIcon className="h-5 w-5" />
          <span>เข้าสู่ระบบ</span>
        </Link>
      </SignedOut>
      <SignedIn>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <Link
              href="/profile"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-accent/30 bg-accent/15 py-2.5 text-sm font-semibold text-accent transition-all hover:bg-accent hover:text-bg"
            >
              <PersonIcon className="h-4 w-4 shrink-0" />
              <span>โปรไฟล์ของฉัน</span>
            </Link>
            <Link
              href="/studio"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-border/40 bg-text-heading/5 py-2.5 text-sm font-medium text-text-heading transition-all hover:bg-text-heading/10"
            >
              <EditIcon className="h-4 w-4 shrink-0 text-accent" />
              <span>Studio</span>
            </Link>
          </div>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              clerk.signOut();
            }}
            className="flex w-full items-center justify-center gap-2 py-1.5 text-xs font-medium text-error/80 transition-colors hover:text-error cursor-pointer"
          >
            <LogoutIcon className="h-4 w-4 shrink-0" />
            <span>ออกจากระบบ</span>
          </button>
        </div>
      </SignedIn>
    </>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [acctOpen, setAcctOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const acctRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || !!pathname?.startsWith(href + "/") || pathname === href;

  useEffect(() => {
    let rafId: number;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => setScrolled(window.scrollY > 12));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // ล็อกการเลื่อนหน้าเว็บ (Body scroll lock) เมื่อเปิดเมนูมือถือ
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // ปิดเมนูมือถือและคืนค่า body scroll เมื่อปรับขนาดหน้าจอ >= 1024px
  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 1024 && open) {
        setOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  // ปิดเมนูมือถือเมื่อกดปุ่ม Esc
  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [open]);

  // ปิด dropdown บัญชีเมื่อคลิกนอก / กด Esc
  useEffect(() => {
    if (!acctOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (acctRef.current && !acctRef.current.contains(e.target as Node)) setAcctOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAcctOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onEsc);
    };
  }, [acctOpen]);

  // หน้า Studio เป็นพื้นที่ทำงาน (มี chrome ของตัวเอง) — ซ่อน header สาธารณะ
  // หน้าอ่านเนื้อหา (articles/concepts/books detail) — ซ่อน header เพื่อให้ focus ที่การอ่าน
  const readingPaths = ["/articles/", "/concepts/", "/books/"];
  const isReadingPage = readingPaths.some((p) => pathname?.startsWith(p));
  if (pathname?.startsWith("/studio") || isReadingPage) return null;

  const menuItem =
    "flex w-full items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-left text-sm text-[var(--color-graphite)] transition-colors hover:bg-[var(--color-paper)] hover:text-[var(--color-ink)]";

  const navLinkClass = (href: string) =>
    `px-2 py-1.5 text-[15px] font-medium tracking-[0.01em] transition-colors ${
      isActive(href)
        ? "text-[var(--color-bronze-dark)] border-b-2 border-[var(--color-bronze-dark)]"
        : "text-[var(--color-graphite)] hover:text-[var(--color-ink)]"
    }`;

  return (
    <>
    <header className={`sticky top-0 z-50 border-b border-[var(--color-line)] bg-[var(--color-paper)] ${scrolled ? "" : ""}`}>
      {/* Desktop (>lg) — Editorial single-row header */}
      <div className="hidden lg:block">
        <div className="mx-auto flex h-16 max-w-[var(--container-main)] items-center justify-between gap-6 px-8 lg:px-12">
          <div className="flex items-center gap-10">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-[var(--color-ink)] transition-opacity hover:opacity-80"
              aria-label="ARCHRON หน้าแรก"
            >
              <ArchronLogomark className="h-6 w-6 shrink-0" />
              <span className="font-wordmark text-[18px] font-semibold tracking-[0.18em]">ARCHRON</span>
            </Link>

            <nav className="flex items-center gap-6" aria-label="เมนูหลัก">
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
                  <ChevronDownIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:rotate-180" />
                </Link>
                <div className="pointer-events-none absolute left-0 top-[calc(100%+8px)] z-50 w-[440px] rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-2 opacity-0 transition-opacity duration-150 group-hover:pointer-events-auto group-hover:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100">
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
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
              {NAV.filter((item) => item.href !== "/" && item.href !== "/library").map((item) => (
                <Link key={item.href} href={item.href} className={navLinkClass(item.href)} data-nav-label={item.label}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/search"
              aria-label="ค้นหา"
              className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-graphite)] transition-colors hover:bg-[var(--color-white)] hover:text-[var(--color-ink)]"
            >
              <SearchIcon className="h-[18px] w-[18px]" />
            </Link>
            <Link
              href="/my-learning"
              aria-label="การเรียนและบุ๊กมาร์กของฉัน"
              title="การเรียนของฉัน (บุ๊กมาร์ก / บันทึก / แฟลชการ์ด)"
              className="flex h-10 items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-3 text-[13px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-bronze)]"
            >
              <BookIcon className="h-4 w-4 text-[var(--color-bronze-dark)]" />
              <span>บันทึกของฉัน</span>
            </Link>
            {HAS_CLERK ? (
              <div className="flex items-center gap-2" ref={acctRef}>
                <ClerkDesktopAccount acctOpen={acctOpen} setAcctOpen={setAcctOpen} menuItem={menuItem} />
              </div>
            ) : (
              <Link
                href="/profile"
                aria-label="โปรไฟล์"
                className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-graphite)] transition-colors hover:bg-[var(--color-white)] hover:text-[var(--color-ink)]"
              >
                <PersonIcon className="h-[18px] w-[18px]" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Mobile (<lg) — logo left + hamburger right */}
      <div className="flex h-14 items-center justify-between px-5 lg:hidden">
        <Link
          href="/"
          className="flex items-center gap-2 text-[var(--color-ink)] transition-opacity hover:opacity-80"
          aria-label="ARCHRON หน้าแรก"
        >
          <ArchronLogomark className="h-6 w-6 shrink-0" />
          <span className="font-wordmark text-[17px] font-semibold tracking-[0.18em]">ARCHRON</span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-white)]"
          aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

    </header>

      {/* Mobile (<lg) — Full-screen drawer (solid paper, zero backdrop-blur) */}
      {open ? (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="เมนูนำทางและบัญชีผู้ใช้"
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
              <span className="font-wordmark text-[17px] font-semibold tracking-[0.18em]">ARCHRON</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] text-[var(--color-ink)]"
              aria-label="ปิดเมนู"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Main Content Area: Search Bar + Nav Groups */}
          <div className="flex-1 px-4 py-6 sm:px-6 space-y-6">
            {/* Integrated Search Bar */}
            <Link
              href="/search"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-3 rounded-xl border border-border/40 bg-text-heading/[0.04] px-4 py-3 text-text-secondary transition-all hover:border-accent/50 hover:bg-text-heading/[0.06] hover:text-text-heading shadow-sm"
            >
              <SearchIcon className="h-5 w-5 text-accent" />
              <span className="text-base font-medium">ค้นหาความรู้ แนวคิด หรือสำนักคิด...</span>
            </Link>

            {/* Nav Items */}
            <div className="space-y-2.5">
              {NAV.map((item) => {
                let subLabel = "สำรวจและค้นหาเนื้อหาในคลังความรู้";
                if (item.href === "/") subLabel = "หน้าแรก — จุดเริ่มต้นของคลังความรู้";
                else if (item.href === "/library") subLabel = "บทความ แนวคิด หนังสือ และทรัพยากรทั้งหมด";
                else if (item.href === "/disciplines") subLabel = "สำรวจ 9 แขนงศาสตร์ว่าด้วยมนุษย์";
                else if (item.href === "/learning") subLabel = "เส้นทางการเรียนรู้ คอร์ส แบบฝึกหัด และแฟลชการ์ด";
                else if (item.href === "/about") subLabel = "ปฏิญญา แหล่งอ้างอิง คู่มือ และคำถามที่พบบ่อย";

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    data-nav-label={item.label}
                    className={`flex items-start gap-3.5 rounded-2xl border p-4 transition-all ${
                      isActive(item.href)
                        ? "border-accent/60 bg-accent/10"
                        : "border-border/30 bg-text-heading/[0.025] hover:border-accent/40 hover:bg-text-heading/[0.06]"
                    }`}
                  >
                    <item.Icon
                      className={`mt-0.5 h-6 w-6 shrink-0 transition-colors ${
                        isActive(item.href) ? "text-accent" : "text-accent/80"
                      }`}
                    />
                    <div className="flex flex-col">
                      <span
                        className={`text-base font-semibold tracking-wide ${
                          isActive(item.href) ? "text-accent" : "text-text-heading"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="mt-0.5 text-xs text-text-secondary/70 font-normal">
                        {subLabel}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

          </div>

          {/* Bottom Pinned Section: User Card & Support Footer */}
          <div className="mt-auto shrink-0 border-t border-border/30 bg-bg px-4 py-5 sm:px-6 backdrop-blur-md space-y-4">
            {HAS_CLERK ? (
              <ClerkMobileAccount setOpen={setOpen} />
            ) : (
              <Link
                href="/my-learning"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-accent/30 bg-accent/10 py-3 text-sm font-semibold text-accent"
              >
                <BookIcon className="h-4 w-4" />
                <span>การเรียนและบันทึกของฉัน</span>
              </Link>
            )}

            {/* Support Project Link */}
            <div className="pt-1 text-center">
              <Link
                href="/support"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-accent/20 px-4 py-1 text-xs text-accent/80 transition-colors hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
              >
                <HeartIcon className="h-3.5 w-3.5 text-accent" />
                <span>สนับสนุนโครงการ Archron</span>
              </Link>
            </div>
          </div>
        </div>
      ) : null}
  </>
  );
}

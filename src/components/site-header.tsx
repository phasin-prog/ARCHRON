"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArchronLogomark,
  KnowledgeHubIcon,
  TermIcon,
  SynthesisIcon,
  MicroLabIcon,
  SchoolIcon,
  LocalVaultIcon,
  HeartIcon,
  SearchIcon,
  MenuIcon,
  CloseIcon,
} from "@/components/icons";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { PRIMARY_HUBS } from "@/lib/navigation/site-map";

type IconComponent = React.ComponentType<{ className?: string }>;
type HubHref = (typeof PRIMARY_HUBS)[number]["href"];

const HUB_ICON_BY_HREF: Record<HubHref, IconComponent> = {
  "/library": KnowledgeHubIcon,
  "/lexicon": TermIcon,
  "/constellation": SynthesisIcon,
  "/labs": MicroLabIcon,
  "/thinkers": SchoolIcon,
  "/vault": LocalVaultIcon,
};

// 6 Primary Hubs - ป้ายและลำดับมาจากแหล่งกลาง src/lib/navigation/site-map.ts
const HUB_NAV = PRIMARY_HUBS.map((hub) => ({
  ...hub,
  Icon: HUB_ICON_BY_HREF[hub.href],
}));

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
        ? "text-[color:var(--color-bronze-dark)] border-b-2 border-[var(--color-bronze-dark)]"
        : "text-[color:var(--color-graphite)] hover:text-[color:var(--color-ink)]"
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[var(--color-paper)]">
        {/* Desktop (>lg) */}
        <div className="hidden lg:block">
          <div className="mx-auto flex h-16 max-w-[var(--container-main)] items-center justify-between gap-6 px-8 lg:px-12">
            <div className="flex items-center gap-8">
              <Link
                href="/"
                className="flex items-center gap-2.5 text-[color:var(--color-ink)] transition-opacity hover:opacity-80"
                aria-label="ARCHRON หน้าแรก"
              >
                <ArchronLogomark className="ds-icon ds-icon-lg shrink-0" />
                <span className="font-wordmark text-[length:var(--type-body-lg)] font-semibold tracking-[0.18em]">ARCHRON</span>
              </Link>

              <nav className="flex items-center gap-4 xl:gap-5" aria-label="เมนูหลัก 6 ศูนย์กลาง">
                {HUB_NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={navLinkClass(item.href)}
                    data-nav-label={item.label}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-2">
              <ThemeSwitcher />
              <Link
                href="/search"
                aria-label="ค้นหา"
                className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-[color:var(--color-graphite)] transition-colors hover:bg-[var(--color-white)] hover:text-[color:var(--color-ink)]"
              >
                <SearchIcon className="ds-icon ds-icon-sm" />
              </Link>
              <Link
                href="/vault"
                aria-label="ตู้นิรภัยความรู้ส่วนตัว"
                className="flex h-11 items-center gap-1.5 whitespace-nowrap rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-3 text-[length:var(--type-caption)] font-medium text-[color:var(--color-ink)] transition-colors hover:border-[var(--color-bronze)]"
              >
                <LocalVaultIcon className="ds-icon ds-icon-sm shrink-0 text-[color:var(--color-bronze-dark)]" />
                <span>Vault</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile (<lg) */}
        <div className="flex h-14 items-center justify-between px-5 lg:hidden">
          <Link
            href="/"
            className="flex items-center gap-2 text-[color:var(--color-ink)] transition-opacity hover:opacity-80"
            aria-label="ARCHRON หน้าแรก"
          >
            <ArchronLogomark className="ds-icon ds-icon-lg shrink-0" />
            <span className="font-wordmark text-[length:var(--type-body)] font-semibold tracking-[0.18em]">ARCHRON</span>
          </Link>
          <div className="flex items-center gap-1">
            <ThemeSwitcher />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-[color:var(--color-ink)] transition-colors hover:bg-[var(--color-white)]"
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
              className="flex items-center gap-2 text-[color:var(--color-ink)]"
              aria-label="ARCHRON หน้าแรก"
            >
              <ArchronLogomark className="ds-icon ds-icon-lg shrink-0" />
              <span className="font-wordmark text-[length:var(--type-body)] font-semibold tracking-[0.18em]">ARCHRON</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] text-[color:var(--color-ink)]"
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
              <SearchIcon className="ds-icon ds-icon-sm text-[color:var(--color-bronze-dark)]" />
              <span>ค้นหาความรู้ แนวคิด หรือศัพท์บัญญัติ...</span>
            </Link>

            <div className="space-y-2.5">
              {HUB_NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    data-nav-label={item.label}
                    className={`flex items-center gap-3 rounded-[var(--radius-md)] border p-3.5 transition-colors ${
                      active
                        ? "border-[var(--color-bronze-dark)] bg-[var(--color-white)] text-[color:var(--color-bronze-dark)]"
                        : "border-[var(--color-line)] bg-[var(--color-white)] text-[color:var(--color-ink)] hover:border-[var(--color-bronze)]"
                    }`}
                  >
                    <item.Icon className="ds-icon ds-icon-md shrink-0 text-[color:var(--color-bronze-dark)]" />
                    <span className="text-[length:var(--type-body-sm)] font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-auto shrink-0 space-y-3 border-t border-[var(--color-line)] bg-[var(--color-paper)] px-5 py-5">
            <div className="text-center">
              <Link
                href="/support"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 text-[length:var(--type-caption)] text-[color:var(--color-stone)] hover:text-[color:var(--color-ink)]"
              >
                <HeartIcon className="ds-icon ds-icon-xs text-[color:var(--color-bronze-dark)]" />
                <span>สนับสนุนโครงการ ARCHRON</span>
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

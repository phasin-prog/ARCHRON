"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArchronMark,
  KnowledgeHubIcon,
  PathIcon,
  SearchIcon,
  SchoolIcon,
} from "@/components/icons";
import { haptic } from "@/lib/mobile/feedback";

type Item = { href: string; label: string; Icon: React.ComponentType<{ className?: string }> };

// Mobile Bottom Tab Bar — 5 destinations max (mobile-app-design hard rule).
// Center = home (brand mark). Hidden in Studio (writing surface) and on
// reading detail pages, where ReadingMobileBar takes the bottom slot instead
// (one bottom bar at a time — Gestalt Prägnanz / single focal region).
const ITEMS: Item[] = [
  { href: "/knowledge", label: "คลัง", Icon: KnowledgeHubIcon },
  { href: "/constellation", label: "แผนที่", Icon: PathIcon },
  { href: "/", label: "หน้าแรก", Icon: ArchronMark },
  { href: "/search", label: "ค้นหา", Icon: SearchIcon },
  { href: "/thinkers", label: "นักปราชญ์", Icon: SchoolIcon },
];

const READING_DETAIL_RE = /^\/(articles|concepts|books)\/[^/]+$/;

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Tabbar() {
  const pathname = usePathname() || "/";

  if (pathname.startsWith("/studio") || READING_DETAIL_RE.test(pathname)) return null;

  const handlePress = (href: string, active: boolean) => {
    haptic(8);
    // Re-tapping the current tab scrolls back to top (standard mobile pattern).
    if (active) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }
    void href;
  };

  return (
    <>
      {/* Spacer so page footers/content are never hidden under the fixed bar */}
      <div
        aria-hidden="true"
        className="h-[calc(53px+env(safe-area-inset-bottom,0px))] lg:hidden print:hidden"
      />
      <nav
        aria-label="นำทางหลัก"
        className="fixed inset-x-0 bottom-0 z-40 flex border-t border-[var(--color-line)] bg-[var(--color-white)] pb-[env(safe-area-inset-bottom,0px)] lg:hidden print:hidden"
      >
        {ITEMS.map((it) => {
          const active = isActive(pathname, it.href);
          return (
            <Link
              key={it.href}
              href={it.href}
              aria-label={it.label}
              aria-current={active ? "page" : undefined}
              onClick={() => handlePress(it.href, active)}
              className="relative flex min-h-[52px] flex-1 flex-col items-center justify-center gap-0.5 px-1 py-1.5 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-standard)] active:scale-95"
            >
              {/* Active indicator: position + color, never color alone (Gestalt §06) */}
              <span
                aria-hidden="true"
                className={`absolute inset-x-4 top-0 h-0.5 rounded-full bg-[var(--color-bronze)] transition-opacity duration-[var(--duration-fast)] ${
                  active ? "opacity-100" : "opacity-0"
                }`}
              />
              <it.Icon
                className={`ds-icon ds-icon-lg shrink-0 transition-colors duration-[var(--duration-fast)] ${
                  active ? "text-[color:var(--color-bronze-dark)]" : "text-[color:var(--color-stone)]"
                }`}
              />
              <span
                className={`text-[length:var(--type-micro)] leading-ds-caption transition-colors duration-[var(--duration-fast)] ${
                  active
                    ? "font-semibold text-[color:var(--color-bronze-dark)]"
                    : "font-medium text-[color:var(--color-graphite)]"
                }`}
              >
                {it.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRightIcon } from "@/components/icons";

// ปุ่มเลื่อนขึ้นบนสุด (Back to Top) - โผล่เมื่อ scroll ลงพอประมาณ, มีทุกหน้า (อยู่ใน layout)
export function ScrollToTop() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let rafId: number;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => setShow(window.scrollY > 400));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  if (pathname?.startsWith("/studio")) return null;

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="เลื่อนขึ้นบนสุด"
      className={`fixed bottom-[calc(180px+env(safe-area-inset-bottom,0px))] right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-line)] bg-[var(--color-white)] text-[color:var(--color-bronze-dark)] transition-[opacity,transform] duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] md:bottom-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowRightIcon className="ds-icon" style={{ transform: 'rotate(-90deg)' }} />
    </button>
  );
}

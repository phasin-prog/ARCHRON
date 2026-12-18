"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  CheckIcon,
  ConceptIcon,
  LinkIcon,
  PrinterIcon,
} from "@/components/icons";
import { haptic } from "@/lib/mobile/feedback";

type DockAction = {
  key: string;
  label: string;
  icon: string;
  run: () => void;
};

// Reading Dock - แถบเครื่องมือหน้าอ่าน (เฉพาะ desktop >= lg)
// downscoped: ไม่ใช่ macOS magnify dock · actions เฉพาะหน้าอ่าน ไม่ซ้ำ chrome เดิม
// hover: ไอคอน scale + ป้ายเลื่อนเข้า (transform/opacity เท่านั้น)
export function ReadingDock({ slug }: { slug: string }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const actions: DockAction[] = [
    {
      key: "copy",
      label: copied ? "คัดลอกแล้ว" : "คัดลอกลิงก์",
      icon: copied ? "check" : "link",
      run: () => {
        navigator.clipboard
          ?.writeText(window.location.href)
          .then(() => {
            haptic(12);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
          })
          .catch(() => {});
      },
    },
    {
      key: "map",
      label: "ดูในแผนที่ความสัมพันธ์",
      icon: "hub",
      run: () => router.push(`/constellation?focus=${slug}`),
    },
    {
      key: "print",
      label: "พิมพ์ / บันทึก PDF",
      icon: "print",
      run: () => window.print(),
    },
  ];

  return (
    <div className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 lg:flex">
      {actions.map((a) => (
        <button
          key={a.key}
          type="button"
          onClick={a.run}
          aria-label={a.label}
          className="group relative flex items-center justify-end"
        >
          <span className="pointer-events-none absolute right-14 translate-x-2 whitespace-nowrap rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-3 py-1.5 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-ink)] opacity-0 transition duration-[var(--duration-fast)] group-hover:translate-x-0 group-hover:opacity-100" aria-live="polite" aria-atomic="true">
            {a.label}
          </span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-line)] bg-[var(--color-white)] text-[color:var(--color-bronze-dark)] transition-colors duration-[var(--duration-fast)] group-hover:border-[var(--color-bronze)]">
            {a.key === "copy" ? (
              copied ? <CheckIcon /> : <LinkIcon />
            ) : a.key === "map" ? (
              <ConceptIcon />
            ) : (
              <PrinterIcon />
            )}
          </span>
        </button>
      ))}
    </div>
  );
}

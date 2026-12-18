"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ContextMenu, type ContextMenuItem } from "@/components/context-menu";
import { getConceptBySlug } from "@/lib/content/core/registry";

// ลิงก์ [[wikilink]] ในเนื้อหาอ่าน + Glossary (A2): hover/focus เพื่อดูนิยามสั้น
// + เมนูลัด wiki (inline, คลิกขวา/กดค้าง)
export function InternalConceptLink({ slug, label }: { slug: string; label: string }) {
  const router = useRouter();
  const href = `/concepts/${slug}`;
  const g = getConceptBySlug(slug); // ข้อมูลนิยามจาก Concept Registry

  const items: ContextMenuItem[] = [
    { label: "เปิดหน้าเต็ม", icon: "open_in_full", onSelect: () => router.push(href) },
    {
      label: "ดูในแผนที่ความสัมพันธ์",
      icon: "hub",
      onSelect: () => router.push(`/constellation?focus=${slug}`),
    },
    {
      label: "คัดลอกลิงก์",
      icon: "link",
      onSelect: () => {
        navigator.clipboard?.writeText(`${window.location.origin}${href}`).catch(() => {});
      },
    },
  ];

  return (
    <ContextMenu as="span" items={items} className="inline">
      <span className="group/gloss relative inline-block">
        <Link
          href={href}
          className="text-[color:var(--color-bronze-dark)] underline decoration-[var(--color-bronze-dark)]/30 decoration-dotted underline-offset-2 hover:decoration-[var(--color-bronze-dark)]"
        >
          {label}
        </Link>

        {/* Glossary card - แสดงเมื่อ hover/focus ถ้ามีนิยามใน registry */}
        {g ? (
          <span
            role="tooltip"
            className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 w-64 max-w-[80vw] -translate-x-1/2 translate-y-1 rounded-[var(--radius-md)] border border-[var(--color-bronze-dark)]/25 bg-[var(--color-white)] p-3 text-left opacity-0   transition duration-200 group-hover/gloss:translate-y-0 group-hover/gloss:opacity-100 group-focus-within/gloss:translate-y-0 group-focus-within/gloss:opacity-100"
          >
            <span className="block font-serif text-[length:var(--type-body-sm)] leading-ds-caption text-[color:var(--color-ink)]">
              {g.thaiTitle ?? g.title}
              {g.thaiTitle ? (
                <span className="text-[color:var(--color-graphite)]/50"> · {g.title}</span>
              ) : null}
            </span>
            {g.framework ? (
              <span className="mt-1 block text-[length:var(--type-micro)] tracking-[0.02em] text-[color:var(--color-bronze-dark)]/80">
                {g.framework}
              </span>
            ) : null}
            {g.description ? (
              <span className="mt-1.5 block text-[length:var(--type-caption)] leading-ds-body-sm text-[color:var(--color-graphite)]/80">
                {g.description}
              </span>
            ) : null}
            <span className="mt-2 block text-[length:var(--type-micro)] text-[color:var(--color-bronze-dark)]">เปิดหน้าเต็ม →</span>
          </span>
        ) : null}
      </span>
    </ContextMenu>
  );
}

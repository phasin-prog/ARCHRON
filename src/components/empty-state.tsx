import type { ReactNode } from "react";
import { BookIcon } from "@/components/icons";

// EmptyState - สถานะว่าง/ยังไม่มีเนื้อหา แบบมาตรฐาน
// ใช้ทุกหน้า list เพื่อความสม่ำเสมอ (articles, reading-sets, sources, ฯลฯ)
// icon prop accepts a ReactNode for custom icon rendering
export function EmptyState({
  title,
  description,
  action,
  children,
}: {
  icon?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--color-line)]/25 bg-[var(--color-white)]/50 p-10 text-center sm:p-12">
      {/* icon prop คงไว้เพื่อ compatibility - ทุก caller ปัจจุบันไม่ส่งค่า จึงวาด glyph มาตรฐานแทนตัวอักษร */}
      <BookIcon className="ds-icon ds-icon-lg mx-auto text-[color:var(--color-bronze-dark)]/30" />
      <p className="mt-4 font-serif text-[length:var(--type-body-lg)] leading-ds-h4 text-[color:var(--color-ink)]">{title}</p>
      {description ? (
        <p className="mt-2 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]/65">{description}</p>
      ) : null}
      {action ? <div className="mt-5">{action}</div> : null}
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}

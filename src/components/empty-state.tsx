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
    <div className="rounded-xl border border-border/25 bg-bg-card/50 p-10 text-center sm:p-12">
      {/* icon prop คงไว้เพื่อ compatibility - ทุก caller ปัจจุบันไม่ส่งค่า จึงวาด glyph มาตรฐานแทนตัวอักษร */}
      <BookIcon className="mx-auto h-10 w-10 text-accent/30" />
      <p className="mt-4 font-serif text-lg leading-ds-h4 text-text-heading">{title}</p>
      {description ? (
        <p className="mt-2 text-sm leading-ds-body-sm text-text-secondary/65">{description}</p>
      ) : null}
      {action ? <div className="mt-5">{action}</div> : null}
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}

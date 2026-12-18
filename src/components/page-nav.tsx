import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

type PageOrderEntry = {
  href: string;
  label: string;
  icon: string | null;
};

// ลำดับหน้าหลักสำหรับ prev/next - เฉพาะเส้นทางจริง (canonical) เรียงตาม 6 hubs และหน้าสำรวจ
const PAGE_ORDER: PageOrderEntry[] = [
  { href: "/library", label: "คลังความรู้", icon: null },
  { href: "/lexicon", label: "พจนานุกรม", icon: null },
  { href: "/constellation", label: "แผนที่ความรู้", icon: null },
  { href: "/labs", label: "ห้องทดลอง", icon: null },
  { href: "/thinkers", label: "นักปราชญ์", icon: null },
  { href: "/vault", label: "ตู้นิรภัย", icon: null },
  { href: "/disciplines", label: "แขนงวิชา", icon: null },
  { href: "/schools", label: "สำนักคิด", icon: null },
  { href: "/learning", label: "การเรียนรู้", icon: null },
  { href: "/search", label: "ค้นหา", icon: null },
  { href: "/manifesto", label: "ปฏิญญา", icon: null },
  { href: "/support", label: "สนับสนุน", icon: null },
];

export function PageNav({ current }: { current: string }) {
  const i = PAGE_ORDER.findIndex((p) => p.href === current);
  const prev = i > 0 ? PAGE_ORDER[i - 1] : null;
  const next = i >= 0 && i < PAGE_ORDER.length - 1 ? PAGE_ORDER[i + 1] : null;

  return (
    <nav className="tpl-reference mt-20" aria-label="นำทางระหว่างหน้า">
      <div className="grid grid-cols-1 items-center gap-4 border-t border-[var(--color-ink)]/10 pt-8 text-[length:var(--type-body-sm)] sm:grid-cols-3">
        <div>
          {prev ? (
            <Link href={prev.href} className="inline-flex items-center gap-2 text-[color:var(--color-ink)] transition-colors hover:text-[color:var(--color-bronze-dark)]">
              <ArrowRightIcon className="ds-icon ds-icon-sm rotate-180" />
              {prev.label}
            </Link>
          ) : null}
        </div>
        <div className="text-center">
          <Link href="/" className="text-[color:var(--color-graphite)] transition-colors hover:text-[color:var(--color-bronze-dark)]">
            กลับหน้าแรก
          </Link>
        </div>
        <div className="flex justify-end">
          {next ? (
            <Link href={next.href} className="inline-flex items-center gap-2 text-[color:var(--color-ink)] transition-colors hover:text-[color:var(--color-bronze-dark)]">
              {next.label}
              <ArrowRightIcon className="ds-icon ds-icon-sm" />
            </Link>
          ) : null}
        </div>
      </div>
    </nav>
  );
}

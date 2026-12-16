import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, SearchIcon } from "@/components/icons";
import { NotFoundPlayground } from "@/components/not-found-playground";

export const metadata: Metadata = {
  title: "หน้านี้ไม่มีอะไร — ARCHRON",
  description: "มีอะไรให้กดเล่นอยู่นะ — สนามเด็กเล่น Gestalt สั้น ๆ จาก ARCHRON",
};

// 404 ฉบับเล่นได้ — "หน้านี้ไม่มีอะไร แต่มีอะไรให้กดเล่นอยู่นะ" (แทนหน้าเดิม)
// Gestalt playground: Similarity / Figure–Ground / Continuity / Proximity
export default function NotFound() {
  return (
    <main className="tpl-reference flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <p className="ds-num text-[length:var(--type-micro)] font-medium tracking-[0.08em] text-[color:var(--color-bronze-dark)] uppercase">
        404
      </p>
      <h1 className="ds-balance mt-3 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
        หน้านี้ไม่มีอะไร
      </h1>
      <p className="mt-3 max-w-md font-serif text-[length:var(--type-body-lg)] leading-ds-body-lg text-[color:var(--color-graphite)]">
        แต่มีอะไรให้กดเล่นอยู่นะ
      </p>

      <NotFoundPlayground />

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-4 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-ink)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
        >
          กลับหน้าแรก
          <ArrowRightIcon className="ds-icon ds-icon-sm" />
        </Link>
        <Link
          href="/search"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] px-4 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-bronze-dark)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-paper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
        >
          <SearchIcon className="ds-icon ds-icon-sm" />
          ค้นหาแทน
        </Link>
      </div>
    </main>
  );
}

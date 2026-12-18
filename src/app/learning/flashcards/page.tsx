import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { FlashcardsStudio } from "@/components/learning/flashcards-studio";

export const metadata: Metadata = {
  title: "แฟลชการ์ดทบทวน (Spaced Repetition) | ARCHRON",
  description: "ทบทวนความรู้และคำศัพท์สำคัญด้วยระบบ Retrieval Practice และ Spaced Repetition",
};

export default function FlashcardsPage() {
  return (
    <main className="tpl-content py-10 space-y-6">
      <Breadcrumb
        items={[
          { label: "หน้าแรก", href: "/" },
          { label: "การเรียนรู้", href: "/learning" },
          { label: "แฟลชการ์ดทบทวน" },
        ]}
      />
      <header>
        <p className="text-[length:var(--type-caption)] font-medium uppercase tracking-[0.2em] text-[color:var(--color-bronze-dark)]">
          Retrieval Practice & Spaced Repetition
        </p>
        <h1 className="mt-2 font-serif text-[length:var(--type-h1)] font-semibold text-[color:var(--color-ink)]">
          แฟลชการ์ดทบทวนความรู้
        </h1>
        <p className="mt-2 text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]">
          ข้อมูลการ์ดและประวัติการทบทวนจะถูกบันทึกไว้บนอุปกรณ์ของคุณโดยอัตโนมัติ
        </p>
      </header>
      <FlashcardsStudio />
    </main>
  );
}

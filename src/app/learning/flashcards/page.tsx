import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { FlashcardsStudio } from "@/components/learning/flashcards-studio";

export const metadata: Metadata = {
  title: "แฟลชการ์ดทบทวน (Spaced Repetition) — ARCHRON",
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
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
          Retrieval Practice & Spaced Repetition
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-text-heading">
          แฟลชการ์ดทบทวนความรู้
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          ข้อมูลการ์ดและประวัติการทบทวนจะถูกบันทึกไว้ใน IndexedDB ของเบราว์เซอร์นี้โดยไม่ต้องล็อกอิน
        </p>
      </header>
      <FlashcardsStudio />
    </main>
  );
}

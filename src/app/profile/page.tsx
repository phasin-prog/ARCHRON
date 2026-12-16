import type { Metadata } from "next";
import { SealProfileSection } from "@/components/seals/seal-profile-section";

export const metadata: Metadata = {
  title: "โปรไฟล์ — ARCHRON",
  description: "โปรไฟล์ผู้อ่านและตราประทับวิชาการ (Academic Seals) ของ ARCHRON",
};

export const dynamic = "force-dynamic";

// PRD §14 User Profile — หน้าโปรไฟล์ผู้ใช้ + Academic Seals
// (ข้อมูลตราที่ยังไม่มี DB backing แสดงตามสถานะปัจจุบันของระบบ ไม่แต่งตัวเลข)
export default function ProfilePage() {
  return (
    <main className="tpl-content pb-24">
      <header className="mt-12 max-w-[var(--container-article-header)]">
        <p className="ds-num text-[length:var(--type-caption)] font-medium tracking-[0.08em] text-[color:var(--color-bronze-dark)] uppercase">
          Profile
        </p>
        <h1 className="ds-balance mt-3 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
          โปรไฟล์ของฉัน
        </h1>
        <p className="mt-4 max-w-[var(--container-longform)] font-serif text-[length:var(--type-body-lg)] leading-ds-body-lg text-[color:var(--color-graphite)]">
          ติดตามตราประทับวิชาการจากการอ่านและการเรียนรู้ในคลังความรู้
        </p>
      </header>

      <SealProfileSection />
    </main>
  );
}

import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { SovereignVault } from "@/components/vault/sovereign-vault";

export const metadata: Metadata = {
  title: "ตู้นิรภัยความรู้ (Vault) — ARCHRON",
  description:
    "จัดการโปรไฟล์อิสระ บุ๊กมาร์ก บันทึกส่วนตัว ตราเกียรติยศทางวิชาการ และสำรองไฟล์เข้ารหัส .archron-vault ในเครื่องของคุณเอง",
};

export default function VaultPage() {
  return (
    <main className="mx-auto max-w-[var(--container-main)] px-5 py-10 sm:px-8 lg:px-12">
      <Breadcrumb items={[{ label: "หน้าแรก", href: "/" }, { label: "ตู้นิรภัยส่วนตัว" }]} />
      <header className="mt-4 mb-8 border-b border-[var(--color-line)] pb-6">
        <p className="ds-num text-[length:var(--type-caption)] font-medium uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
          Sovereign Local Vault · IndexedDB + AES-256-GCM
        </p>
        <h1 className="mt-2 text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
          ตู้นิรภัยความรู้ส่วนตัว
        </h1>
        <p className="mt-2 max-w-2xl text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
          ศูนย์รวมความก้าวหน้าการเรียนรู้ บันทึก และตราวิชาการที่ทำงานในเครื่องของคุณ 100%
          ไม่ต้องพึ่งบัญชี Cloud หรือเซิร์ฟเวอร์ภายนอก
        </p>
      </header>

      <SovereignVault />
    </main>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "เกี่ยวกับ ARCHRON (About) — School of Human Inquiry",
  description: "จุดยืน พันธกิจ แหล่งอ้างอิง นโยบายความเป็นส่วนตัว และบริการของ ARCHRON",
};

const ABOUT_LINKS = [
  {
    title: "ปฏิญญา (Manifesto)",
    href: "/manifesto",
    desc: "จุดยืน ปรัชญา และหลักการแยกข้อเท็จจริงออกจากการตีความ",
  },
  {
    title: "แหล่งอ้างอิงภายใน (Sources)",
    href: "/sources",
    desc: "บรรณานุกรมและเอกสารต้นทางที่ใช้ในการเรียบเรียงองค์ความรู้",
  },
  {
    title: "ทรัพยากรภายนอก (External Links)",
    href: "/external-links",
    desc: "คลังงานวิจัย ฐานข้อมูลวิชาการ และแหล่งค้นคว้าภายนอก",
  },
  {
    title: "Jungian Type Analysis (Guide)",
    href: "/guide",
    desc: "บริการอ่านแนวโน้มโครงสร้าง Ego ตามกรอบ Psychological Types ของ C. G. Jung",
  },
  {
    title: "คำถามที่พบบ่อย (FAQ)",
    href: "/faq",
    desc: "คำอธิบายการใช้งาน ระดับเนื้อหา และวิธีการอ้างอิง",
  },
  {
    title: "สนับสนุนโครงการ (Support)",
    href: "/support",
    desc: "ร่วมสนับสนุนการพัฒนาคลังความรู้ระยะยาว",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[var(--container-main)] px-5 py-10 space-y-10 sm:px-8 lg:px-12">
      <Breadcrumb items={[{ label: "หน้าแรก", href: "/" }, { label: "เกี่ยวกับ ARCHRON" }]} />

      <header className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6 sm:p-10">
        <p className="ds-num text-[12px] font-medium uppercase tracking-[0.06em] text-[var(--color-bronze-dark)]">
          School of Human Inquiry
        </p>
        <h1 className="mt-2 text-[32px] font-semibold tracking-[-0.025em] text-[var(--color-ink)] sm:text-[40px]">
          เกี่ยวกับ ARCHRON
        </h1>
        <p className="mt-3 font-serif text-[18px] italic text-[var(--color-bronze-dark)]">
          Nature gives us Being. Choice writes our Story.
        </p>
        <p className="mt-4 max-w-3xl font-serif text-[16px] leading-[1.8] text-[var(--color-graphite)]">
          ARCHRON คือห้องสมุดดิจิทัลและพื้นที่เรียนรู้เพื่อความเข้าใจมนุษย์
          ออกแบบมาเพื่อจัดระบบองค์ความรู้จากศาสตร์ต่าง ๆ ให้เข้าถึงได้ง่าย ตรวจสอบแหล่งที่มาได้
          และสนับสนุนการเรียนรู้ด้วยตนเองอย่างต่อเนื่อง
        </p>
      </header>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ABOUT_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6 transition-colors hover:border-[var(--color-bronze)]"
          >
            <div>
              <h2 className="font-serif text-[19px] font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-bronze-dark)]">
                {item.title}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-graphite)]">{item.desc}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-[var(--color-bronze-dark)]">
              เปิดดู <ArrowRightIcon className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </section>

      <section className="rounded-2xl border border-border bg-bg-card p-6 sm:p-8 space-y-3">
        <h2 className="font-heading text-xl font-semibold text-text-heading">
          ความเป็นส่วนตัวและการจัดเก็บข้อมูล (Privacy & Local Storage)
        </h2>
        <p className="text-sm leading-relaxed text-text-body">
          ในรุ่นปัจจุบัน (Static-first / No-API) ข้อมูลส่วนบุคคลของคุณ ได้แก่ บุ๊กมาร์ก บันทึกส่วนตัว
          แฟลชการ์ด ความก้าวหน้าบทเรียน และการตั้งค่าการอ่าน จะถูกเก็บไว้ในเบราว์เซอร์ของอุปกรณ์นี้เท่านั้น
          ไม่มีการส่งข้อมูลส่วนตัวเหล่านั้นไปยังเซิร์ฟเวอร์ภายนอก และคุณสามารถส่งออกหรือลบข้อมูลทั้งหมดได้ทุกเมื่อที่หน้า{" "}
          <Link href="/my-learning" className="text-accent underline">
            การเรียนของฉัน
          </Link>
          .
        </p>
      </section>
    </main>
  );
}

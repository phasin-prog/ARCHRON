import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "เกี่ยวกับ ARCHRON (About) - School of Human Inquiry",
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
        <p className="ds-num text-[length:var(--type-caption)] font-medium uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
          School of Human Inquiry
        </p>
        <h1 className="mt-2 text-[length:var(--type-h1)] font-semibold tracking-[-0.025em] text-[color:var(--color-ink)] sm:text-[length:var(--type-h1)]">
          เกี่ยวกับ ARCHRON
        </h1>
        <p className="mt-3 font-serif text-[length:var(--type-body-lg)] italic text-[color:var(--color-bronze-dark)]">
          Nature gives us Being. Choice writes our Story.
        </p>
        <p className="mt-4 max-w-3xl font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-graphite)]">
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
              <h2 className="font-serif text-[length:var(--type-body-lg)] font-semibold text-[color:var(--color-ink)] group-hover:text-[color:var(--color-bronze-dark)]">
                {item.title}
              </h2>
              <p className="mt-2 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">{item.desc}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)]">
              เปิดดู <ArrowRightIcon className="ds-icon ds-icon-xs" />
            </span>
          </Link>
        ))}
      </section>

      <section className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6 sm:p-8 space-y-3">
        <h2 className="font-serif text-[length:var(--type-h4)] font-semibold text-[color:var(--color-ink)]">
          ความเป็นส่วนตัวและการจัดเก็บข้อมูล (Privacy & Local Storage)
        </h2>
        <p className="text-[length:var(--type-body-sm)] leading-ds-body text-[color:var(--color-ink)]">
          ในรุ่นปัจจุบัน (Static-first / No-API) ข้อมูลส่วนบุคคลของคุณ ได้แก่ บุ๊กมาร์ก บันทึกส่วนตัว
          แฟลชการ์ด ความก้าวหน้าบทเรียน และการตั้งค่าการอ่าน จะถูกเก็บไว้ในเบราว์เซอร์ของอุปกรณ์นี้เท่านั้น
          ไม่มีการส่งข้อมูลส่วนตัวเหล่านั้นไปยังเซิร์ฟเวอร์ภายนอก และคุณสามารถส่งออกหรือลบข้อมูลทั้งหมดได้ทุกเมื่อที่หน้า{" "}
          <Link href="/my-learning" className="text-[color:var(--color-bronze-dark)] underline">
            การเรียนของฉัน
          </Link>
          .
        </p>
      </section>
    </main>
  );
}

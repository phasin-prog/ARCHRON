"use client";

import { useState } from "react";
import { haptic } from "@/lib/mobile/feedback";

// Perspective Lens Switcher (Vol.07 §1.3 Second-Order Cybernetics)
// เหตุการณ์เดียวกัน อ่านผ่าน 4 เลนส์ — สังเกตว่าผู้สังเกตพกกรอบคิดติดตัวเสมอ

interface Lens {
  id: string;
  label: string;
  accent: string;
  headline: string;
  body: string;
}

const LENSES: readonly Lens[] = [
  {
    id: "jungian",
    label: "Jung (Shadow/Projection)",
    accent: "oklch(0.505 0.056 79)",
    headline: "เงาที่ไม่ยอมรับ ถูกโยนออกไปใส่คนอื่น",
    body: "ความเงียบตอนโกรธอาจไม่ใช่ความสงบ — มันคือส่วนของเงาที่อัตตาปฏิเสธ การไม่พูดเลยทำให้อีกฝ่ายต้องเดา และความเดานั้นเต็มไปด้วยการฉายภาพของทั้งสองฝ่าย งานของเราคือเห็นเงาตัวเองก่อนตัดสินว่าใครผิด",
  },
  {
    id: "naranjo",
    label: "Naranjo (Passion/Fixation)",
    accent: "oklch(0.505 0.090 35)",
    headline: "ความเงียบคือกลยุทธ์ของ Passion ตัวหนึ่ง",
    body: "ในกรอบ Enneagram ของ Naranjo ความเงียบอาจเป็นการถอนตัว (withdrawal) เพื่อลงโทษหรือควบคุมสถานการณ์ — พฤติกรรมเดียวกัน อ่านได้สามแบบ: กลัวถูกทิ้งจึงเงียบ, ถูกกดดันจึงระเบิดเป็นเงียบ, หรือใช้ความเงียบเป็นอำนาจ สังเกตฟังก์ชัน ไม่ใช่แค่รูป",
  },
  {
    id: "neuroscience",
    label: "Neuroscience (Autonomic/Vagal)",
    accent: "oklch(0.520 0.060 190)",
    headline: "ร่างกายตัดสินใจเสี่ยงการพูดก่อนคำพูดจะเกิด",
    body: "เมื่อระบบประสาทอัตโนมัติเข้าสู่โหมดป้องกัน (sympathetic สูง / dorsal vagal ต่ำ) เสียงจะแห้ง การหายใจตื้น และสมองลดทรัพยากรให้ ‘ตอบโต้ทางวาจา’ — อาการเงียบจึงอาจเป็นสรีรวิทยา ไม่ใช่เจตนา การหายใจยาวและน้ำเสียงนุ่มช่วยเปลี่ยนโทนระบบประสาทก่อนบทสนทนา",
  },
  {
    id: "buddhism",
    label: "Buddhism (โทสะ/อุปาทาน)",
    accent: "oklch(0.540 0.070 85)",
    headline: "โทสะเกิดเมื่อความยึดมั่นถูกกระทบ",
    body: "ในกรอบไตรลักษณ์ ความโกรธไม่ได้เกิดจากคำพูดอีกฝ่ายตรง ๆ แต่จากอุปาทาน — ความยึดว่า ‘ตัวฉัน/ภาพลักษณ์ของฉัน’ ถูกกระทบ การเห็นว่าความรู้สึกนี้เกิด-ดับตามเหตุปัจจัย ช่วยถอนความยึดออกจากตัวตนได้เร็วกว่าการเอาชนะด้วยเหตุผล",
  },
];

export function PerspectiveLens() {
  const [active, setActive] = useState<Lens>(LENSES[0]);

  return (
    <section aria-label="แว่นสลับเลนส์ข้ามศาสตร์" className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
      <h3 className="text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
        แว่นสลับเลนส์ <span className="text-[length:var(--type-micro)] font-normal text-[color:var(--color-stone)]">(Perspective Lens)</span>
      </h3>
      <p className="mt-1 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
        เหตุการณ์เดียวกัน: “คนเงียบเวลาโกรธ” — กดสลับเลนส์แล้วดูว่าคำอธิบายและจุดโฟกัสเปลี่ยนไปแค่ไหน
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label="เลือกเลนส์มุมมอง">
        {LENSES.map((lens) => {
          const selected = lens.id === active.id;
          return (
            <button
              key={lens.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                haptic(8);
                setActive(lens);
              }}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3 text-[length:var(--type-caption)] font-medium transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)] ${
                selected
                  ? "border-[var(--color-bronze)] bg-[var(--color-paper)] text-[color:var(--color-ink)]"
                  : "border-[var(--color-line)] text-[color:var(--color-graphite)] hover:border-[var(--color-bronze)]"
              }`}
            >
              <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: lens.accent }} />
              {lens.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-live="polite"
        className="mt-4 border-s-2 ps-4"
        style={{ borderColor: active.accent }}
      >
        <h4 className="font-serif text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
          {active.headline}
        </h4>
        <p className="mt-2 font-serif text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-graphite)]">
          {active.body}
        </p>
      </div>
      <p className="mt-3 text-[length:var(--type-micro)] leading-ds-caption text-[color:var(--color-stone)]">
        ไม่มีเลนส์ไหนเป็น ‘ความจริงเดียว’ — การรู้ว่าตัวเองกำลังมองผ่านเลนส์ใดคือก้าวแรกของ Second-Order Cybernetics
      </p>
    </section>
  );
}

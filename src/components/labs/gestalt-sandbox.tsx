"use client";

import { useState } from "react";

// Gestalt & Albers Sandbox (Vol.04 Lab 2) — ลากปรับแล้วเห็นการรับรู้เปลี่ยนตรงหน้า
// ก. Albers: สี่เหลี่ยมเท่ากัน (#808080) บนพื้นต่างความเข้ม ดูเหมือนคนละสี
// ข. Proximity vs Similarity: จุดแถวเดียว ปรับระยะห่าง กับสลับสีแบบแผน

const ALBERS_BGS = [
  { id: "charcoal", label: "พื้นถ่าน", value: "#2b2b2b" },
  { id: "mid", label: "พื้นกลาง", value: "#9a958c" },
  { id: "cream", label: "พื้นครีม", value: "#f1e8d7" },
] as const;

export function GestaltSandbox() {
  const [albersBg, setAlbersBg] = useState<(typeof ALBERS_BGS)[number]["id"]>("charcoal");
  const [gap, setGap] = useState(10);
  const [colored, setColored] = useState(false);
  const activeBg = ALBERS_BGS.find((b) => b.id === albersBg) ?? ALBERS_BGS[0];

  return (
    <section aria-label="กระดานทดลองการรับรู้ Gestalt และสี" className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
      <h3 className="text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
        กระดานดัดการรับรู้ <span className="text-[length:var(--type-micro)] font-normal text-[color:var(--color-stone)]">(Gestalt &amp; Albers Sandbox)</span>
      </h3>

      {/* Albers interaction of color */}
      <h4 className="mt-5 text-[length:var(--type-body-sm)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
        สีเทาก้อนเดียวกัน คนละหน้าตา
      </h4>
      <div className="mt-3 flex items-stretch gap-3" aria-hidden="true">
        <div
          className="flex h-28 flex-1 items-center justify-center rounded-[var(--radius-md)] transition-colors duration-[var(--duration-normal)]"
          style={{ backgroundColor: activeBg.value }}
        >
          <span className="block h-12 w-12 bg-[#808080]" />
        </div>
        <div className="flex h-28 flex-1 items-center justify-center rounded-[var(--radius-md)] bg-[#e8e2d4]">
          <span className="block h-12 w-12 bg-[#808080]" />
        </div>
      </div>
      <p className="mt-2 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
        สี่เหลี่ยมสีเทา <span className="ds-num">#808080</span> ทั้งสองก้อนคือสีเดียวกันเป๊ะ — สมองตัดสินจากพื้นรอบข้าง ไม่ใช่ค่าสีจริง
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="เลือกสีพื้นทดลอง">
        {ALBERS_BGS.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setAlbersBg(b.id)}
            aria-pressed={albersBg === b.id}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] border px-3 text-[length:var(--type-caption)] font-medium transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)] ${
              albersBg === b.id
                ? "border-[var(--color-bronze)] bg-[var(--color-paper)] text-[color:var(--color-ink)]"
                : "border-[var(--color-line)] text-[color:var(--color-graphite)] hover:border-[var(--color-bronze)]"
            }`}
          >
            <span aria-hidden="true" className="inline-block h-4 w-4 rounded-full border border-[var(--color-line)]" style={{ backgroundColor: b.value }} />
            {b.label}
          </button>
        ))}
      </div>

      {/* Proximity vs Similarity */}
      <h4 className="mt-7 text-[length:var(--type-body-sm)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
        จุดแถวเดียวกัน กลุ่มเปลี่ยนตามระยะและสี
      </h4>
      <div className="mt-3 flex justify-center overflow-hidden rounded-[var(--radius-md)] border border-dashed border-[var(--color-line)] bg-[var(--color-paper)] px-3 py-6">
        <div
          className="flex flex-wrap justify-center transition-[gap] duration-[var(--duration-normal)] ease-[var(--ease-standard)]"
          style={{ gap }}
          aria-hidden="true"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className="block h-4 w-4 rounded-full transition-colors duration-[var(--duration-normal)]"
              style={{
                backgroundColor: colored && i % 2 === 0 ? "var(--color-bronze)" : "var(--color-ink)",
              }}
            />
          ))}
        </div>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="prox-gap" className="flex items-baseline justify-between text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
            <span>ระยะห่างระหว่างจุด (Proximity)</span>
            <span className="ds-num font-semibold text-[color:var(--color-bronze-dark)]">{gap}px</span>
          </label>
          <input
            id="prox-gap"
            type="range"
            min={2}
            max={36}
            step={2}
            value={gap}
            onChange={(e) => setGap(Number(e.target.value))}
            className="mt-2 w-full accent-[#76613F]"
            aria-label="ระยะห่างระหว่างจุด"
          />
        </div>
        <div className="flex items-end gap-2">
          <button
            type="button"
            onClick={() => setColored((v) => !v)}
            aria-pressed={colored}
            className="inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] border border-[var(--color-line)] px-3 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
          >
            {colored ? "กลับเป็นสีเดียวล้วน" : "สลับสีครึ่งหนึ่ง (Similarity ชนะไหม?)"}
          </button>
        </div>
      </div>
      <p className="mt-3 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
        {colored
          ? "พอสลับสี สมองเริ่มจับคู่สีเดียวกันข้ามระยะ — Similarity แข่งชนะ Proximity ในบางช่วง ลองเลื่อนระยะกลับดูว่ากลุ่มเปลี่ยนตอนไหน"
          : "ระยะใกล้กัน จุดถูกจับเป็นกลุ่มเดียวกันทันที แม้ไม่มีเส้นล้อมกรอบเลยสักเส้น"}
      </p>
    </section>
  );
}

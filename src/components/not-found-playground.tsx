"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { haptic } from "@/lib/mobile/feedback";

// สนามเล่น Gestalt สำหรับหน้า 404 - "หน้านี้ไม่มีอะไร แต่มีอะไรให้กดเล่นอยู่นะ"
// 3 มินิเกมสัมผัสหลัก Gestalt: Similarity (หาตัวแปลก) · Figure-Ground (สลับภาพ/พื้น)
// · Continuity (จุดไล่ตามเมาส์) + ปุ่ม Proximity (รวม/แยกกลุ่ม) - ทุกอย่างเป็นปุ่มจริง
// เข้าถึงด้วยคีย์บอร์ดได้, reduced-motion เคารพผ่าน globals guard

type Shape = "circle" | "square" | "diamond";

const SHAPES: Shape[] = ["circle", "square", "diamond"];

function ShapeGlyph({ shape, filled }: { shape: Shape; filled: boolean }) {
  const cls = filled ? "bg-[var(--color-ink)]" : "border-2 border-[var(--color-ink)] bg-transparent";
  if (shape === "square") return <span aria-hidden="true" className={`block h-5 w-5 rounded-[var(--radius-md)] ${cls}`} />;
  if (shape === "diamond") return <span aria-hidden="true" className={`block h-5 w-5 rotate-45 rounded-[var(--radius-md)] ${cls}`} />;
  return <span aria-hidden="true" className={`block h-5 w-5 rounded-full ${cls}`} />;
}

export function NotFoundPlayground() {
  // --- Game 1: Similarity - หาตัวแปลก ---
  // ค่าเริ่มต้นคงที่ให้ตรง SSR แล้วสุ่มหลัง mount (เลี่ยง hydration mismatch)
  const [odd, setOdd] = useState(8);
  const [baseShape, setBaseShape] = useState<Shape>("circle");
  useEffect(() => {
    setOdd(Math.floor(Math.random() * 9));
    setBaseShape(SHAPES[Math.floor(Math.random() * SHAPES.length)]);
  }, []);
  const [found, setFound] = useState(0);
  const [message, setMessage] = useState("ลองหาตัวที่ไม่เหมือนใครในกลุ่มให้เจอ");

  const nextRound = useCallback((prevFound: number) => {
    const pool = SHAPES.filter((s) => s !== baseShape);
    setBaseShape(pool[Math.floor(Math.random() * pool.length)]);
    setOdd(Math.floor(Math.random() * 9));
    setFound(prevFound + 1);
    setMessage("เจอแล้ว! เปลี่ยนกลุ่มให้ใหม่ ลองอีก");
  }, [baseShape]);

  const handlePick = (i: number) => {
    haptic(10);
    if (i === odd) {
      nextRound(found);
    } else {
      setMessage("ยังไม่ใช่ตัวนั้น - ตัวแปลกมีแค่ตัวเดียวในกลุ่ม");
    }
  };

  // --- Game 2: Figure-Ground inversion ---
  const [inverted, setInverted] = useState(false);

  // --- Game 3: Continuity trail ---
  const [trail, setTrail] = useState<Array<{ x: number; y: number }>>([]);
  const trailBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = trailBoxRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const pt = { x: e.clientX - r.left, y: e.clientY - r.top };
      setTrail((prev) => [pt, ...prev].slice(0, 14));
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  // --- Proximity toggle ---
  const [grouped, setGrouped] = useState(true);

  return (
    <div className="mx-auto mt-10 grid w-full max-w-3xl gap-8 text-left sm:grid-cols-2">
      <section
        aria-label="เกมหาตัวแปลก"
        className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5"
      >
        <h2 className="text-[length:var(--type-body-sm)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
          หาตัวแปลก <span className="font-normal text-[color:var(--color-stone)]">(Similarity)</span>
        </h2>
        <div className="mt-4 grid grid-cols-3 gap-2" role="group" aria-label="กลุ่มรูปทรง จงหาตัวที่ไม่เหมือนใคร">
          {Array.from({ length: 9 }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handlePick(i)}
              aria-label={i === odd ? "รูปทรงที่แตกต่าง" : "รูปทรง"}
              className="flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-paper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
            >
              <ShapeGlyph shape={i === odd ? SHAPES[(SHAPES.indexOf(baseShape) + 1) % 3] : baseShape} filled={i !== odd} />
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
          {message} · เจอไปแล้ว {found} ตัว
        </p>
      </section>

      <section
        aria-label="เกมสลับภาพกับพื้น"
        className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5"
      >
        <h2 className="text-[length:var(--type-body-sm)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
          ภาพกับพื้น <span className="font-normal text-[color:var(--color-stone)]">(Figure-Ground)</span>
        </h2>
        <button
          type="button"
          onClick={() => {
            haptic(10);
            setInverted((v) => !v);
          }}
          aria-pressed={inverted}
          aria-label="สลับภาพกับพื้น"
          className="mt-4 block w-full overflow-hidden rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
        >
          <span className="flex h-24 w-full overflow-hidden rounded-full border border-[var(--color-line)]">
            <span
              className={`flex-1 transition-colors duration-[var(--duration-normal)] ${inverted ? "bg-[var(--color-white)]" : "bg-[var(--color-ink)]"}`}
            />
            <span
              className={`flex-1 transition-colors duration-[var(--duration-normal)] ${inverted ? "bg-[var(--color-ink)]" : "bg-[var(--color-white)]"}`}
            />
          </span>
        </button>
        <p className="mt-3 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
          {inverted ? "ตอนนี้พื้นสีดำเด่นกว่า - สลับกลับได้อีก" : "ครึ่งดำคือภาพ เดี๋ยวสลับให้ดูว่าใครคือพื้น"}
        </p>
      </section>

      <section
        aria-label="เส้นต่อเนื่องตามเมาส์"
        className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5"
      >
        <h2 className="text-[length:var(--type-body-sm)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
          เส้นต่อเนื่อง <span className="font-normal text-[color:var(--color-stone)]">(Continuity)</span>
        </h2>
        <div
          ref={trailBoxRef}
          className="relative mt-4 h-28 touch-none overflow-hidden rounded-[var(--radius-md)] border border-dashed border-[var(--color-line)] bg-[var(--color-paper)]"
        >
          {trail.map((pt, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="absolute rounded-full bg-[var(--color-bronze)]"
              style={{
                left: pt.x - 4,
                top: pt.y - 4,
                width: 8,
                height: 8,
                opacity: 1 - i / 16,
              }}
            />
          ))}
          {trail.length === 0 ? (
            <span className="absolute inset-0 flex items-center justify-center px-4 text-center text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-stone)]">
              ขยับเมาส์หรือนิ้วในกล่องนี้ จุดจะไล่ตามเป็นเส้นให้เอง
            </span>
          ) : null}
        </div>
        <p className="mt-3 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
          สมองมองเห็นความต่อเนื่องเป็นเส้นเดียวกัน แม้เป็นแค่จุดแยก ๆ
        </p>
      </section>

      <section
        aria-label="เกมรวมกลุ่มและแยกกลุ่ม"
        className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5"
      >
        <h2 className="text-[length:var(--type-body-sm)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
          ใกล้กันคือพวกเดียวกัน <span className="font-normal text-[color:var(--color-stone)]">(Proximity)</span>
        </h2>
        <div
          className={`mt-4 flex ${grouped ? "gap-2" : "gap-8"} transition-[gap] duration-[var(--duration-normal)] ease-[var(--ease-standard)]`}
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-6 w-6 rounded-full bg-[var(--color-bronze)]" />
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            haptic(10);
            setGrouped((v) => !v);
          }}
          aria-pressed={grouped}
          className="mt-4 inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] border border-[var(--color-line)] px-3 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
        >
          {grouped ? "แยกกลุ่มออกห่าง ๆ" : "รวมกลุ่มให้ใกล้กัน"}
        </button>
        <p className="mt-3 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
          {grouped ? "ใกล้กันแบบนี้ สมองจับเป็นกลุ่มเดียวกันทันที" : "ห่างออกแล้ว ยังเห็นเป็นพวกเดียวกันอยู่ไหม?"}
        </p>
      </section>
    </div>
  );
}

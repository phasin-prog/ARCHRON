import type { Metadata } from "next";
import { PredictionLock } from "@/components/labs/prediction-lock";
import { CalibrationMirror } from "@/components/labs/calibration-mirror";
import { BiasTrap } from "@/components/labs/bias-trap";
import { GestaltSandbox } from "@/components/labs/gestalt-sandbox";
import { PerspectiveLens } from "@/components/labs/perspective-lens";
import { FogOfMemory } from "@/components/labs/fog-of-memory";
import { FallacyXray } from "@/components/labs/fallacy-xray";
import { ParadigmCollision } from "@/components/labs/paradigm-collision";
import { ForcedChoiceCompass } from "@/components/labs/forced-choice-compass";

export const metadata: Metadata = {
  title: "ห้องทดลองจิตใจ — ARCHRON Labs",
  description:
    "เล่นเพื่อเห็นกลไกของจิตใจตัวเอง: ล็อกคำทาย อคติ การรับรู้ภาพและสี ตรรกะวิบัติ คำพ้องข้ามศาสตร์ และการสำรวจแรงขับแบบไม่วินิจฉัย — ทำงานในเครื่องล้วน ๆ",
};

// Vol.04 Interactive Micro-Labs — "ไม่ใช่จอทดสอบ แต่เป็นการเรียนรู้แบบของเล่นที่มีหลักการ"
export default function LabsPage() {
  return (
    <main className="tpl-reference pb-24 pt-14">
      <header className="max-w-[var(--container-article-header)]">
        <p className="ds-num text-[length:var(--type-micro)] font-medium tracking-[0.08em] text-[color:var(--color-bronze-dark)] uppercase">
          Micro-Labs · Zero-API
        </p>
        <h1 className="ds-balance mt-3 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
          ห้องทดลองจิตใจ
        </h1>
        <p className="mt-4 max-w-[var(--container-longform)] font-serif text-[length:var(--type-body-lg)] leading-ds-body-lg text-[color:var(--color-graphite)]">
          แทนที่จะอ่านนิยามเฉย ๆ ลองเล่นให้เห็นอคติและการรับรู้ของตัวเองทำงานสด ๆ —
          ทุกอย่างคำนวณในเครื่องของคุณ ไม่ส่งข้อมูลออกไปไหน และไม่ใช่เครื่องมือวินิจฉัยใด ๆ
        </p>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <PredictionLock />
          <BiasTrap />
          <FogOfMemory />
          <ParadigmCollision />
        </div>
        <div className="space-y-6">
          <CalibrationMirror />
          <GestaltSandbox />
          <PerspectiveLens />
          <FallacyXray />
          <ForcedChoiceCompass />
        </div>
      </div>
    </main>
  );
}

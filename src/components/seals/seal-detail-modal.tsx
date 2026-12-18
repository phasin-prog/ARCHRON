"use client";

import type { AcademicSeal } from "@/lib/content/community/seals";
import { SealIcon } from "./seal-icon";
import { Modal } from "@/components/modal";
import { colors } from "@/lib/content/utils/colors";

interface SealDetailModalProps {
  seal: AcademicSeal | null;
  earnedAt?: Date;
  onClose: () => void;
}


const LEVEL_LABELS: Record<number, string> = {
  1: "Seeker",
  2: "Apprentice",
  3: "Scholar",
  4: "Sage",
  5: "Luminary",
  6: "Guardian",
  7: "Architect",
};

function getLevelColorName(color: string): string {
  if (color === colors.slateDark) return "Slate";
  if (color === colors.cardinalAcademic) return "Cardinal";
  if (color === colors.silverLight) return "Silver";
  if (color === colors.premium) return "Gold";
  return "";
}

export function SealDetailModal({ seal, earnedAt, onClose }: SealDetailModalProps) {
  if (!seal) return null;

  const colorName = getLevelColorName(seal.color);
  const levelLabel = seal.level ? LEVEL_LABELS[seal.level] : "";

  return (
    <Modal open={!!seal} onClose={onClose} title={seal.nameThai}>
      <div className="flex flex-col items-center text-center">
        <SealIcon seal={seal} size={120} />
        <p className="mt-2 text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]">{seal.name}</p>
        <div className="mt-4 w-full border-t border-[var(--color-line)]" />
        <p className="mt-4 text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]">
          {colorName} · Level {seal.level} {levelLabel && `· ${levelLabel}`}
        </p>
        <p className="mt-4 font-serif text-[length:var(--type-body-sm)] leading-ds-body text-[color:var(--color-ink)]">
          {seal.description}
        </p>
        <p className="mt-2 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
          เงื่อนไข: {seal.requirement}
        </p>
        {earnedAt && (
          <p className="mt-4 text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
            ได้รับเมื่อ {earnedAt.toLocaleDateString("th-TH")}
          </p>
        )}
      </div>
      <div className="flex justify-center">
        <button
          type="button"
          onClick={onClose}
          className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-paper)] px-6 py-2.5 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] transition-colors hover:border-[var(--color-bronze-dark)] hover:text-[color:var(--color-bronze-dark)]"
        >
          ปิด
        </button>
      </div>
    </Modal>
  );
}

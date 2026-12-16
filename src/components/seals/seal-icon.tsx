import type React from "react";
import type { AcademicSeal } from "@/lib/content/community/seals";
import {
  AchievementBadgeIcon,
  BookIcon,
  CollectionIcon,
  ConceptIcon,
  DiscoverIcon,
  ExplorerIcon,
  InterpretationIcon,
  KnowledgeHubIcon,
  LanternIcon,
  LevelBadgeIcon,
  LibraryIcon,
  PathIcon,
  PersonIcon,
  ScholarIcon,
  SourceRefIcon,
  SynthesisIcon,
  type IconProps,
} from "@/components/icons";

interface SealIconProps {
  seal: AcademicSeal;
  size?: number;
  isLocked?: boolean;
  className?: string;
}

const SEAL_ICONS: Record<string, (props: IconProps) => React.ReactNode> = {
  "the-seeker": DiscoverIcon,
  "the-reader": BookIcon,
  "the-collector": CollectionIcon,
  "the-scholar": ScholarIcon,
  "the-analyst": InterpretationIcon,
  "the-explorer": ExplorerIcon,
  "the-archivist": LibraryIcon,
  "the-cartographer": KnowledgeHubIcon,
  "the-curator": SourceRefIcon,
  "the-sage": SynthesisIcon,
  "the-navigator": PathIcon,
  "the-luminary": LanternIcon,
  "the-architect": ConceptIcon,
  "the-companion": PersonIcon,
  "the-patron": AchievementBadgeIcon,
};

const SHAPE_STYLE: Record<AcademicSeal["shape"], React.CSSProperties> = {
  circle: { borderRadius: "9999px" },
  octagon: {
    borderRadius: "22%",
  },
  hexagon: {
    borderRadius: "16%",
  },
  diamond: {
    borderRadius: "14%",
    transform: "rotate(45deg)",
  },
  compass: {
    borderRadius: "9999px",
    borderStyle: "double",
    borderWidth: "3px",
  },
};

export function SealIcon({ seal, size = 64, isLocked = false, className = "" }: SealIconProps) {
  const Icon = SEAL_ICONS[seal.id] ?? LevelBadgeIcon;
  const isDiamond = seal.shape === "diamond";
  const glyphSize = Math.max(16, Math.round(size * 0.48));
  const frameStyle = SHAPE_STYLE[seal.shape];

  return (
    <span
      role="img"
      aria-label={`${seal.nameThai} — ${seal.description}`}
      className={`inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{
        width: size,
        height: size,
        color: seal.color,
        opacity: isLocked ? 0.3 : 1,
        filter: isLocked ? "grayscale(1)" : "none",
      }}
    >
      <span
        aria-hidden="true"
        className="inline-flex items-center justify-center border-2"
        style={{
          width: isDiamond ? Math.round(size * 0.72) : size,
          height: isDiamond ? Math.round(size * 0.72) : size,
          borderColor: seal.color,
          ...frameStyle,
        }}
      >
        <Icon
          className="ds-icon"
          style={{
            width: glyphSize,
            height: glyphSize,
            transform: isDiamond ? "rotate(-45deg)" : undefined,
          }}
        />
      </span>
    </span>
  );
}

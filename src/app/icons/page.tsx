import type { Metadata } from "next";
import * as IconSet from "@/components/icons";
import { IconBox } from "@/components/icon-box";

export const metadata: Metadata = {
  title: "ไอคอนทั้งหมด | ARCHRON",
  description: "ชุดไอคอน SVG ทั้งหมดของ ARCHRON",
};

type IconComponent = React.ComponentType<{ className?: string }>;

const ALL_ICONS: { name: string; component: IconComponent }[] = Object.entries(IconSet)
  .filter(([, value]) => typeof value === "function")
  .map(([name, component]) => ({ name, component: component as IconComponent }))
  .sort((a, b) => a.name.localeCompare(b.name));

const CATEGORIES: { label: string; names: string[] }[] = [
  {
    label: "Knowledge Objects",
    names: [
      "ConceptIcon", "PersonIcon", "BookIcon", "SchoolIcon", "SymbolIcon",
      "CollectionIcon", "PathIcon", "TermIcon", "SourceIcon", "SourceRefIcon",
      "PrimarySourceIcon", "SecondarySourceIcon", "InterpretationIcon", "SourcesIcon",
      "LibraryIcon", "ReadingSetIcon", "ReadingSetBadgeIcon", "KnowledgeHubIcon",
    ],
  },
  {
    label: "Domains",
    names: [
      "PsychologyIcon", "PhilosophyIcon", "AnthropologyIcon", "HistoryIcon",
      "LanguageIcon", "MythologyIcon", "ReligionIcon", "ScienceIcon",
      "SymbolismIcon", "ArtIcon", "AIFutureIcon", "CivilizationIcon", "NeuroscienceIcon",
    ],
  },
  {
    label: "Actions",
    names: [
      "SearchIcon", "MenuIcon", "CloseIcon", "SettingsIcon", "FilterIcon", "SortIcon",
      "ArrowRightIcon", "ArrowLeftIcon", "ArrowUpIcon", "ChevronDownIcon",
      "ChevronLeftIcon", "ChevronRightIcon", "ExternalLinkIcon", "LoginIcon", "LogoutIcon",
      "EditIcon", "CopyIcon", "ShareIcon", "PrinterIcon", "BookmarkIcon", "BookmarkActiveIcon",
      "HeartIcon", "HelpIcon", "NotificationIcon", "VolumeIcon", "ThemePaletteIcon",
      "CheckIcon", "WarningIcon", "ErrorIcon", "InfoIcon", "MoreIcon", "HomeIcon", "ProfileIcon",
    ],
  },
  {
    label: "Brand & Meta",
    names: [
      "ArchronMark", "ArchronLogomark", "ManifestoIcon", "QuoteIcon", "ScholarIcon",
      "RealExampleIcon", "RootIcon", "AuthorPenIcon", "VisualMeaningIcon", "EyeIcon",
      "CalendarIcon", "ClockIcon", "RewindIcon", "GridIcon", "CollectionIcon",
      "ExplorerIcon", "DiscoverIcon", "GlobeIcon", "TrendingUpIcon", "ShuffleIcon",
      "LinkIcon", "SynthesisIcon", "PreambleIcon", "WhyExistIcon", "WhatStudyIcon",
      "WhatBelieveIcon", "OurMethodIcon", "WhatRejectIcon", "WhatOfferIcon",
      "OurResponsibilityIcon", "OurLegacyIcon", "ClosingDeclIcon",
    ],
  },
  {
    label: "Vol.10 Academy, Psychometrics & Vault",
    names: [
      "PropositionOrbitIcon", "EtymologyRootIcon", "PolysemySplitIcon",
      "ParadigmCollisionIcon", "AvoidRenderingIcon", "DialecticalOppositeIcon",
      "SocraticGateIcon", "FsrsLoopIcon", "CalibrationCurveIcon", "MicroLabIcon",
      "UncertaintyBandIcon", "LocalVaultIcon", "OfflineReadyIcon", "ZeroApiShieldIcon",
      "LockIcon", "LevelBadgeIcon", "AchievementBadgeIcon", "SourceBadgeIcon",
      "LanternBadgeIcon", "LanternIcon",
    ],
  },
];

const CATEGORIZED = new Set(CATEGORIES.flatMap((c) => c.names));
const EXTRA_ICONS = ALL_ICONS.filter((icon) => !CATEGORIZED.has(icon.name));

function IconGrid({ icons }: { icons: { name: string; component: IconComponent }[] }) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {icons.map(({ name, component: Icon }) => (
        <div
          key={name}
          className="flex flex-col items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] p-4"
        >
          <IconBox icon={<Icon className="ds-icon ds-icon-lg" />} size="sm" />
          <span className="font-sans text-[length:var(--type-caption)] text-[color:var(--color-graphite)]">
            {name}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function IconsPage() {
  return (
    <main className="tpl-reference py-16">
      <h1 className="font-serif text-[length:var(--type-h1)] text-[color:var(--color-ink)]">ชุดไอคอน ARCHRON</h1>
      <p className="mt-2 text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]">
        ไอคอน SVG ทั้งหมด {ALL_ICONS.length} ตัว - Archival Engraving Stroke-First ตาม Volume 10: currentColor,
        stroke หลัก 1.5 (ชดเชยตามขนาดแสดงผล), 24×24 viewBox, keyline 20×20
      </p>

      {CATEGORIES.map((cat) => {
        const icons = cat.names
          .map((name) => ALL_ICONS.find((icon) => icon.name === name))
          .filter((icon): icon is { name: string; component: IconComponent } => Boolean(icon));
        if (icons.length === 0) return null;
        return (
          <section key={cat.label} className="mt-12">
            <h2 className="font-serif text-[length:var(--type-h4)] text-[color:var(--color-ink)]">{cat.label}</h2>
            <IconGrid icons={icons} />
          </section>
        );
      })}

      {EXTRA_ICONS.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-serif text-[length:var(--type-h4)] text-[color:var(--color-ink)]">เพิ่มเติม</h2>
          <IconGrid icons={EXTRA_ICONS} />
        </section>
      ) : null}
    </main>
  );
}

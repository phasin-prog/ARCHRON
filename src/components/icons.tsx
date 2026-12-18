import React from "react";
import Image from "next/image";

/* ============================================================================
   ARCHRON Icon Set v2 - Bible Volume 10 (Icon & Semiotic Bible)
   ----------------------------------------------------------------------------
   Archival Engraving Stroke-First: fill="none", stroke="currentColor",
   round cap/join, 24x24 canvas, live area 2..22 (keylines: circle Ø20,
   square 18, vertical rect 16x20, horizontal rect 20x16).
   Canonical stroke 1.5 (optical compensation per display size in icons.css).
   Zero polysemy drift: 1 glyph = 1 meaning across the whole system.
   ============================================================================ */

export type IconProps = { className?: string; style?: React.CSSProperties };

type IconFn = (props: IconProps) => React.ReactNode;

function define(children: React.ReactNode): IconFn {
  return function Icon({ className = "ds-icon ds-icon-md", style }: IconProps) {
    return (
      <svg
        className={className}
        style={style}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        {children}
      </svg>
    );
  };
}

const C = (cx: number, cy: number, r: number) => <circle cx={cx} cy={cy} r={r} />;
const DOT = (cx: number, cy: number, r = 1.25) => (
  <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />
);

// ── Tier 5 · Universal Controls ──
export const SearchIcon = define(<>{C(10.5, 10.5, 7)}{<path d="m16.2 16.2 4.8 4.8" />}</>);
export const EyeIcon = define(<>{<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />}{C(12, 12, 3)}</>);
export const ExplorerIcon = define(<>{C(12, 12, 9.5)}{<path d="m15.5 8.5-2 5-5 2 2-5z" />}{DOT(12, 12, 1.1)}</>);
export const DiscoverIcon = define(<>{C(12, 12, 9.5)}{<path d="M12 5.5 13.8 10.2 18.5 12l-4.7 1.8L12 18.5l-1.8-4.7L5.5 12l4.7-1.8Z" />}{DOT(12, 12, 1.1)}</>);
export const GlobeIcon = define(<>{C(12, 12, 9.5)}{<path d="M2.5 12h19M12 2.5c2.9 2.6 2.9 16.4 0 19M12 2.5c-2.9 2.6-2.9 16.4 0 19" />}</>);
export const TrendingUpIcon = define(<path d="M3.5 17.5 9 12l4 4 7.5-7.5M15 8.5h5.5V14" />);
export const ShuffleIcon = define(<path d="M3 7h3.5c1 0 1.9.4 2.6 1.1L15 16c.7.7 1.6 1.1 2.6 1.1H21M17.5 3.5 21 7l-3.5 3.5M3 17h3.5c1 0 1.9-.4 2.6-1.1l1.9-1.9M13.9 8.9 17.5 5.4H21M17.5 13.5 21 17l-3.5 3.5" />);
export const LinkIcon = define(<path d="M10.2 13.8a4.2 4.2 0 0 0 5.9.4l2.5-2.5a4.2 4.2 0 0 0-6-6L11 7.3M13.8 10.2a4.2 4.2 0 0 0-5.9-.4L5.4 12.3a4.2 4.2 0 0 0 6 6L13 16.7" />);
export const MenuIcon = define(<path d="M4 7h16M4 12h16M4 17h16" />);
export const CloseIcon = define(<path d="m6 6 12 12M18 6 6 18" />);
export const ArrowRightIcon = define(<path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />);
export const ArrowLeftIcon = define(<path d="M20 12H5M10.5 6.5 5 12l5.5 5.5" />);
export const ArrowUpIcon = define(<path d="M12 20V5M6.5 10.5 12 5l5.5 5.5" />);
export const ChevronDownIcon = define(<path d="m5.5 9.5 6.5 6.5 6.5-6.5" />);
export const ChevronLeftIcon = define(<path d="m14.5 5.5-6.5 6.5 6.5 6.5" />);
export const ChevronRightIcon = define(<path d="m9.5 5.5 6.5 6.5-6.5 6.5" />);
export const ExternalLinkIcon = define(<path d="M14 4h6v6M20 4 11 13M18.5 13.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7A1.5 1.5 0 0 1 5 5.5h5.5" />);
export const HelpIcon = define(<>{C(12, 12, 9.5)}{<path d="M9.4 9.3a2.7 2.7 0 1 1 3.9 2.3c-.9.3-1.3.9-1.3 1.9" />}{DOT(12, 16.8, 1.1)}</>);
export const HeartIcon = define(<path d="M12 20.4S3.6 15.4 3.6 9.7C3.6 6.9 5.7 5 8.2 5c1.6 0 3.1.9 3.8 2.2C12.7 5.9 14.2 5 15.8 5c2.5 0 4.6 1.9 4.6 4.7 0 5.7-8.4 10.7-8.4 10.7Z" />);
export const LoginIcon = define(<path d="M15 4h3.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H15M10.5 17.5 15 13l-4.5-4.5M15 13H3.5" />);
export const EditIcon = define(<path d="M4.5 19.5h4L19 9a2.6 2.6 0 0 0-3.7-3.7L4.8 15.8zM14.8 6.8l3.4 3.4" />);
export const LogoutIcon = define(<path d="M9 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H9M13.5 6.5 9 11l4.5 4.5M9 11h11.5" />);
export const CopyIcon = define(<>{<path d="M8.5 15.5h-4A1.5 1.5 0 0 1 3 14V5a1.5 1.5 0 0 1 1.5-1.5H14A1.5 1.5 0 0 1 15.5 5v3" />}{<path d="M9.5 9.5h10A1.5 1.5 0 0 1 21 11v8.5A1.5 1.5 0 0 1 19.5 21h-8.5A1.5 1.5 0 0 1 9.5 19.5z" />}</>);
export const ShareIcon = define(<>{DOT(6, 12, 2.4)}{DOT(17.5, 5.5, 2.4)}{DOT(17.5, 18.5, 2.4)}{<path d="m8.2 10.8 7-4M8.2 13.2l7 4" />}</>);
export const PrinterIcon = define(<path d="M6.5 9V3.5h11V9M6.5 18H4A1.5 1.5 0 0 1 2.5 16.5v-5A1.5 1.5 0 0 1 4 10h16a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 20 18h-2.5M6.5 14.5h11v6h-11z" />);
export const FilterIcon = define(<path d="M4 5h16l-6.3 7.2v5.6L10.3 19.5v-7.3z" />);
export const SettingsIcon = define(<>{<path d="M4 7h7M15 7h5M4 12h3M11 12h9M4 17h9M17 17h3" />}{C(13, 7, 2)}{C(9, 12, 2)}{C(15, 17, 2)}</>);
export const SortIcon = define(<path d="M4 6.5h9M4 12h6M4 17.5h3M17.5 4.5v14M14.5 15.5l3 3 3-3" />);
export const BookmarkIcon = define(<path d="M7 3.5h10V21l-5-3.6L7 21z" />);
export const BookmarkActiveIcon = define(<path d="M7 3.5h10V21l-5-3.6L7 21z" fill="currentColor" />);
export const VolumeIcon = define(<path d="M4 10v4h3.5L12 18.5v-13L7.5 10zM15.5 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10" />);
export const ThemePaletteIcon = define(<>{C(12, 12, 9)}{DOT(8.2, 9.2, 1.3)}{DOT(12.4, 6.8, 1.3)}{DOT(15.8, 9.6, 1.3)}{DOT(10.2, 15.5, 1.3)}</>);
export const NotificationIcon = define(<path d="M6 16.5v-5.2A6 6 0 0 1 18 11.3v5.2l1.8 2.5H4.2zM10 20a2.2 2.2 0 0 0 4 0" />);
export const CheckIcon = define(<path d="m4.5 12.5 5 5L19.5 7" />);
export const WarningIcon = define(<>{<path d="M12 3.5 21 19.5H3zM12 9.5v4.5" />}{DOT(12, 16.8, 1.1)}</>);
export const ErrorIcon = define(<>{C(12, 12, 9.5)}{<path d="m9 9 6 6M15 9l-6 6" />}</>);
export const InfoIcon = define(<>{C(12, 12, 9.5)}{<path d="M12 11.2v5.3" />}{DOT(12, 7.8, 1.1)}</>);
export const HomeIcon = define(<path d="M3.5 10.5 12 3l8.5 7.5M5.5 9v11h13V9M10 20v-5.5h4V20" />);
export const ClockIcon = define(<>{C(12, 12, 9.5)}{<path d="M12 7v5.2l3.4 2" />}</>);
export const RewindIcon = define(<path d="M4.5 5v4.5H9M5.6 9.6A8 8 0 1 1 4.8 13M12 8v4.2l2.8 1.8" />);
export const CalendarIcon = define(<>{<rect x="3.5" y="5" width="17" height="16" rx="2" />}{<path d="M8 3v4M16 3v4M3.5 10h17" />}</>);
export const MoreIcon = define(<>{DOT(5.5, 12, 1.4)}{DOT(12, 12, 1.4)}{DOT(18.5, 12, 1.4)}</>);
export const ProfileIcon = define(<>{C(12, 8, 3.8)}{<path d="M5 20.5a7.2 7.2 0 0 1 14 0" />}</>);
export const GridIcon = define(<><rect x="3" y="3" width="7.5" height="7.5" rx="1.5" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" /></>);
export const CollectionIcon = define(<path d="m12 3.5 8.5 4.5L12 12.5 3.5 8zM4.5 12.5 12 16.5l7.5-4M4.5 16.5 12 20.5l7.5-4" />);

// ── Tier 3 · Knowledge Objects ──
export const ConceptIcon = define(<>{<path d="m12 3 6.9 4v10L12 21l-6.9-4V7z" />}{<path d="M5.1 7 12 12l6.9-5M12 12v9" />}</>);
export const BookIcon = define(<path d="M3.5 6.8C6 5.4 9 5.4 12 7v12.6C9 18 6 18 3.5 19.4zM20.5 6.8C18 5.4 15 5.4 12 7v12.6c3-1.6 6-1.6 8.5-.2z" />);
export const ReadingSetIcon = define(<>{<path d="M5.5 3.5h13v17h-13z" />}{<path d="M8.5 3.5v17" />}{<path d="M13 3.5v6l1.75-1.3L16.5 9.5v-6" />}</>);
export const ReadingSetBadgeIcon = define(<path d="M5.5 3.5h13v17h-13zM8.5 8h7M8.5 11.5h5" />);
export const SynthesisIcon = define(<>{C(9.2, 12, 5.6)}{C(14.8, 12, 5.6)}{DOT(12, 12, 1.3)}</>);
export const PersonIcon = define(<>{C(12, 7.5, 3.3)}{<path d="M6.2 20.5v-2.1c0-2.9 2.6-4.9 5.8-4.9s5.8 2 5.8 4.9v2.1M4 20.5h16" />}</>);
export const SchoolIcon = define(<path d="M12 3.5 21 8.5H3zM5 11.5h14M6.5 11.5V18M10.4 11.5V18M13.6 11.5V18M17.5 11.5V18M3.5 20.5h17" />);
export const SymbolIcon = define(<>{<path d="m12 3 8.5 9L12 21l-8.5-9z" />}{C(12, 12, 2.6)}</>);
export const TermIcon = define(<>{<path d="M3.5 3.5H11l9.5 9.5-7.5 7.5L3.5 11z" />}{DOT(7.6, 7.6, 1.4)}</>);
export const SourceIcon = define(<>{<path d="M6 2.5h7.5L19 8v13H6z" />}{<path d="M13.5 2.5V8H19M9 12.5h6M9 16.5h4" />}</>);
export const SourceRefIcon = define(<>{<path d="M7 2.5h7.5L19 7v14.5H7zM14.5 2.5V7H19" />}{<path d="m16.8 21v-6l-1.7 1.4L13.4 15v6" />}</>);
export const PrimarySourceIcon = define(<>{C(12, 12, 8.5)}{DOT(12, 12, 2.2)}{<path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2" />}</>);
export const SecondarySourceIcon = define(<>{<path d="M8.5 3.5H18V18H8.5z" />}{<path d="M5.5 6.5v13A1 1 0 0 0 6.5 20.5H15M11 8h4.5M11 11.5h4.5" />}</>);
export const InterpretationIcon = define(<>{<path d="M5 3.5h9L19 8.5V16" />}{<path d="M8 8h4M8 11.5h4" />}{C(15.5, 15.5, 4.2)}{<path d="m18.6 18.6 2.6 2.6" />}</>);
export const SourcesIcon = define(<>{<path d="m13 3.5 6 6v11H8.5v-17z" />}{<path d="M13 3.5v6h6M5.5 6.5v13A1 1 0 0 0 6.5 20.5H16" />}</>);
export const PathIcon = define(<>{C(6, 18.5, 2.3)}{C(18, 5.5, 2.3)}{<path d="M6 16.2c0-3.8 2.8-5.2 6-5.2s6-1.4 6-5.5" />}</>);
export const RootIcon = define(<path d="M12 3v6M12 9c0 3.5-1.8 5.5-4.5 7M12 9c0 3.5 1.8 5.5 4.5 7M7.5 16v4M16.5 16v4M12 9v11" />);
export const LibraryIcon = define(<path d="M4 3h16v18H4zM4 8h16M9 8v13M12.5 8v13M16 8v13" />);
export const KnowledgeHubIcon = define(<>{C(12, 12, 2.4)}{C(12, 4.8, 1.7)}{C(12, 19.2, 1.7)}{C(4.8, 12, 1.7)}{C(19.2, 12, 1.7)}{<path d="M12 9.6V6.5M12 17.5v-3.1M9.6 12H6.5M17.5 12h-3.1" />}</>);

// ── Tier 3+ · 9 Disciplines (Vol.10-C) + extras ──
export const PsychologyIcon = define(<>{C(12, 12, 9.5)}{<path d="M12 2.5a9.5 9.5 0 0 1 0 19z" fill="currentColor" stroke="none" opacity="0.85" />}</>);
export const PhilosophyIcon = define(<path d="M12 4v12M5 7h14M5 7l-2.2 5h4.4zM19 7l-2.2 5h4.4zM12 16v4M8 20.5h8" />);
export const AnthropologyIcon = define(<>{DOT(6, 8, 1.7)}{DOT(12, 6.5, 1.7)}{DOT(18, 8, 1.7)}{<path d="M6 10.5v6M12 9v7.5M18 10.5v6M4.5 20.5h15M6 13l6-3.5L18 13" />}</>);
export const LanguageIcon = define(<>{<path d="M6.5 4v16M17.5 4v16M6.5 4h11v16h-11" />}{<path d="M9.8 9h4.4M9.8 12.5h4.4" />}</>);
export const MythologyIcon = define(<path d="M4 4h16v16H9v-7h7v3h-3" />);
export const ReligionIcon = define(<>{C(12, 12, 9.5)}{C(12, 12, 4.2)}{<path d="M12 2.5v19M2.5 12h19" opacity="0.55" />}</>);
export const ScienceIcon = define(<><ellipse cx="12" cy="12" rx="9.5" ry="3.8" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />{DOT(12, 12, 1.4)}</>);
export const NeuroscienceIcon = define(<>{C(12, 12, 3)}{DOT(5, 5.5, 1.7)}{DOT(19, 6.5, 1.7)}{DOT(9, 19.5, 1.7)}{<path d="m9.8 10-3.2-3M14.6 9.8l2.8-2M10.4 14.6 9.6 17" />}</>);
export const SymbolismIcon = define(<>{<path d="M12 3.5 20.5 20h-17z" />}{C(12, 14.5, 2.8)}</>);
export const ArtIcon = define(<>{<path d="M12 3.8a8 8 0 1 0 0 16.4c1.4 0 2.2-.7 2.2-1.8 0-.9-.7-1.4-.7-2.3 0-.8.7-1.4 1.6-1.4h1.9a5 5 0 0 0 5-5C22 6.4 17.5 3.8 12 3.8Z" />}{DOT(7.5, 9, 1.1)}{DOT(11, 7, 1.1)}{DOT(15.5, 8.5, 1.1)}</>);
export const AIFutureIcon = define(<>{<path d="M4 4h16v16H4zM4 12h16M12 4v16" />}{DOT(12, 12, 1.6)}{DOT(4, 4, 1.3)}{DOT(20, 4, 1.3)}{DOT(4, 20, 1.3)}{DOT(20, 20, 1.3)}</>);
export const CivilizationIcon = define(<>{C(12, 12, 9.5)}{<path d="M2.5 12h19M5 7h14M5 17h14" />}</>);
export const HistoryIcon = define(<>{<path d="M6.5 3h11M6.5 21h11M7.5 3v4.2L12 12.5l4.5-5.3V3M7.5 21v-4.2L12 11.5l4.5 5.3V21" />}{<path d="m9.8 17.8h4.4l-2.2-2.6z" fill="currentColor" stroke="none" />}</>);

// ── Manifesto section ──
export const ManifestoIcon = define(<>{<path d="M5 2.5h10.5L19.5 6v15.5H5z" />}{<path d="M8.5 8h6M8.5 11.5h6M8.5 15h3.5" />}</>);
export const QuoteIcon = define(<path d="M6.2 17.2c-1.8 0-3.2-1.4-3.2-3.1 0-2.7 1.9-5.1 4.6-5.8l.7 1.7c-1.4.6-2.3 1.8-2.4 3.1.2-.1.5-.1.8-.1 1.5 0 2.6 1.2 2.6 2.7s-1.3 2.5-3.1 2.5Zm9 0c-1.8 0-3.2-1.4-3.2-3.1 0-2.7 1.9-5.1 4.6-5.8l.7 1.7c-1.4.6-2.3 1.8-2.4 3.1.2-.1.5-.1.8-.1 1.5 0 2.6 1.2 2.6 2.7s-1.4 2.5-3.1 2.5Z" fill="currentColor" stroke="none" />);
export const PreambleIcon = define(<path d="M6 4.5h11v15H6zM9 8h5M9 11.5h5M9 15h3" />);
export const WhyExistIcon = define(<>{C(12, 12, 9.5)}{<path d="M9.6 9.2a2.6 2.6 0 1 1 3.7 2.2c-.8.3-1.3.9-1.3 1.8" />}{DOT(12, 16.6, 1.1)}</>);
export const WhatStudyIcon = define(<>{C(11, 11, 6.8)}{<path d="m15.8 15.8 5.2 5.2M11 8.2v5.6M8.2 11h5.6" />}</>);
export const WhatBelieveIcon = define(<>{<path d="M12 4l1.7 3.5L17.5 8l-2.8 2.7.7 3.8L12 12.7l-3.4 1.8.7-3.8L6.5 8l3.8-.5z" />}{<path d="M12 15v6M8 21h8" />}</>);
export const OurMethodIcon = define(<>{C(12, 5.5, 1.8)}{<path d="M11 7 6 20M13 7l5 13M8.6 13.5h6.8" />}</>);
export const WhatRejectIcon = define(<>{C(12, 12, 9)}{<path d="m5.6 5.6 12.8 12.8" />}</>);
export const WhatOfferIcon = define(<>{<path d="M4 10.5h16V21H4zM3 10.5V7h18v3.5M12 7v14M12 7S9 3.5 7.2 3.5 4.5 5 4.8 6.5 7 7 12 7ZM12 7s3-3.5 4.8-3.5S19.5 5 19.2 6.5 17 7 12 7Z" />}</>);
export const OurResponsibilityIcon = define(<>{<path d="M12 21.5S4 17.8 4 10.8V5.4L12 2.8l8 2.6v5.4c0 7-8 10.7-8 10.7Z" />}{<path d="m8.8 11.8 2.2 2.2 4.2-4.4" />}</>);
export const OurLegacyIcon = define(<path d="M12 21v-7.5M12 13.5C8.5 13.5 6 11 6 7.5c3 0 5 1.2 6 3 1-1.8 3-3 6-3 0 3.5-2.5 6-6 6ZM5 21h14" />);
export const ClosingDeclIcon = define(<>{C(12, 12, 9.5)}{<path d="m8.2 12.2 2.6 2.6 5-5.4" />}</>);

// ── Reading section ──
export const VisualMeaningIcon = define(<>{<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />}{C(12, 12, 3)}{<path d="M19 2.8v3M17.5 4.3h3" />}</>);
export const ScholarIcon = define(<path d="m12 4.5 9 4.5-9 4.5-9-4.5zM6 11.5V17c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5M21 9v5" />);
export const RealExampleIcon = define(<path d="M9.5 18h5M10.5 21h3M12 3a6 6 0 0 1 3.6 10.8c-.7.5-1 1-1 2.2H9.4c0-1.2-.3-1.7-1-2.2A6 6 0 0 1 12 3Z" />);
export const AuthorPenIcon = define(<path d="m14.5 4.5 5 5L8 21H3v-5zM13 6l5 5" />);

// ── Tier 2 · Epistemic status (Vol.10-A) ──
export const PropositionOrbitIcon = define(<>{<circle cx="12" cy="12" r="8.5" strokeDasharray="4.5 3.5" />}{DOT(12, 12, 1.8)}</>);

// ── Tier 4 · Academy, Lexicon, Labs & Vault (Vol.10-D) ──
export const EtymologyRootIcon = define(<path d="M12 21v-6M12 15c-2.5 0-4.5-1.8-5-4.5M12 15c2.5 0 4.5-1.8 5-4.5M12 15V8M7 7.5h3M14 5.5h3M11 10.5h2" />);
export const PolysemySplitIcon = define(<path d="M4 12h6M10 12l4-4.5M10 12l4 4.5M17.5 6.5 20 4M17.5 17.5 20 20" />);
export const ParadigmCollisionIcon = define(<>{C(9, 12, 5.5)}{C(15, 12, 5.5)}{<path d="M12 3.5v17" opacity="0.55" />}</>);
export const AvoidRenderingIcon = define(<>{<path d="M5 5h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />}{<path d="M5.5 18.5 18.5 5.5" opacity="0.55" />}</>);
export const DialecticalOppositeIcon = define(<path d="M5 8.5a7 7 0 0 1 12-2.6M19 15.5a7 7 0 0 1-12 2.6M17.5 3.5v3h-3M6.5 20.5v-3h3" />);
export const SocraticGateIcon = define(<>{<path d="M5 21V11a7 7 0 0 1 14 0v10M3.5 21h17" />}{C(12, 10.5, 2)}{DOT(12, 16, 1.2)}</>);
export const FsrsLoopIcon = define(<>{<path d="M12 15.5a3.5 3.5 0 1 1 3.5-3.5c0 3.9-3.1 7-7 7a7 7 0 1 1 7-7" />}{<path d="m15.5 8.5-.2 3.7-3.8.3" />}</>);
export const CalibrationCurveIcon = define(<path d="M4 4v16h16M5.5 17.5 10 11l3 3.5 5.5-8" />);
export const MicroLabIcon = define(<>{<path d="M10 3h4M11 3v6.2L5.8 18a2 2 0 0 0 1.8 3h8.8a2 2 0 0 0 1.8-3L13 9.2V3" />}{DOT(12, 15.5, 1.1)}{DOT(9.8, 18, 0.9)}</>);
export const UncertaintyBandIcon = define(<>{DOT(12, 12, 2.2)}{<path d="M4 12h16M4 9.5v5M20 9.5v5" />}</>);
export const LocalVaultIcon = define(<>{<path d="M5.5 21h13V5.5a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2z" />}{C(12, 10.5, 2.2)}{<path d="M12 12.7V16" />}</>);
export const OfflineReadyIcon = define(<>{<rect x="4" y="3.5" width="16" height="17" rx="2" />}{<path d="m8.5 12.5 2.4 2.4 4.6-5" />}</>);
export const LockIcon = define(<>{<rect x="5.5" y="10.5" width="13" height="10" rx="1.5" />}{<path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />}{DOT(12, 15.2, 1.2)}</>);
export const ZeroApiShieldIcon = define(<>{<path d="M12 21.5S4 17.8 4 10.8V5.4L12 2.8l8 2.6v5.4c0 7-8 10.7-8 10.7Z" />}{DOT(12, 11.5, 1.8)}</>);

// ── Badges ──
export const LevelBadgeIcon = define(<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" />);
export const AchievementBadgeIcon = define(<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 5.5H4.8a2.7 2.7 0 0 0 2.5 3.7M17 5.5h2.2a2.7 2.7 0 0 1-2.5 3.7M12 14v3M8.5 20.5h7M12 17v2.5" />);
export const SourceBadgeIcon = define(<>{C(12, 9.5, 5.5)}{<path d="m9.8 14-2 6.5L12 18.8l4.2 1.7-2-6.5" />}</>);
export const LanternBadgeIcon = define(<>{<path d="M9 13.5A2.3 2.3 0 0 0 11 11.2c0-1.2-.45-1.8-.9-2.7-.95-1.9-.2-3.6 1.8-5.4.45 2.2 1.8 4.4 3.6 5.8 1.8 1.45 2.7 3.2 2.7 5a5.6 5.6 0 1 1-11.2 0c0-1 .35-1.9.9-2.7" />}{<path d="m9.5 19.5-1.5 2.5 4-1.3 4 1.3-1.5-2.5" />}</>);
export const LanternIcon = define(<path d="M9 13.5A2.3 2.3 0 0 0 11 11.2c0-1.2-.45-1.8-.9-2.7-.95-1.9-.2-3.6 1.8-5.4.45 2.2 1.8 4.4 3.6 5.8 1.8 1.45 2.7 3.2 2.7 5a5.6 5.6 0 1 1-11.2 0c0-1 .35-1.9.9-2.7" />);

// ── Brand marks (Tier 1) ──
export function ArchronMark({ className = "ds-icon ds-icon-md", style }: IconProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/spiral-of-becoming.svg"
      alt="Archron Mark"
      className={className}
      style={{ objectFit: "contain", ...style }}
    />
  );
}

export function ArchronLogomark({ className = "ds-icon ds-icon-lg", style }: IconProps) {
  return (
    <Image
      src="/archron-logo.jpg"
      alt="ARCHRON Logo"
      width={36}
      height={36}
      className={`${className} rounded-[var(--radius-sm)] object-cover`}
      style={style}
    />
  );
}

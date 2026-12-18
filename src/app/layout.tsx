import type { Metadata, Viewport } from "next";
import {
  IBM_Plex_Sans_Thai,
  IBM_Plex_Sans,
  Noto_Serif_Thai,
  Source_Serif_4,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollToTop } from "@/components/scroll-to-top";
import { SkipToContent } from "@/components/skip-to-content";
import { QuickOpen } from "@/components/quick-open-wrapper";
import { ConceptPopup } from "@/components/concept-popup-wrapper";
import { Tabbar } from "@/components/tabbar";
import { PwaInstallPrompt } from "@/components/pwa-install-prompt";
import { OfflineBanner } from "@/components/offline-banner";
import { ServiceWorkerRegister } from "@/components/service-worker-register";


// ── ARCHRON Design Bible v1.0 Typography ─────────────────────────────────
// UI / Navigation / Headings: IBM Plex Sans Thai + IBM Plex Sans
// Article Body / Editorial: Noto Serif Thai + Source Serif 4
// Code / Technical Data: IBM Plex Mono
const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans-thai",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
  preload: false,
});

const notoSerifThai = Noto_Serif_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-serif-thai",
  display: "swap",
});

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-source-serif-4",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6F2" },
    { media: "(prefers-color-scheme: dark)", color: "#191A1C" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "ARCHRON - คลังความรู้เพื่อเข้าใจจิตวิญญาณของมนุษย์",
  description:
    "ARCHRON - คลังความรู้เพื่อเข้าใจจิตวิญญาณของมนุษย์ ข้ามผ่านห้วงเวลา และศาสตร์วิชา สำนักศึกษามนุษย์ที่เชื่อมจิตวิทยา จิตวิเคราะห์ ปรัชญา ประวัติศาสตร์ ภาษา และศาสตร์ว่าด้วยมนุษย์เข้าด้วยกัน โดยแยกแหล่งที่มา ข้อเท็จจริง และการตีความออกจากกัน",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "ARCHRON",
  },
  icons: {
    icon: "/archron-logo.jpg",
    apple: "/archron-logo.jpg",
  },
  openGraph: {
    images: ["/archron-logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="th"
      className={`${ibmPlexSansThai.variable} ${ibmPlexSans.variable} ${notoSerifThai.variable} ${sourceSerif4.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="color-scheme" content="light dark" />
        <noscript>
          <style>{`.scroll-reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen bg-[var(--color-paper)] text-[color:var(--color-ink)] antialiased">
        <SkipToContent />
        <SiteHeader />
        {children}
        <SiteFooter />
        <Tabbar />
        <PwaInstallPrompt />
        <OfflineBanner />
        <ServiceWorkerRegister />
        <ScrollToTop />
        <QuickOpen />
        <ConceptPopup />
      </body>
    </html>
  );
}

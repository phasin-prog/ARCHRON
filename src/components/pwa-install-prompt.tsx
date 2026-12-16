"use client";

import { useEffect, useState } from "react";
import { ArchronMark, CloseIcon } from "@/components/icons";
import { haptic } from "@/lib/mobile/feedback";

// beforeinstallprompt is not in standard TS lib types.
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISSED_KEY = "archron:pwa-install-dismissed";

// PWA install prompt (mobile only, <lg): appears only when the browser offers
// installation, never in standalone mode, and never again after dismissal.
// Sits above the bottom tab bar / reading mobile bar (64px + safe-area).
export function PwaInstallPrompt() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone) return;
    if (localStorage.getItem(DISMISSED_KEY) === "1") return;
    setDismissed(false);

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (!deferred || dismissed) return null;

  const dismiss = () => {
    haptic(8);
    localStorage.setItem(DISMISSED_KEY, "1");
    setDismissed(true);
  };

  const install = async () => {
    haptic(12);
    await deferred.prompt();
    const choice = await deferred.userChoice;
    if (choice.outcome === "accepted") {
      setDismissed(true);
    } else {
      dismiss();
    }
  };

  return (
    <div
      role="dialog"
      aria-label="ติดตั้ง ARCHRON เป็นแอป"
      className="fixed inset-x-4 bottom-[calc(64px+env(safe-area-inset-bottom,0px))] z-40 mx-auto flex max-w-sm items-center gap-3 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.25)] lg:hidden print:hidden"
    >
      <ArchronMark className="ds-icon ds-icon-lg shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="text-[length:var(--type-body-sm)] font-semibold leading-ds-caption text-[color:var(--color-ink)]">
          ติดตั้ง ARCHRON
        </p>
        <p className="text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
          เปิดเร็วกว่าและเต็มจอเหมือนแอป
        </p>
      </div>
      <button
        type="button"
        onClick={() => void install()}
        className="inline-flex min-h-[44px] shrink-0 items-center rounded-[var(--radius-md)] bg-[var(--color-ink)] px-3 text-[length:var(--type-caption)] font-semibold text-[color:var(--color-paper)] transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
      >
        ติดตั้ง
      </button>
      <button
        type="button"
        onClick={dismiss}
        aria-label="ปิดข้อความติดตั้ง"
        className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] text-[color:var(--color-stone)] transition-colors duration-[var(--duration-fast)] hover:text-[color:var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
      >
        <CloseIcon className="ds-icon ds-icon-sm" />
      </button>
    </div>
  );
}

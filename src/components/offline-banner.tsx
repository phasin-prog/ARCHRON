"use client";

import { useEffect, useState } from "react";

// Offline notice: appears only while the browser reports no connection.
// Pointer-events none so it never blocks reading or taps.
export function OfflineBanner() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-0 top-[calc(64px+env(safe-area-inset-top,0px))] z-50 flex justify-center px-4 print:hidden"
    >
      <p className="rounded-full border border-[var(--color-line)] bg-[var(--color-white)] px-4 py-2 text-center text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.25)]">
        ตอนนี้ออฟไลน์ — หน้าที่โหลดแล้วอ่านต่อได้
      </p>
    </div>
  );
}

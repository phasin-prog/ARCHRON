"use client";

import { useEffect } from "react";

// ลงทะเบียน Service Worker เฉพาะ production บน non-localhost (Bible Vol.08 Layer 4 - Offline PWA)
// บน localhost ให้ unregister SW เก่าและล้าง cache อัตโนมัติเพื่อไม่ให้เสิร์ฟไฟล์ค้าง
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    const host = window.location.hostname;
    const isLocalhost =
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "[::1]" ||
      host.endsWith(".localhost");

    if (isLocalhost) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => Promise.all(regs.map((r) => r.unregister())))
        .catch(() => {});
      if ("caches" in window) {
        caches
          .keys()
          .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
          .catch(() => {});
      }
      return;
    }

    if (process.env.NODE_ENV !== "production") return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // SW ไม่พร้อมใช้งาน - เว็บยังทำงานปกติแบบไม่มี offline cache
    });
  }, []);
  return null;
}

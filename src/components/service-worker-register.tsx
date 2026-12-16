"use client";

import { useEffect } from "react";

// ลงทะเบียน Service Worker เฉพาะ production (Bible Vol.08 Layer 4 — Offline PWA)
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // SW ไม่พร้อมใช้งาน — เว็บยังทำงานปกติแบบไม่มี offline cache
    });
  }, []);
  return null;
}

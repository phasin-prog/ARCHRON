"use client";

import { Component, type ReactNode } from "react";
import dynamic from "next/dynamic";

// CommentSection ใช้ Clerk hooks (useAuth/useUser) — render นอก ClerkProvider
// จะ throw ทันที หน้านี้เป็น public/SSR จึงห่อด้วย boundary ที่ fallback เป็น
// "ไม่มีส่วนคอมเมนต์" แทนการพังทั้งหน้า (PRD §07 Comments: graceful degrade)
const CommentSection = dynamic(
  () => import("./comment-section").then((m) => m.CommentSection),
  { ssr: false },
);

class CommentGateBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export function CommentSectionGate({ section, slug }: { section: string; slug: string }) {
  return (
    <CommentGateBoundary>
      <CommentSection section={section} slug={slug} />
    </CommentGateBoundary>
  );
}

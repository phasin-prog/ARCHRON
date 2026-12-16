"use client";

import { useEffect } from "react";
import { recordView } from "@/components/recently-viewed";

// Local-only reading history recorder (Zero-API - Bible Vol.08)
export function ViewCounter({
  slug,
  title,
  section,
}: {
  slug: string;
  title: string;
  section: "articles" | "concepts" | "books";
}) {
  useEffect(() => {
    recordView(slug, title, section);
  }, [slug, title, section]);

  return null;
}

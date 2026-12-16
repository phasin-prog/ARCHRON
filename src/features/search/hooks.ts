"use client";

import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import type { SearchItem, SearchResult } from "./types";
import { search } from "./services";

export function useSearch(
  items: SearchItem[],
  initialQuery: string = "",
) {
  const [query, setQuery] = useState(initialQuery);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeType, setActiveType] = useState<string>("all");

  const submit = useCallback(() => {
    setSearchQuery(query);
  }, [query]);

  // Instant search (PRD §11): อัปเดตผลแบบ debounce 200ms ระหว่างพิมพ์
  // (Enter ยังคง submit ทันทีด้านบน - ไม่ต้องรอ debounce)
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const t = window.setTimeout(() => setSearchQuery(query), 200);
    return () => window.clearTimeout(t);
  }, [query]);

  const result = useMemo<SearchResult>(
    () =>
      search(items, searchQuery, {
        filters: { type: activeType as any },
      }),
    [items, searchQuery, activeType],
  );

  const clear = useCallback(() => {
    setQuery("");
    setSearchQuery("");
  }, []);

  return {
    query,
    setQuery,
    searchQuery,
    activeType,
    setActiveType,
    result,
    clear,
    submit,
  };
}

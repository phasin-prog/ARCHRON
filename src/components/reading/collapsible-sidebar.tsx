"use client";

import { useState, useCallback } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from "@/components/icons";

type Side = "left" | "right";

export function CollapsibleSidebar({
  side,
  children,
}: {
  side: Side;
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const toggle = useCallback(() => setCollapsed((v) => !v), []);

  const isLeft = side === "left";

  return (
    <div
      data-collapsed-sidebar={collapsed ? side : undefined}
      className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto"
    >
      {collapsed ? (
        <button
          type="button"
          onClick={toggle}
          aria-label={isLeft ? "เปิดสารบัญ" : "เปิดแผนที่ความเชื่อมโยง"}
          className={`mt-10 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-bronze-dark)]/20 bg-[var(--color-white)] text-[color:var(--color-bronze-dark)]/70   transition-colors hover:bg-[var(--color-white)] hover:text-[color:var(--color-bronze-dark)] hover:border-[var(--color-bronze-dark)]/40 ${
            isLeft ? "ml-0" : "mr-0"
          }`}
        >
          {isLeft ? (
            <ChevronRightIcon className="ds-icon ds-icon-sm" />
          ) : (
            <ChevronLeftIcon className="ds-icon ds-icon-sm" />
          )}
        </button>
      ) : (
        <div className={`group relative ${isLeft ? "py-10 pr-2" : "py-10 pl-2"}`}>
          <button
            type="button"
            onClick={toggle}
            aria-label={isLeft ? "ปิดสารบัญ" : "ปิดแผนที่ความเชื่อมโยง"}
            className={`absolute top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--color-bronze-dark)]/15 bg-[var(--color-white)] text-[color:var(--color-bronze-dark)]/50 opacity-0   transition-all duration-200 hover:text-[color:var(--color-bronze-dark)] hover:border-[var(--color-bronze-dark)]/40 group-hover:opacity-100 ${
              isLeft ? "-right-1" : "-left-1"
            }`}
          >
            <CloseIcon className="ds-icon ds-icon-xs" />
          </button>
          {children}
        </div>
      )}
    </div>
  );
}

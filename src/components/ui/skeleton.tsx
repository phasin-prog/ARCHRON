import * as React from "react";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  lines?: number;
}

/**
 * Calm, non-flashy Skeleton placeholder following Design Bible v1.0.
 */
export function Skeleton({
  lines = 3,
  className = "",
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-busy="true"
      aria-label="กำลังโหลดเนื้อหา"
      className={[
        "rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 space-y-3",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="h-3 w-24 rounded-[var(--radius-sm)] bg-[var(--color-line)]" />
      <div className="h-5 w-3/4 rounded-[var(--radius-sm)] bg-[var(--color-line)]" />
      {Array.from({ length: Math.max(1, lines - 1) }).map((_, index) => (
        <div
          key={index}
          className={`h-3.5 rounded-[var(--radius-sm)] bg-[var(--color-paper)] ${
            index === lines - 2 ? "w-5/6" : "w-full"
          }`}
        />
      ))}
    </div>
  );
}

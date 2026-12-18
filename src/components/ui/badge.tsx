import * as React from "react";

export type BadgeVariant =
  | "default"
  | "featured"
  | "success"
  | "warning"
  | "danger"
  | "info";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  default:
    "border-[var(--color-line)] bg-[var(--color-paper)] text-[color:var(--color-graphite)]",
  featured:
    "border-[var(--color-bronze)] bg-transparent text-[color:var(--color-bronze-dark)]",
  success:
    "border-[var(--color-success)] bg-transparent text-[color:var(--color-success)]",
  warning:
    "border-[var(--color-warning)] bg-transparent text-[color:var(--color-warning)]",
  danger:
    "border-[var(--color-danger)] bg-transparent text-[color:var(--color-danger)]",
  info:
    "border-[var(--color-info)] bg-transparent text-[color:var(--color-info)]",
};

/**
 * Minimal editorial Badge with tabular numerals (.ds-num).
 */
export function Badge({
  variant = "default",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        "ds-num inline-flex items-center px-2 py-0.5 text-[length:var(--type-micro)] font-medium uppercase tracking-[0.06em]",
        "border rounded-[var(--radius-sm)]",
        BADGE_CLASSES[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

import * as React from "react";

export type CardVariant = "default" | "featured" | "minimal";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

const CARD_VARIANTS: Record<CardVariant, string> = {
  default:
    "bg-[var(--color-white)] border border-[var(--color-line)] rounded-[var(--radius-lg)] p-5",
  featured:
    "bg-[var(--color-white)] border border-[var(--color-bronze)] rounded-[var(--radius-lg)] p-6",
  minimal:
    "bg-transparent border-t border-[var(--color-line)] py-5",
};

/**
 * Core ARCHRON Card following Design Bible v1.0 (Section 9.2).
 * Uses 1px lines and whitespace instead of heavy shadows.
 */
export function Card({
  variant = "default",
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={[CARD_VARIANTS[variant], className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}

export function CardHeader({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={["mb-3 space-y-1", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}

export function CardBody({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={["space-y-2", className].filter(Boolean).join(" ")} {...props} />;
}

export function CardFooter({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={[
        "mt-4 pt-3 border-t border-[var(--color-line)] flex items-center justify-between gap-3 text-[length:var(--type-caption)] text-[color:var(--color-stone)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

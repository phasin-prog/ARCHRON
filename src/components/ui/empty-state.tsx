import * as React from "react";

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

/**
 * Editorial Empty State with 1px hairline border and calm hierarchy.
 */
export function EmptyState({
  title,
  description,
  icon,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={[
        "rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-8 text-center space-y-3",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {icon ? (
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] text-[color:var(--color-stone)]">
          {icon}
        </div>
      ) : null}
      <h3 className="text-[length:var(--type-body)] font-semibold text-[color:var(--color-ink)]">
        {title}
      </h3>
      {description ? (
        <p className="mx-auto max-w-[44ch] text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
          {description}
        </p>
      ) : null}
      {action ? <div className="pt-2">{action}</div> : null}
    </div>
  );
}

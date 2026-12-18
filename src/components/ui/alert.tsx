import * as React from "react";

export type AlertVariant = "info" | "success" | "warning" | "danger";

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  title?: string;
}

const ALERT_STYLES: Record<
  AlertVariant,
  { border: string; labelColor: string; defaultTitle: string }
> = {
  info: {
    border: "border-[var(--color-info)]/40 bg-[var(--color-info)]/5",
    labelColor: "text-[color:var(--color-info)]",
    defaultTitle: "ข้อมูล",
  },
  success: {
    border: "border-[var(--color-success)]/40 bg-[var(--color-success)]/5",
    labelColor: "text-[color:var(--color-success)]",
    defaultTitle: "สำเร็จ",
  },
  warning: {
    border: "border-[var(--color-warning)]/40 bg-[var(--color-warning)]/5",
    labelColor: "text-[color:var(--color-warning)]",
    defaultTitle: "คำเตือน",
  },
  danger: {
    border: "border-[var(--color-danger)]/40 bg-[var(--color-danger)]/5",
    labelColor: "text-[color:var(--color-danger)]",
    defaultTitle: "ข้อผิดพลาด",
  },
};

/**
 * Functional Alert that pairs color with explicit text label (WCAG 2.2 AA).
 */
export function Alert({
  variant = "info",
  title,
  children,
  className = "",
  ...props
}: AlertProps) {
  const style = ALERT_STYLES[variant];
  return (
    <div
      role={variant === "danger" ? "alert" : "status"}
      className={[
        "rounded-[var(--radius-md)] border px-4 py-3 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)]",
        style.border,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-start gap-2.5">
        <span className={`font-semibold shrink-0 ${style.labelColor}`}>
          {title ?? style.defaultTitle}:
        </span>
        <div className="min-w-0 leading-ds-body-sm">{children}</div>
      </div>
    </div>
  );
}

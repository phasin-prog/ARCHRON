import * as React from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-ink)] text-[color:var(--color-paper)] border border-transparent hover:bg-[var(--color-graphite)]",
  secondary:
    "bg-[var(--color-paper)] text-[color:var(--color-ink)] border border-[var(--color-line)] hover:border-[var(--color-bronze)]",
  outline:
    "bg-transparent text-[color:var(--color-bronze-dark)] border border-[var(--color-bronze)] hover:bg-[var(--color-paper)]",
  ghost:
    "bg-transparent text-[color:var(--color-graphite)] border border-transparent hover:bg-[var(--color-paper)] hover:text-[color:var(--color-ink)]",
  destructive:
    "bg-[var(--color-danger)] text-[color:var(--color-white)] border border-transparent hover:opacity-90",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-[length:var(--type-caption)]",
  md: "h-10 px-4 text-[length:var(--type-body-sm)]",
  lg: "h-12 px-5 text-[length:var(--type-body-sm)]",
};

/**
 * Core ARCHRON Button following Design Bible v1.0 (Section 9.1).
 * 4px radius, zero gradients/shadows, visible focus state.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      className = "",
      disabled,
      type = "button",
      ...props
    },
    ref
  ) {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={[
          "ds-num inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] font-medium",
          "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]",
          "disabled:cursor-not-allowed disabled:bg-[var(--color-paper)] disabled:text-[color:var(--color-disabled)] disabled:border-[var(--color-line)]",
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
    );
  }
);

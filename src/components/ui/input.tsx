import * as React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

/**
 * Core ARCHRON Input following Design Bible v1.0 (Section 9.3).
 * 44px height, 16px font, 1px #D8D5CD border, accessible error state.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input({ label, hint, error, id, className = "", disabled, ...props }, ref) {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const messageId = error || hint ? `${inputId}-desc` : undefined;

    return (
      <div className="w-full space-y-1.5">
        {label ? (
          <label
            htmlFor={inputId}
            className={`block text-[13px] font-medium ${
              disabled ? "text-[var(--color-stone)]" : "text-[var(--color-graphite)]"
            }`}
          >
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={messageId}
          className={[
            "ds-num w-full h-[44px] px-3 text-[16px] rounded-[var(--radius-md)]",
            "bg-[var(--color-white)] text-[var(--color-ink)] placeholder:text-[var(--color-stone)]",
            "border transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
            error
              ? "border-[var(--color-danger)] focus:outline-2 focus:outline-offset-0 focus:outline-[var(--color-danger)]"
              : "border-[var(--color-input-border)] focus:outline-none focus:border-[var(--color-bronze-dark)]",
            "disabled:cursor-not-allowed disabled:bg-[var(--color-paper)] disabled:text-[var(--color-disabled)] disabled:border-[var(--color-line)]",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
        {error ? (
          <p id={messageId} className="text-[12px] text-[var(--color-danger)]">
            {error}
          </p>
        ) : hint ? (
          <p id={messageId} className="text-[12px] text-[var(--color-stone)]">
            {hint}
          </p>
        ) : null}
      </div>
    );
  }
);

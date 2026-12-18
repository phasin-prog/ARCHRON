"use client";

import { useEffect } from "react";

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export function ErrorBoundary({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-24 text-center">
      <h2 className="font-serif text-[length:var(--type-h3)] font-semibold text-[color:var(--color-ink)]">
        เกิดข้อผิดพลาด
      </h2>
      <p className="mt-4 text-[length:var(--type-body-sm)] leading-ds-body text-[color:var(--color-graphite)]">
        {error.message || "ไม่สามารถโหลดเนื้อหาได้ กรุณาลองใหม่อีกครั้ง"}
      </p>
      {error.digest && (
        <p className="mt-2 font-mono text-[length:var(--type-caption)] text-[color:var(--color-graphite)]/50">
          Error ID: {error.digest}
        </p>
      )}
      <button
        type="button"
        onClick={reset}
        className="mt-8 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-6 py-3 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] transition-colors hover:border-[var(--color-bronze-dark)] hover:text-[color:var(--color-bronze-dark)]"
      >
        ลองใหม่
      </button>
    </div>
  );
}

"use client";

import { useState, type ReactNode } from "react";
import { CheckIcon, CopyIcon } from "@/components/icons";

// แปลง className จาก react-markdown เช่น "language-typescript" ให้เป็นชื่อแสดงผลบน Badge
export function getLanguageBadge(className?: string): string {
  if (!className) return "CODE";
  const match = className.match(/language-(\w+)/);
  if (!match) return "CODE";
  const lang = match[1].toLowerCase();
  const map: Record<string, string> = {
    ts: "TS",
    typescript: "TS",
    js: "JS",
    javascript: "JS",
    tsx: "TSX",
    jsx: "JSX",
    python: "PYTHON",
    py: "PYTHON",
    bash: "BASH",
    sh: "SHELL",
    sql: "SQL",
    json: "JSON",
    html: "HTML",
    css: "CSS",
    yaml: "YAML",
    yml: "YAML",
    markdown: "MARKDOWN",
    md: "MARKDOWN",
    rust: "RUST",
    go: "GO",
    java: "JAVA",
    c: "C",
    cpp: "C++",
  };
  return map[lang] || lang.toUpperCase();
}

type CodeBlockProps = {
  className?: string;
  children?: ReactNode;
  showLineNumbersByDefault?: boolean;
};

// คอมโพเนนต์แสดงผล Block ของโค้ด พร้อมแถบชื่อภาษา ป้ายคัดลอก และรองรับ Line Numbers
export function CodeBlock({ className = "", children, showLineNumbersByDefault = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [showNumbers, setShowNumbers] = useState(showLineNumbersByDefault);

  const langBadge = getLanguageBadge(className);
  // ดึงข้อความดิบสำหรับคัดลอกและนับบรรทัด
  const rawCode = typeof children === "string" ? children : String(children ?? "").replace(/\n$/, "");
  const lines = rawCode.split("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback หรือ ignore เมื่อไม่มีสิทธิ์ clipboard ในบางแวดล้อม
    }
  };

  return (
    <div className="my-6 rounded-[var(--radius-lg)] border border-[var(--color-line)]/80 bg-[var(--color-white)]  transition-all overflow-hidden">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-[var(--color-line)]/80 bg-[var(--color-paper)]/70 px-4 py-2 text-[length:var(--type-caption)] font-mono text-[color:var(--color-graphite)] select-none">
        <div className="flex items-center gap-2.5">
          <span className="flex h-2 w-2 rounded-full bg-[var(--color-bronze-dark)]/60" />
          <span className="font-semibold tracking-wider text-[color:var(--color-ink)]/90">{langBadge}</span>
        </div>

        <div className="flex items-center gap-3">
          {lines.length > 3 && (
            <button
              type="button"
              onClick={() => setShowNumbers(!showNumbers)}
              className="text-[length:var(--type-micro)] text-[color:var(--color-graphite)] hover:text-[color:var(--color-bronze-dark)] transition-colors"
              title="สลับแสดงเลขบรรทัด"
            >
              {showNumbers ? "ซ่อนเลขบรรทัด" : "แสดงเลขบรรทัด"}
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] px-2 py-1 text-[length:var(--type-caption)] text-[color:var(--color-ink)] hover:bg-[var(--color-white)] hover:text-[color:var(--color-ink)] active:scale-95 transition-all"
            aria-label="คัดลอกโค้ด"
          >
            {copied ? (
              <>
                <CheckIcon className="ds-icon ds-icon-xs text-[color:var(--color-success)] " />
                <span className="text-[color:var(--color-success)]  font-sans text-[length:var(--type-caption)]">คัดลอกแล้ว</span>
              </>
            ) : (
              <>
                <CopyIcon className="ds-icon ds-icon-xs" />
                <span className="font-sans text-[length:var(--type-caption)]">คัดลอก</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Content */}
      <div className="overflow-x-auto p-4 font-mono text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-ink)]">
        {showNumbers && lines.length > 1 ? (
          <table className="w-full border-collapse">
            <tbody>
              {lines.map((line, idx) => (
                <tr key={idx} className="hover:bg-[var(--color-paper)]/40 transition-colors">
                  <td className="w-10 select-none pr-4 text-right text-[length:var(--type-caption)] text-[color:var(--color-graphite)]/50 font-mono align-top">
                    {idx + 1}
                  </td>
                  <td className="whitespace-pre align-top font-mono text-[length:var(--type-body-sm)]">
                    {line || " "}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <pre className="m-0 whitespace-pre font-mono text-[length:var(--type-body-sm)]">
            <code className={className}>{children}</code>
          </pre>
        )}
      </div>
    </div>
  );
}

// Inline Code Container สำหรับแท็ก <code> ที่ไม่ได้อยู่ใน <pre>
export function InlineCode({ children }: { children?: ReactNode }) {
  return (
    <code className="rounded-[var(--radius-md)] border border-[var(--color-line)]/70 bg-[var(--color-paper)]/70 px-1.5 py-0.5 font-mono text-[0.88em] text-[color:var(--color-bronze-dark)] font-medium break-words [overflow-wrap:anywhere]">
      {children}
    </code>
  );
}

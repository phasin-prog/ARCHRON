"use client";

import React, { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { CheckIcon, CloseIcon, ErrorIcon, InfoIcon, WarningIcon } from "@/components/icons";

export type FeedbackSeverity = "success" | "warning" | "error" | "info";

export type FeedbackModalProps = {
  /** ควบคุมการเปิด-ปิด Modal */
  open: boolean;
  /** ฟังก์ชันเมื่อต้องการปิด Modal */
  onClose: () => void;
  /** ประเภทของข้อความแจ้งเตือน (success | warning | error | info) */
  severity: FeedbackSeverity;
  /** หัวข้อ Modal (หากไม่ระบุจะใช้ค่าเริ่มต้นตามประเภท severity) */
  title?: string;
  /** เนื้อหาหรือรายละเอียดการแจ้งเตือน (รองรับทั้ง string และ ReactNode) */
  message: ReactNode;
  /** ข้อความปุ่มหลัก (เช่น ตกลง, ลองใหม่, ดำเนินการต่อ) */
  primaryActionText?: string;
  /** ฟังก์ชันเมื่อกดปุ่มหลัก (หากไม่ระบุจะเรียก onClose) */
  onPrimaryAction?: () => void;
  /** ข้อความปุ่มรอง (หากไม่ระบุจะไม่แสดงปุ่มรอง) */
  secondaryActionText?: string;
  /** ฟังก์ชันเมื่อกดปุ่มรอง (หากไม่ระบุจะเรียก onClose) */
  onSecondaryAction?: () => void;
  /** อนุญาตให้ปิดด้วยปุ่ม ESC หรือไม่ (เริ่มต้น: true สำหรับ success/info/warning, false สำหรับ error) */
  allowEsc?: boolean;
  /** อนุญาตให้ปิดด้วยการคลิกพื้นที่ว่างรอบนอก (Backdrop) หรือไม่ (เริ่มต้น: true สำหรับ success/info) */
  allowOutsideClick?: boolean;
  /** Class เสริมสำหรับกล่อง Modal Card */
  className?: string;
  /** ส่วน Footer กำหนดเองเพิ่มเติม (ตัวเลือกเสริม) */
  footer?: ReactNode;
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const SEVERITY_CONFIG: Record<
  FeedbackSeverity,
  {
    icon: React.ComponentType<{ className?: string }>;
    defaultTitle: string;
    defaultPrimaryText: string;
    bgRingClass: string;
    textClass: string;
    btnClass: string;
  }
> = {
  success: {
    icon: CheckIcon,
    defaultTitle: "ดำเนินการสำเร็จ",
    defaultPrimaryText: "ตกลง",
    bgRingClass: "bg-success/15 border border-success/30",
    textClass: "text-success",
    btnClass: "bg-success text-[color:var(--color-paper)] hover:brightness-110 focus-visible:ring-success",
  },
  warning: {
    icon: WarningIcon,
    defaultTitle: "แจ้งเตือนการตรวจสอบ",
    defaultPrimaryText: "รับทราบและปิด",
    bgRingClass: "bg-warning/15 border border-warning/30",
    textClass: "text-warning",
    btnClass: "bg-warning text-[color:var(--color-ink)] font-semibold hover:brightness-110 focus-visible:ring-warning",
  },
  error: {
    icon: ErrorIcon,
    defaultTitle: "เกิดข้อผิดพลาด",
    defaultPrimaryText: "ปิด",
    bgRingClass: "bg-error/15 border border-error/30",
    textClass: "text-error",
    btnClass: "bg-error text-[color:var(--color-paper)] hover:brightness-110 focus-visible:ring-error",
  },
  info: {
    icon: InfoIcon,
    defaultTitle: "ข้อมูลและการดำเนินการ",
    defaultPrimaryText: "ตกลง",
    bgRingClass: "bg-[var(--color-bronze-dark)]/12 border border-[var(--color-bronze-dark)]/25",
    textClass: "text-[color:var(--color-bronze-dark)]",
    btnClass: "bg-[var(--color-bronze-dark)] text-[color:var(--color-paper)] hover:brightness-110 focus-visible:ring-[var(--color-bronze-dark)]",
  },
};

/**
 * Viewport-Centered Feedback Modal
 *
 * Modal สำหรับแสดงข้อความตอบกลับผู้ใช้หลังทำ Action สำคัญ (เช่น บันทึก, เผยแพร่, ลบ, ตรวจสอบ หรือเกิดข้อผิดพลาด)
 * โดยวางตำแหน่งกึ่งกลาง Viewport ปัจจุบันเสมอ (position: fixed; inset: 0; display: flex; justify-content: center; align-items: center;)
 * ล็อค Scroll พื้นหลัง ป้องกันการโต้ตอบกับหน้าเว็บ และกัก Focus ภายใน Modal เพื่อความพร้อมใช้งานด้าน Accessibility (WAI-ARIA)
 */
export function FeedbackModal({
  open,
  onClose,
  severity = "info",
  title,
  message,
  primaryActionText,
  onPrimaryAction,
  secondaryActionText,
  onSecondaryAction,
  allowEsc,
  allowOutsideClick,
  className = "",
  footer,
}: FeedbackModalProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const primaryBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const messageId = useId();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const config = SEVERITY_CONFIG[severity] || SEVERITY_CONFIG.info;
  const IconComponent = config.icon;
  const displayTitle = title || config.defaultTitle;
  const primaryText = primaryActionText || config.defaultPrimaryText;
  const canEsc = allowEsc ?? (severity !== "error");
  const canClickOutside = allowOutsideClick ?? (severity === "success" || severity === "info");

  // Keyboard Event & Focus Trap
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (canEsc) {
          e.preventDefault();
          onClose();
        }
        return;
      }
      if (e.key === "Tab" && cardRef.current) {
        const focusable = cardRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    },
    [onClose, canEsc]
  );

  useEffect(() => {
    if (!open) return;
    prevFocusRef.current = document.activeElement as HTMLElement;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Auto focus primary button
    const focusTimer = setTimeout(() => {
      if (primaryBtnRef.current) {
        primaryBtnRef.current.focus();
      } else if (cardRef.current) {
        cardRef.current.focus();
      }
    }, 30);

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      prevFocusRef.current?.focus();
    };
  }, [open, handleKeyDown]);

  if (!mounted || typeof document === "undefined") return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-[var(--z-overlay,9999)] overflow-y-auto p-4 sm:p-6 transition-[opacity,visibility] duration-200 ${
        open ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[var(--color-ink)]/45  transition-opacity duration-200"
        onClick={() => {
          if (canClickOutside) onClose();
        }}
        aria-hidden="true"
      />

      <div
        className="flex min-h-full items-center justify-center py-4"
        onClick={() => {
          if (canClickOutside) onClose();
        }}
      >
        {/* Modal Card */}
        <div
          ref={cardRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={messageId}
          tabIndex={-1}
          className={`relative z-10 flex max-h-[calc(100vh-3rem)] w-full max-w-[440px] flex-col overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-white)]  border border-[var(--color-line)]/80 transition-all duration-200 focus-visible:outline-none ${
            open ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-[0.96] opacity-0"
          } ${className}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <div className="absolute right-4 top-4 z-20">
            <button
              type="button"
              onClick={onClose}
              className="flex size-9 items-center justify-center rounded-[var(--radius-lg)] border-none bg-transparent text-[color:var(--color-graphite)] transition-colors hover:bg-[var(--color-paper)] hover:text-[color:var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-dark)]/50"
              aria-label="ปิดหน้าต่าง"
            >
              <CloseIcon className="ds-icon" />
            </button>
          </div>

          {/* Scrollable Content Section */}
          <div className="flex-1 overflow-y-auto overscroll-contain pt-8 pb-6 px-7 sm:px-8 text-center flex flex-col items-center gap-4">
            <div className={`flex size-14 shrink-0 items-center justify-center rounded-full  ${config.bgRingClass}`}>
              <IconComponent className={`size-7 ${config.textClass}`} />
            </div>

            <div className="space-y-2 max-w-full">
              <h2 id={titleId} className="font-serif text-[length:var(--type-h4)] font-semibold text-[color:var(--color-ink)] leading-ds-heading">
                {displayTitle}
              </h2>
              <div id={messageId} className="font-serif text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)] leading-ds-body-sm">
                {message}
              </div>
            </div>
          </div>

          {/* Actions Section */}
          <div className="shrink-0 px-7 pb-7 pt-2 flex flex-col sm:flex-row-reverse items-center justify-center gap-3 bg-[var(--color-white)] border-t border-[var(--color-line)]/40">
            <button
              ref={primaryBtnRef}
              type="button"
              onClick={() => {
                if (onPrimaryAction) onPrimaryAction();
                else onClose();
              }}
              className={`w-full sm:w-auto min-w-[120px] inline-flex items-center justify-center rounded-[var(--radius-lg)] px-6 py-2.5 font-sans text-[length:var(--type-body-sm)] font-semibold  transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${config.btnClass}`}
            >
              {primaryText}
            </button>

            {(secondaryActionText || onSecondaryAction) && (
              <button
                type="button"
                onClick={() => {
                  if (onSecondaryAction) onSecondaryAction();
                  else onClose();
                }}
                className="w-full sm:w-auto min-w-[100px] inline-flex items-center justify-center rounded-[var(--radius-lg)] border border-[var(--color-line)] px-5 py-2.5 font-sans text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)] transition-colors hover:bg-[var(--color-paper)] hover:text-[color:var(--color-ink)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-line)]"
              >
                {secondaryActionText || "ยกเลิก"}
              </button>
            )}
          </div>

          {/* Custom Footer Option */}
          {footer && (
            <div className="shrink-0 w-full px-7 pb-6 pt-3 border-t border-[var(--color-line)]/60 text-left text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)] bg-[var(--color-white)]">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

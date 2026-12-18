// Skip-to-Content - link hidden for keyboard users to bypass nav to #main-content
// Appears on focus (first Tab), supports WCAG 2.4.1 Bypass Blocks
export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[var(--z-toast)] focus:rounded-[var(--radius-md)] focus:border focus:border-[var(--color-bronze-dark)]/50 focus:bg-[var(--color-white)] focus:px-5 focus:py-3 focus:text-[length:var(--type-body-sm)] focus:text-[color:var(--color-bronze-dark)]  focus:outline-none"
    >
      ข้ามไปยังเนื้อหาหลัก
    </a>
  );
}

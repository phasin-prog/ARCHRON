"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { ChevronDownIcon } from "@/components/icons";

type TocItem = { id: string; text: string; level: 2 | 3 };

// slug รองรับไทย: เก็บอักขระไทย/อังกฤษ/ตัวเลข แทนช่องว่างด้วย -
function slug(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^฀-๿a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

// สารบัญลอย + scroll-spy - สแกนหัวข้อจริงจาก DOM ของบทความ (content-agnostic)
// แสดงเมื่อมีหัวข้อ >= 3 เท่านั้น (หน้าแนวคิดสั้น/stub จะไม่ขึ้น)
// รองรับการพับเก็บด้วยปุ่ม toggle
export function ReadingToc({ containerId = "reading-article" }: { containerId?: string }) {
  const [items, setItems] = useState<TocItem[]>([]);
  const [active, setActive] = useState<string>("");
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const root = document.getElementById(containerId);
    if (!root) return;

    const nodes = Array.from(root.querySelectorAll<HTMLElement>("h2, h3")).filter(
      (h) => !h.closest("aside"),
    );
    if (nodes.length < 3) return;

    const built: TocItem[] = nodes.map((h, i) => {
      if (!h.id) h.id = `toc-${i}-${slug(h.textContent ?? "")}`;
      h.style.scrollMarginTop = "6.5rem";
      return {
        id: h.id,
        text: (h.textContent ?? "").trim(),
        level: h.tagName === "H3" ? 3 : 2,
      };
    });
    // defer ออกจาก effect body (เลี่ยง cascading render + อ่าน DOM เสร็จหลัง paint)
    const raf = requestAnimationFrame(() => setItems(built));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -65% 0px", threshold: 0 },
    );
    built.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) observer.observe(el);
    });
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [containerId]);

  if (items.length < 3) return null;

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    setActive(id);
    if (typeof history !== "undefined" && history.replaceState) {
      history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <nav aria-label="สารบัญในหน้านี้" className="text-[length:var(--type-body-sm)]">
      <button
        type="button"
        onClick={() => setCollapsed((v) => !v)}
        className="mb-3 flex w-full items-center justify-between text-left text-[length:var(--type-micro)] tracking-[0.05em] text-[color:var(--color-graphite)] transition-colors hover:text-[color:var(--color-ink)]"
        aria-expanded={!collapsed}
        aria-controls="reading-toc-list"
      >
        ในหน้านี้
        <ChevronDownIcon
          className={`ds-icon ds-icon-xs transition-transform duration-200 ${collapsed ? "" : "rotate-180"}`}
        />
      </button>
      <div
        id="reading-toc-list"
        className={`grid transition-all duration-300 ${collapsed ? "grid-rows-[0fr]" : "grid-rows-[1fr]"}`}
      >
        <div className="overflow-hidden">
          <ul className="space-y-1 border-l border-[var(--color-ink)]/10">
            {items.map((it) => (
              <li key={it.id} className={it.level === 3 ? "pl-3" : ""}>
                <a
                  href={`#${it.id}`}
                  onClick={(e) => handleClick(e, it.id)}
                  className={`-ml-px block border-l-2 py-1 pl-3 leading-ds-caption transition-colors ${
                    active === it.id
                      ? "border-[var(--color-bronze-dark)] text-[color:var(--color-bronze-dark)]"
                      : "border-transparent text-[color:var(--color-graphite)] hover:text-[color:var(--color-ink)]"
                  }`}
                >
                  {it.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

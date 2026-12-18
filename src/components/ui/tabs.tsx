"use client";

import * as React from "react";

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  defaultTabId?: string;
  className?: string;
}

/**
 * Editorial Tabs with 1px bottom divider and Bronze active indicator.
 */
export function Tabs({ items, defaultTabId, className = "" }: TabsProps) {
  const [activeId, setActiveId] = React.useState(
    defaultTabId ?? items[0]?.id ?? ""
  );
  const baseId = React.useId();

  if (items.length === 0) return null;

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <div className={className}>
      <div
        role="tablist"
        className="flex gap-6 overflow-x-auto whitespace-nowrap border-b border-[var(--color-line)] text-[length:var(--type-body-sm)]"
      >
        {items.map((item) => {
          const isActive = item.id === activeItem.id;
          return (
            <button
              key={item.id}
              id={`${baseId}-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={[
                "ds-num pb-2.5 border-b-2 transition-colors duration-[var(--duration-fast)] cursor-pointer",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]",
                isActive
                  ? "border-[var(--color-bronze-dark)] font-medium text-[color:var(--color-ink)]"
                  : "border-transparent text-[color:var(--color-stone)] hover:text-[color:var(--color-ink)]",
              ].join(" ")}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel-${activeItem.id}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeItem.id}`}
        className="pt-4"
      >
        {activeItem.content}
      </div>
    </div>
  );
}

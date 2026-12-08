"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export function Tabs({
  items,
  label,
  layout = "underline",
}: {
  items: TabItem[];
  label: string;
  layout?: "underline" | "grid";
}) {
  const baseId = useId();
  const [active, setActive] = useState(items[0]?.id);

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        className={cn(
          layout === "grid"
            ? "grid grid-cols-2 gap-2 pt-5"
            : "flex flex-wrap gap-x-1 border-b border-border",
        )}
      >
        {items.map((item, index) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${baseId}-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className={cn(
                layout === "grid"
                  ? "min-h-12 rounded-[14px] px-3 text-center text-[0.92rem] font-medium leading-tight"
                  : "min-h-11 shrink-0 whitespace-nowrap px-3 text-label",
                layout === "grid" &&
                  items.length % 2 === 1 &&
                  index === items.length - 1 &&
                  "col-span-2",
                layout === "grid"
                  ? selected
                    ? "bg-[#002852] text-white"
                    : "bg-[#F4F8FB] text-[#5C6E82] hover:bg-[#E7F0F6] hover:text-[#002852]"
                  : selected
                    ? "border-b-2 border-primary text-ink"
                    : "text-muted hover:text-ink",
              )}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${baseId}-panel-${item.id}`}
          aria-labelledby={`${baseId}-${item.id}`}
          hidden={item.id !== active}
          className="pt-4"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

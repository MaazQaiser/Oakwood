"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Tooltip({
  label,
  children,
  side = "top",
  align = "center",
}: {
  label: string;
  children: ReactNode;
  /** Which side of the target the label sits on. */
  side?: "top" | "bottom";
  /** Horizontal alignment. End keeps a top-right control inside its frame. */
  align?: "center" | "end";
}) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-flex">
      <span
        tabIndex={0}
        aria-describedby={open ? id : undefined}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className="inline-flex"
      >
        {children}
      </span>
      <span
        id={id}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute z-[var(--oak-z-dropdown)] whitespace-nowrap rounded-md bg-ink px-2 py-1 text-caption text-white shadow-sm",
          side === "bottom" ? "top-full mt-1.5" : "bottom-full mb-2",
          align === "end" ? "right-0" : "left-1/2 -translate-x-1/2",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        {label}
      </span>
    </span>
  );
}

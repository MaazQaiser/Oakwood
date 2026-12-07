"use client";

import { useLayoutEffect, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function StickyActionBar({
  children,
  className,
  hiddenOnDesktop = true,
  active = true,
  offscreen = false,
}: {
  children: ReactNode;
  className?: string;
  hiddenOnDesktop?: boolean;
  active?: boolean;
  offscreen?: boolean;
}) {
  useLayoutEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    root.dataset.oakPageBar = "true";
    return () => {
      delete root.dataset.oakPageBar;
    };
  }, [active]);

  return (
    <div
      aria-hidden={offscreen || undefined}
      inert={offscreen || undefined}
      className={cn(
        "fixed inset-x-0 bottom-[calc(var(--oak-consent-offset,0px)+var(--oak-compare-offset,0px))] z-[30] border-t border-border bg-surface px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 transition-transform duration-[260ms] ease-[cubic-bezier(0.3,0.9,0.3,1)] motion-reduce:transition-none",
        hiddenOnDesktop && "lg:hidden",
        offscreen && "pointer-events-none translate-y-[110%]",
        className,
      )}
    >
      {children}
    </div>
  );
}

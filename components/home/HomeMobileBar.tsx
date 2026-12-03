"use client";

import { useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { showrooms } from "@/config/locations";
import { analyticsEvents, trackEvent } from "@/lib/analytics";
import { toTelHref } from "@/lib/format/phone";
import { countAvailableStock } from "@/lib/home/inventory";

const HIDDEN_PREFIXES = ["/deal", "/reserve", "/finance-eligibility", "/valuation"];

export function HomeMobileBar() {
  const pathname = usePathname();
  const [pageBar, setPageBar] = useState(false);
  const count = countAvailableStock();
  const phone = showrooms.find((item) => item.telephone)?.telephone;
  const hiddenRoute = HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix));
  const visible = Boolean(phone) && !hiddenRoute && !pageBar;

  useLayoutEffect(() => {
    const root = document.documentElement;
    const sync = () => setPageBar(root.dataset.oakPageBar === "true");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-oak-page-bar"] });
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const bar = document.getElementById("mobile-call-bar");
    if (!visible || !bar) {
      root.style.setProperty("--oak-callbar-offset", "0px");
      return;
    }

    const apply = () => {
      const hidden = window.matchMedia("(min-width: 1024px)").matches;
      const height = hidden ? 0 : bar.offsetHeight;
      root.style.setProperty("--oak-callbar-offset", height > 0 ? `${height + 12}px` : "0px");
    };

    apply();
    const resize = new ResizeObserver(apply);
    resize.observe(bar);
    const media = window.matchMedia("(min-width: 1024px)");
    media.addEventListener("change", apply);
    return () => {
      resize.disconnect();
      media.removeEventListener("change", apply);
      root.style.setProperty("--oak-callbar-offset", "0px");
    };
  }, [visible]);

  if (!phone || !visible) {
    return null;
  }

  const stockLabel =
    count === 1 ? "1 car in stock" : count > 0 ? `${count} cars in stock` : "Cars in stock";

  return (
    <div
      id="mobile-call-bar"
      className="fixed inset-x-3 z-[35] lg:hidden bottom-[calc(0.75rem+env(safe-area-inset-bottom)+var(--oak-consent-offset,0px)+var(--oak-compare-offset,0px))]"
    >
      <div className="flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-4 shadow-[0_12px_32px_rgba(16,40,72,0.16)] ring-1 ring-[#E7EEF4]">
        <p className="min-w-0 flex-1 text-sm font-semibold text-navy">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#12805b] align-middle" />
          {stockLabel}
        </p>
        <a
          href={toTelHref(phone)}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#002852] px-5 text-sm font-semibold text-white no-underline"
          onClick={() => trackEvent(analyticsEvents.contactClicked, { channel: "call", source: "mobile_call_bar" })}
        >
          Call
        </a>
      </div>
    </div>
  );
}

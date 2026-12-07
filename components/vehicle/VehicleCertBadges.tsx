"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AaWarrantyMark } from "@/components/brand/AaWarrantyMark";
import { guaranteeCopy } from "@/lib/guarantee/copy";
import { isVehicleGuaranteeEligible } from "@/lib/guarantee/eligibility";
import type { VehicleDetail } from "@/types/vehicle-detail";

type CertBadge = {
  id: string;
  mark: string;
  title: string;
  detail: string;
  logo?: "aa";
};

export function VehicleCertBadges({ vehicle }: { vehicle: VehicleDetail }) {
  const badges: CertBadge[] = [
    isVehicleGuaranteeEligible(vehicle)
      ? {
          id: "exchange",
          mark: "14D",
          title: guaranteeCopy.badgeTitle,
          detail: guaranteeCopy.proofDetail,
        }
      : null,
    vehicle.inspection.available
      ? {
          id: "aa",
          mark: "AA",
          logo: "aa" as const,
          title: vehicle.inspection.result
            ? `AA ${vehicle.inspection.result}`
            : "AA Inspected",
          detail: vehicle.inspection.summary,
        }
      : null,
    vehicle.batteryHealth?.certificateAvailable
      ? {
          id: "aviloo",
          mark: "AV",
          title:
            vehicle.batteryHealth.stateOfHealthPercent !== undefined
              ? `Aviloo ${vehicle.batteryHealth.stateOfHealthPercent}%`
              : "Aviloo tested",
          detail:
            vehicle.batteryHealth.stateOfHealthPercent !== undefined
              ? `Battery state of health ${vehicle.batteryHealth.stateOfHealthPercent}%`
              : vehicle.batteryHealth.summary,
        }
      : null,
    {
      id: "hpi",
      mark: "HPI",
      title:
        vehicle.provenance.outstandingFinance === "clear"
          ? "HPI Clear"
          : "HPI checked",
      detail:
        vehicle.provenance.outstandingFinance === "clear"
          ? "Clear finance and write-off check"
          : "Provenance recorded — see paperwork",
    },
    {
      id: "mot",
      mark: "MOT",
      title: `MOT ${vehicle.mot.latestResult}`,
      detail: `Valid until ${vehicle.motStatus.validUntil}`,
    },
  ].filter((badge): badge is CertBadge => badge !== null);

  const [active, setActive] = useState<CertBadge | null>(null);
  const [entered, setEntered] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closing = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!active) return;
    const frame = requestAnimationFrame(() => {
      if (!closing.current) setEntered(true);
    });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSheet();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [active]);

  function openSheet(badge: CertBadge) {
    closing.current = false;
    setEntered(false);
    setActive(badge);
  }

  function closeSheet() {
    closing.current = true;
    setEntered(false);
    window.setTimeout(() => {
      if (closing.current) setActive(null);
    }, 260);
  }

  const sheet =
    mounted && active
      ? createPortal(
          <div className="fixed inset-0 z-[60]">
            <button
              type="button"
              aria-label="Close certificate"
              className={`absolute inset-0 bg-[rgba(8,20,32,0.55)] transition-opacity duration-200 motion-reduce:transition-none ${entered ? "opacity-100" : "opacity-0"}`}
              onClick={closeSheet}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-sheet-title"
              className={`absolute inset-x-0 bottom-0 mx-auto max-h-[88%] w-full max-w-lg overflow-auto rounded-t-[18px] bg-white px-4 pt-2.5 pb-[calc(1.125rem+env(safe-area-inset-bottom))] shadow-[0_-12px_32px_rgba(8,22,35,0.18)] transition-transform duration-[260ms] ease-[cubic-bezier(0.3,0.9,0.3,1)] motion-reduce:transition-none sm:inset-x-4 ${entered ? "translate-y-0" : "translate-y-full"}`}
            >
              <div className="mx-auto mb-3.5 h-1 w-[38px] rounded-full bg-[#E2E6EA]" />
              <div className="flex items-center gap-3">
                {active.logo === "aa" ? (
                  <AaWarrantyMark className="h-11 w-11" decorative />
                ) : (
                  <span
                    aria-hidden
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#002852] text-[0.7rem] font-bold tracking-wide text-white"
                  >
                    {active.mark}
                  </span>
                )}
                <h3 id="cert-sheet-title" className="text-[1.2rem] font-semibold text-ink">
                  {active.title}
                </h3>
              </div>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-[#24364A]">
                {active.detail}
              </p>
              <button
                type="button"
                className="mt-4 min-h-12 w-full rounded-[10px] bg-[#0061A2] text-[0.95rem] font-bold text-white"
                onClick={closeSheet}
              >
                Close
              </button>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <ul
        className="flex gap-2 overflow-x-auto border-b border-[#E2E6EA] py-3 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Certificates"
      >
        {badges.map((badge) => (
          <li key={badge.id} className="flex min-w-[158px] flex-1 snap-start">
            <button
              type="button"
              className="flex w-full items-center gap-2.5 rounded-[11px] bg-white px-2.5 py-2.5 text-left shadow-[inset_0_0_0_1.5px_#E2E6EA] active:bg-[#F4F7FA]"
              onClick={() => openSheet(badge)}
            >
              {badge.logo === "aa" ? (
                <AaWarrantyMark className="h-[38px] w-[38px]" decorative />
              ) : (
                <span
                  aria-hidden
                  className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-[#002852] text-[0.65rem] font-bold tracking-wide text-white"
                >
                  {badge.mark}
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.84rem] font-semibold leading-tight text-ink">
                  {badge.title}
                </span>
                <span className="mt-0.5 block truncate text-[0.72rem] leading-snug text-muted">
                  {badge.detail}
                </span>
              </span>
              <svg
                aria-hidden
                className="shrink-0 text-[#0061A2]"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
      {sheet}
    </>
  );
}

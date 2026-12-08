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
  const [playing, setPlaying] = useState(false);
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
    setPlaying(false);
    setEntered(false);
    setActive(badge);
  }

  function closeSheet() {
    closing.current = true;
    setPlaying(false);
    setEntered(false);
    window.setTimeout(() => {
      if (closing.current) setActive(null);
    }, 260);
  }

  function aaInspectionCopy() {
    const { completedOn, inspector, result } = vehicle.inspection;
    const who = inspector?.toLowerCase().includes("aa")
      ? "AA engineer"
      : (inspector ?? "AA engineer");
    const when = completedOn ? ` on ${completedOn}` : "";
    const outcome = result ? ` The result was a ${result.toLowerCase()}.` : "";
    return `An independent ${who} inspected this car${when}.${outcome} The AA do not work for us, which is the point of asking them.`;
  }

  function CertMark({ badge }: { badge: CertBadge }) {
    const aa = badge.logo === "aa";

    return (
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[8px] ${
          aa
            ? "bg-gradient-to-b from-[#ffe56a] via-[#ffcc00] to-[#e2a400] text-[#111]"
            : "bg-gradient-to-b from-[#5b8fbf] via-[#1d4e7c] to-[#002852] text-white"
        }`}
        aria-hidden
      >
        {aa ? (
          <AaWarrantyMark className="h-7 w-7" decorative framed={false} />
        ) : (
          <span className="text-[0.65rem] font-bold tracking-wide">{badge.mark}</span>
        )}
      </span>
    );
  }

  const aaSheet = active?.id === "aa";
  const videoSrc = vehicle.video?.src;

  const sheet =
    mounted && active
      ? createPortal(
          <div className="fixed inset-0 z-[60]">
            <button
              type="button"
              aria-label="Close certificate"
              className={`absolute inset-0 transition-opacity duration-200 motion-reduce:transition-none ${aaSheet ? "bg-[rgba(4,8,14,0.72)]" : "bg-[rgba(8,20,32,0.55)]"} ${entered ? "opacity-100" : "opacity-0"}`}
              onClick={closeSheet}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-sheet-title"
              className={`absolute inset-x-0 bottom-0 mx-auto max-h-[92%] w-full max-w-lg overflow-auto shadow-[0_-16px_40px_rgba(0,0,0,0.35)] transition-transform duration-[260ms] ease-[cubic-bezier(0.3,0.9,0.3,1)] motion-reduce:transition-none sm:inset-x-4 ${
                aaSheet
                  ? "rounded-t-[22px] bg-[#171C22] px-5 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-white"
                  : "rounded-t-[18px] bg-white px-4 pt-2.5 pb-[calc(1.125rem+env(safe-area-inset-bottom))]"
              } ${entered ? "translate-y-0" : "translate-y-full"}`}
            >
              <div
                className={`mx-auto mb-4 h-1 w-10 rounded-full ${aaSheet ? "bg-white/40" : "bg-[#E2E6EA]"}`}
              />
              {aaSheet ? (
                <>
                  <h3 id="cert-sheet-title" className="text-[1.35rem] font-semibold tracking-[-0.02em]">
                    AA Inspected
                  </h3>
                  <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-[18px] bg-[linear-gradient(180deg,#1B4E72_0%,#123552_48%,#0C2840_100%)]">
                    {playing && videoSrc ? (
                      <video
                        className="absolute inset-0 h-full w-full object-cover"
                        poster={vehicle.video?.poster}
                        controls
                        autoPlay
                        playsInline
                        preload="none"
                      >
                        <source src={videoSrc} type="video/mp4" />
                      </video>
                    ) : playing ? (
                      <p className="absolute inset-0 flex items-center px-6 text-center text-[0.9rem] leading-relaxed text-white/85">
                        A walkaround video is listed for this car. The player is not
                        connected in this preview.
                      </p>
                    ) : (
                      <button
                        type="button"
                        className="absolute inset-0"
                        aria-label={vehicle.video?.title ?? "Play inspection video"}
                        onClick={() => setPlaying(true)}
                      >
                        <span className="absolute top-[40%] left-1/2 grid h-[4.25rem] w-[4.25rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#7E97AD]/75 text-white">
                          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
                            <path d="M9 6.2v11.6l10-5.8L9 6.2Z" fill="currentColor" />
                          </svg>
                        </span>
                        <span className="absolute inset-x-0 bottom-[16%] text-center text-[0.68rem] font-semibold tracking-[0.22em] text-[#D5E2EC]">
                          FEATURE VIDEO
                        </span>
                      </button>
                    )}
                  </div>
                  <p className="mt-5 text-[0.98rem] leading-[1.45] text-white/95">
                    {aaInspectionCopy()}
                  </p>
                  <button
                    type="button"
                    className="mt-5 min-h-[3.25rem] w-full rounded-[14px] bg-[#3B9AE6] text-[1.05rem] font-semibold text-white"
                    onClick={closeSheet}
                  >
                    Close
                  </button>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#002852] text-[0.7rem] font-bold tracking-wide text-white"
                    >
                      {active.mark}
                    </span>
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
                </>
              )}
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <ul
        className="grid grid-cols-1 gap-2 border-b border-[#E2E6EA] py-3 lg:grid-cols-3"
        aria-label="Certificates"
      >
        {badges.map((badge) => (
          <li key={badge.id} className="min-w-0">
            <button
              type="button"
              className="flex h-full w-full items-center gap-2.5 rounded-[8px] bg-white px-2.5 py-2.5 text-left shadow-[inset_0_0_0_1.5px_#E2E6EA] active:bg-[#F4F7FA]"
              onClick={() => openSheet(badge)}
            >
              <CertMark badge={badge} />
              <span className="min-w-0 flex-1">
                <span className="block text-[0.84rem] font-semibold leading-tight text-ink">
                  {badge.title}
                </span>
                <span className="mt-0.5 block text-[0.72rem] leading-snug text-muted">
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

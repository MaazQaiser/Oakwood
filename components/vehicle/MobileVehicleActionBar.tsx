"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { IconChevron, IconPhone } from "@/components/ui/icons";
import { StickyActionBar } from "@/components/ui/StickyActionBar";
import { StartVehicleDealButton } from "@/components/deal/StartDealButton";
import { FinancialNumber } from "@/components/finance/FinancePrimitives";
import { useVehicleDeal } from "@/components/vehicle/VehicleDealProvider";
import { getUsedCarsUrl } from "@/config/routes";
import { getStockLocation } from "@/config/locations";
import { analyticsEvents, trackEvent } from "@/lib/analytics";
import { formatPounds, formatTerm } from "@/lib/format/money";
import { toTelHref } from "@/lib/format/phone";

export function MobileVehicleActionBar() {
  const {
    vehicle,
    reservable,
    monthlyPayment,
    financeType,
    term,
    displayState,
  } = useVehicleDeal();
  const location = getStockLocation(vehicle.locationSlug);
  const telephone = location?.telephone;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const panel = document.getElementById("vdp-deal-panel");
    if (!panel) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { rootMargin: "-80px 0px 0px 0px", threshold: 0 },
    );
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <StickyActionBar
      active={visible}
      offscreen={!visible}
      className="!border-0 !bg-[#0B2A45] !text-white shadow-[0_-6px_20px_rgba(8,22,35,0.22)]"
    >
      <div className="mx-auto flex max-w-[var(--oak-width-content)] items-center gap-3">
        <div className="min-w-0">
          <FinancialNumber
            value={formatPounds(monthlyPayment, { exact: true })}
            size="sm"
            className="text-[1.7rem] text-white"
          />
          <p className="truncate text-[0.72rem] text-white/70">
            {financeType === "pcp" ? "PCP" : "Hire Purchase"} · {formatTerm(term)}
            {displayState === "representative" ? "*" : ""}
          </p>
        </div>
        {telephone ? (
          <a
            href={toTelHref(telephone)}
            aria-label="Call now"
            className="ml-auto grid h-9 w-9 shrink-0 place-items-center rounded-[9px] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.34)]"
            onClick={() =>
              trackEvent(analyticsEvents.contactClicked, { channel: "call" })
            }
          >
            <IconPhone width={16} height={16} />
          </a>
        ) : (
          <span className="ml-auto" />
        )}
        {reservable ? (
          <StartVehicleDealButton
            className="h-9 shrink-0"
            variant="secondary"
            size="sm"
            label={
              <>
                Apply
                <IconChevron className="-rotate-90" width={16} height={16} />
              </>
            }
            buttonClassName="btn-compact !h-9 !max-h-9 !min-h-9 !w-auto gap-1 !rounded-[9px] !bg-white !px-3 !text-[#0B2A45]"
          />
        ) : (
          <Button
            href={getUsedCarsUrl()}
            variant="secondary"
            size="sm"
            className="btn-compact !h-9 !max-h-9 !min-h-9 !w-auto !rounded-[9px] !bg-white !px-3 !text-[#0B2A45]"
          >
            Similar cars
          </Button>
        )}
      </div>
    </StickyActionBar>
  );
}

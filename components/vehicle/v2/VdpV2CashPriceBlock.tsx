"use client";

import { Skeleton } from "@/components/ui/Loading";
import { useVehicleDeal } from "@/components/vehicle/VehicleDealProvider";
import { formatPounds } from "@/lib/format/money";

export function VdpV2CashPriceBlock() {
  const { cashPrice, displayState } = useVehicleDeal();

  return (
    <div className="mt-4 min-w-0 border-t border-[#002852]/10 pt-4">
      <p className="text-[13px] font-semibold leading-[18px] text-[#68778B]">Cash price</p>
      {displayState === "loading" ? (
        <Skeleton className="mt-1 h-9 w-40" />
      ) : (
        <p className="mt-1 text-[2rem] font-semibold leading-none tracking-[-0.02em] text-[#08264B]">
          {formatPounds(cashPrice)}
        </p>
      )}
    </div>
  );
}

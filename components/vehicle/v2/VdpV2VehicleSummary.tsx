"use client";

import { VdpV2CashPriceBlock } from "@/components/vehicle/v2/VdpV2CashPriceBlock";
import { VdpV2TitleAndSpecs } from "@/components/vehicle/v2/VdpV2TitleAndSpecs";
import { VehiclePricePositionLine } from "@/components/vehicle/VehiclePricePositionLine";
import type { VehicleDetail } from "@/types/vehicle-detail";

/** Title, specs and cash price in one card. */
export function VdpV2VehicleSummary({ vehicle }: { vehicle: VehicleDetail }) {
  return (
    <div className="min-w-0 rounded-[20px] border border-[#DCE4ED] bg-gradient-to-br from-[#F4FAFF] via-[#EEF6FD] to-[#E3F0FA] p-4 sm:p-5">
      <VdpV2TitleAndSpecs vehicle={vehicle} />
      <VdpV2CashPriceBlock />
      <div className="mt-2">
        <VehiclePricePositionLine vehicle={vehicle} />
      </div>
    </div>
  );
}

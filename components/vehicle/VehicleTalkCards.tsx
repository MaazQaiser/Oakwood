import { getStockLocation } from "@/config/locations";
import { toTelHref } from "@/lib/format/phone";
import type { VehicleDetail } from "@/types/vehicle-detail";

export function VehicleTalkCards({ vehicle }: { vehicle: VehicleDetail }) {
  const location = getStockLocation(vehicle.locationSlug);
  const telephone = location?.telephone;
  const name = location?.name ?? vehicle.locationName;

  return (
    <p className="text-caption text-muted">
      <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-success align-middle" />
      {name}
      {telephone ? (
        <>
          {" · "}
          <a href={toTelHref(telephone)} className="font-semibold text-primary">
            {telephone}
          </a>
        </>
      ) : null}
    </p>
  );
}

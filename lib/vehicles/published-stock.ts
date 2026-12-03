import { listVehicles } from "@/lib/vehicles/query";
import type { Vehicle, VehicleCategory } from "@/types/vehicle";

const UNPUBLISHED = new Set(["sold", "expired", "reserved"]);

/**
 * Cars a customer can actually find. Search, the homepage stock figures
 * and each showroom count must use this list, so they cannot drift apart.
 */
export function listPublishedStock(options?: {
  category?: VehicleCategory;
  locationSlug?: string;
}): Vehicle[] {
  const category = options?.category ?? "car";
  return listVehicles(category).filter((vehicle) => {
    if (UNPUBLISHED.has(vehicle.availability)) return false;
    if (options?.locationSlug && vehicle.locationSlug !== options.locationSlug) {
      return false;
    }
    return true;
  });
}

export function countPublishedStock(options?: {
  category?: VehicleCategory;
  locationSlug?: string;
}): number {
  return listPublishedStock(options).length;
}

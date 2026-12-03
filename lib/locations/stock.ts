import { listPublishedStock } from "@/lib/vehicles/published-stock";
import type { Vehicle } from "@/types/vehicle";

export function listLocationStock(locationSlug: string): Vehicle[] {
  return listPublishedStock({ locationSlug });
}

export function countLocationStock(locationSlug: string): number {
  return listLocationStock(locationSlug).length;
}

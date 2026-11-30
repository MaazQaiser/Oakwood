import { listVehicles } from "@/lib/vehicles/query";
import type { Vehicle, VehicleCategory } from "@/types/vehicle";

export function countAvailableStock(category: VehicleCategory = "car"): number {
  return listVehicles(category).filter(
    (vehicle) => vehicle.availability === "available",
  ).length;
}

/** Homepage proof strip and guarantee copy — live mock stock count. */
export function homeStockProofLead(category: VehicleCategory = "car"): string {
  const count = countAvailableStock(category);
  if (count <= 0) {
    return category === "van" ? "Vans in stock" : "Cars in stock";
  }
  const noun = category === "van" ? "vans" : "cars";
  return `${count} ${noun} in stock`;
}

export function homeFindCarCtaLabel(
  primaryLabel: string,
  category: VehicleCategory = "car",
): string {
  const count = countAvailableStock(category);
  if (count <= 0) {
    return primaryLabel;
  }
  const noun =
    category === "van" ? (count === 1 ? "van" : "vans") : count === 1 ? "car" : "cars";
  return `Search ${count} ${noun}`;
}

function matchesNeedCard(id: string, vehicle: Vehicle): boolean {
  const body = vehicle.bodyStyle.toLowerCase();
  if (id === "small") return body === "hatchback";
  if (id === "family") return body === "estate";
  if (id === "suv") return body === "suv";
  if (id === "automatic") return vehicle.transmission.toLowerCase() === "automatic";
  if (id === "hybrid-electric") {
    const fuel = vehicle.fuelType.toLowerCase();
    return fuel === "hybrid" || fuel === "electric";
  }
  if (id === "vans") return body === "mpv";
  return false;
}

function seatRange(vehicles: Vehicle[]): string | null {
  const seats = vehicles
    .map((vehicle) => vehicle.seats)
    .filter((value): value is number => typeof value === "number" && value > 0);
  if (seats.length === 0) return null;
  const min = Math.min(...seats);
  const max = Math.max(...seats);
  return min === max ? `${min} seats` : `${min} - ${max} seats`;
}

export function homeNeedCardStats(id: string): {
  count: number;
  seats: string | null;
  shopLabel: string;
} {
  const matches = listVehicles("car").filter(
    (vehicle) =>
      vehicle.availability === "available" && matchesNeedCard(id, vehicle),
  );
  const count = matches.length;
  const noun = count === 1 ? "car" : "cars";
  return {
    count,
    seats: seatRange(matches),
    shopLabel: `Shop ${count} ${noun}`,
  };
}
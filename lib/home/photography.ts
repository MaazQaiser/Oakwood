import type { OakwoodImageSlot } from "@/lib/media/oakwood";
import type { Vehicle } from "@/types/vehicle";
import { listVehicles } from "@/lib/vehicles/query";

/**
 * Homepage photography slots. Set `src` when authentic Oakwood photography
 * is supplied. Vehicle-related tiles bind to inventory images when present.
 */
export const HOME_SHOWROOM_IMAGES: Record<string, OakwoodImageSlot> = {
  bury: {
    label: "Bury showroom",
    intended: "Oakwood Motor Company Bury showroom",
    src: "/images/handover/handover-07-handshake.jpg",
    alt: "Oakwood Motor Company in Bury",
  },
  chorley: {
    label: "Chorley showroom",
    intended: "Oakwood Motor Company Chorley showroom",
    src: "/images/stock/dealership-02.jpg",
    alt: "A used car from Oakwood stock",
  },
};

const HOME_NEED_SRC: Record<string, string> = {
  small: "/images/shop-by-need/side-hatchback.jpg",
  family: "/images/shop-by-need/side-estate.jpg",
  suv: "/images/shop-by-need/side-suv.jpg",
  automatic: "/images/shop-by-need/side-saloon.jpg",
  "hybrid-electric": "/images/shop-by-need/side-electric.jpg",
  "low-mileage": "/images/shop-by-need/side-hatchback.jpg",
  vans: "/images/shop-by-need/side-mpv.jpg",
};

export const HOME_NEED_IMAGES: Record<string, OakwoodImageSlot> = {
  small: {
    label: "Hatchback",
    intended: "A white hatchback",
  },
  family: {
    label: "Estate",
    intended: "A white estate",
  },
  suv: {
    label: "SUVs",
    intended: "A white SUV",
  },
  automatic: {
    label: "Automatic cars",
    intended: "A white saloon",
  },
  "hybrid-electric": {
    label: "Hybrid and electric",
    intended: "A white electric car",
  },
  "low-mileage": {
    label: "Low mileage",
    intended: "A white hatchback",
  },
  vans: {
    label: "MPV",
    intended: "A white MPV",
  },
};

export const HOME_FINANCE_IMAGES = {
  warranty: {
    label: "Prepared vehicle",
    intended: "Oakwood prepared used car with AA warranty",
  },
  customer: {
    label: "Customer handover",
    intended: "Oakwood customer at Bury or Chorley",
    src: "/images/handover/handover-07-handshake.jpg",
    alt: "A customer collecting a car outside Oakwood Motor Company",
  },
} as const satisfies Record<string, OakwoodImageSlot>;

export const HOME_REVIEW_IMAGES = {
  "driving-away": {
    label: "Driving away",
    intended: "Oakwood customer driving away from Bury",
    src: "/images/handover/handover-07-handshake.jpg",
    alt: "A customer collecting a car outside Oakwood Motor Company",
  },
  "showroom-handover": {
    label: "Showroom handover",
    intended: "Oakwood customer handover at Bury",
    src: "/images/handover/handover-07-handshake.jpg",
    alt: "A customer collecting a car outside Oakwood Motor Company",
  },
} as const satisfies Record<string, OakwoodImageSlot>;

function withVehicleImage(
  slot: OakwoodImageSlot,
  vehicle?: Vehicle,
): OakwoodImageSlot {
  if (!vehicle?.image) return slot;
  return {
    ...slot,
    src: vehicle.image,
    alt: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
  };
}

export function showroomPhotography(slug: string): OakwoodImageSlot {
  return (
    HOME_SHOWROOM_IMAGES[slug] ?? {
      label: "Showroom",
      intended: "Oakwood showroom photography",
    }
  );
}

export function needPhotography(id: string): OakwoodImageSlot {
  const slot =
    HOME_NEED_IMAGES[id] ?? {
      label: "Oakwood stock",
      intended: "Oakwood vehicle photography",
    };

  return {
    ...slot,
    src: HOME_NEED_SRC[id] ?? HOME_NEED_SRC.small,
    alt: slot.intended,
  };
}

export function financeWarrantyPhotography(): OakwoodImageSlot {
  const vehicle = listVehicles("car").find(
    (item) => item.availability === "available",
  );
  return withVehicleImage(HOME_FINANCE_IMAGES.warranty, vehicle);
}

export function representativeExamplePhotography(
  vehicle?: Vehicle,
): OakwoodImageSlot {
  const title = vehicle
    ? `${vehicle.year} ${vehicle.make} ${vehicle.model}`
    : "Representative example";

  return {
    label: title,
    intended: `Oakwood photography of this ${title}`,
    src: vehicle?.image,
    alt: title,
  };
}

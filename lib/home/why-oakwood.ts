import { showrooms } from "@/config/locations";
import { routes, trustRoutes } from "@/config/routes";
import {
  HOME_WARRANTY_AA_UPGRADE,
  HOME_WARRANTY_INCLUDED,
} from "@/lib/home/copy";
import { CMS_TRUST_NOTICE, preparationCopy } from "@/lib/trust/content";
import { YEARS_TRADING_CLAIM } from "@/lib/trust/record";

export interface WhyOakwoodImageSlot {
  id: "preparation" | "workshop" | "showrooms" | "technicians";
  label: string;
  intended: string;
  src?: string;
  alt?: string;
}

export interface WhyOakwoodTechnician {
  name?: string;
  qualifications?: string;
  yearsOfService?: string;
  photoSrc?: string;
}

export const WHY_OAKWOOD_HEADING = "Why people buy here";

export const WHY_OAKWOOD_INTRO_LEAD =
  `${YEARS_TRADING_CLAIM} of selling used cars from Bury and Chorley.`;

export const WHY_OAKWOOD_INTRO_BODY =
  "AA inspection, warranty, our own workshop and interest free credit, on the cars we sell.";

export const WHY_OAKWOOD_INTRO_CLOSE = "Open seven days.";

export const WHY_OAKWOOD_PREVIEW_ELIGIBILITY =
  "Preview eligibility is simulated — no live credit check yet.";

export const WHY_OAKWOOD_CMS_NOTICE = CMS_TRUST_NOTICE;

/** Published on the homepage proof strip. Not a cars-handed-over figure. */
export const WHY_OAKWOOD_CARS = "Cars in stock";

export const WHY_OAKWOOD_AA_INSPECTED = "Every car AA inspected";

export const WHY_OAKWOOD_AA_POINTS = "Over 130-point AA inspection";

export const WHY_OAKWOOD_AA_NOTE =
  "The inspection certificate is listed on each vehicle page, not as a homepage summary.";

export const WHY_OAKWOOD_WARRANTY = HOME_WARRANTY_INCLUDED;

export const WHY_OAKWOOD_WARRANTY_COPY = HOME_WARRANTY_AA_UPGRADE;

export const WHY_OAKWOOD_PREPARATION_HEADING = "In-house vehicle preparation";

export const WHY_OAKWOOD_PREPARATION = preparationCopy.description;

export const WHY_OAKWOOD_WORKSHOP = "Own workshop";

export const WHY_OAKWOOD_SHOWROOMS = showrooms.map((showroom) => ({
  name: showroom.name,
  slug: showroom.slug,
}));

export const WHY_OAKWOOD_ESTABLISHED_YEAR: string | undefined = undefined;

export const WHY_OAKWOOD_CARS_HANDED_OVER: string | undefined = undefined;

export const WHY_OAKWOOD_TECHNICIANS: WhyOakwoodTechnician[] = [];

export const WHY_OAKWOOD_IMAGES: WhyOakwoodImageSlot[] = [
  {
    id: "preparation",
    label: "Preparation centre",
    intended: "Oakwood in-house vehicle preparation",
    src: "/images/stock/family.jpg",
    alt: "A prepared used car ready for handover",
  },
  {
    id: "workshop",
    label: "Workshop",
    intended: "Oakwood's own workshop",
    src: "/images/handover/handover-07-handshake.jpg",
    alt: "Oakwood Motor Company service department in Bury",
  },
  {
    id: "showrooms",
    label: "Showrooms",
    intended: "Oakwood Bury and Chorley",
    src: "/images/handover/handover-07-handshake.jpg",
    alt: "Oakwood Motor Company in Bury",
  },
  {
    id: "technicians",
    label: "Technicians",
    intended: "Oakwood technicians and workshop staff",
    src: "/images/handover/handover-07-handshake.jpg",
    alt: "A customer collecting a car outside Oakwood Motor Company",
  },
];

export const WHY_OAKWOOD_LINKS = {
  aaStandards: trustRoutes.aaStandards,
  warranty: routes.warranty,
  garage: trustRoutes.ourGarage,
  locations: routes.locations,
} as const;

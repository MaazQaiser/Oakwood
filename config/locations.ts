import type { Location } from "@/types/vehicle";
import type { ShowroomProfile } from "@/types/locations";

/**
 * Google Business Profile, character for character.
 * Bury: "Oakwood Motor Company | Used Cars Bury", 26 Whitelegge St, Bury BL8 1SW, 0161 762 1000.
 * Chorley: "Oakwood Motor Company Chorley", Railway Rd, Adlington, Chorley PR6 9RG, 01257 826 530.
 */
export const googleBusinessProfiles = {
  bury: {
    name: "Oakwood Motor Company | Used Cars Bury",
    street: "26 Whitelegge St",
    address: "26 Whitelegge St, Bury BL8 1SW",
    telephone: "0161 762 1000",
  },
  chorley: {
    name: "Oakwood Motor Company Chorley",
    street: "Railway Rd",
    address: "Railway Rd, Adlington, Chorley PR6 9RG",
    telephone: "01257 826 530",
  },
} as const;

export function getGoogleBusinessProfile(slug: string) {
  if (slug === "bury" || slug === "chorley") {
    return googleBusinessProfiles[slug];
  }
  return undefined;
}

export const showrooms: Location[] = [
  {
    slug: "bury",
    name: "Bury",
    region: "Greater Manchester",
    regionSlug: "greater-manchester",
    postcode: "BL8 1SW",
    telephone: googleBusinessProfiles.bury.telephone,
    isShowroom: true,
  },
  {
    slug: "chorley",
    name: "Chorley",
    region: "Lancashire",
    regionSlug: "lancashire",
    postcode: "PR6 9RG",
    telephone: googleBusinessProfiles.chorley.telephone,
    isShowroom: true,
  },
];

export const stockLocations: Location[] = [...showrooms];

function profileFor(slug: string, extras: Omit<ShowroomProfile, keyof Location>): ShowroomProfile {
  const location = showrooms.find((item) => item.slug === slug);
  if (!location) {
    throw new Error(`Showroom ${slug} is missing from location config.`);
  }
  return { ...location, ...extras };
}

const SHOWROOM_SERVICES: ShowroomProfile["services"] = [
  "used-cars",
  "finance",
  "part-exchange",
  "servicing",
  "mot",
  "warranty",
];

const STANDARD_OPENING_HOURS: ShowroomProfile["openingHours"] = [
  { department: "sales", days: "Monday to Saturday", hours: "09:00 – 18:00" },
  { department: "sales", days: "Sunday", hours: "10:00 – 17:00" },
  {
    department: "aftersales",
    days: "Monday to Saturday",
    hours: "09:00 – 18:00",
  },
  { department: "aftersales", days: "Sunday", hours: "10:00 – 17:00" },
];

export const showroomProfiles: ShowroomProfile[] = [
  profileFor("bury", {
    h1: googleBusinessProfiles.bury.name,
    eyebrow: "Bury showroom",
    descriptor:
      `Used cars in Bury, Greater Manchester. Visit us at ${googleBusinessProfiles.bury.address} or browse the cars available here.`,
    metaTitle: googleBusinessProfiles.bury.name,
    metaDescription:
      `Visit ${googleBusinessProfiles.bury.name} at ${googleBusinessProfiles.bury.address}. Browse used cars, check finance eligibility, and book servicing.`,
    services: SHOWROOM_SERVICES,
    openingHours: STANDARD_OPENING_HOURS,
    exceptions: [
      {
        label: "Bank holidays",
        note: "Hours may vary — call the showroom to confirm.",
      },
    ],
    hoursStatus: "published",
  }),
  profileFor("chorley", {
    h1: googleBusinessProfiles.chorley.name,
    eyebrow: "Chorley showroom",
    descriptor:
      `Used car sales at ${googleBusinessProfiles.chorley.address}. Visit Oakwood in Lancashire or browse the cars available at this location.`,
    metaTitle: googleBusinessProfiles.chorley.name,
    metaDescription:
      `Visit ${googleBusinessProfiles.chorley.name} at ${googleBusinessProfiles.chorley.address}. Browse stock, check finance, and book aftersales in Lancashire.`,
    services: SHOWROOM_SERVICES,
    openingHours: STANDARD_OPENING_HOURS,
    exceptions: [
      {
        label: "Bank holidays",
        note: "Hours may vary — call the showroom to confirm.",
      },
    ],
    hoursStatus: "published",
  }),
];

export function getShowroom(slug: string): Location | undefined {
  return showrooms.find((location) => location.slug === slug);
}

export function getShowroomProfile(slug: string): ShowroomProfile | undefined {
  return showroomProfiles.find((location) => location.slug === slug);
}

export function getStockLocation(slug: string): Location | undefined {
  return stockLocations.find((location) => location.slug === slug);
}

export function formatShowroomAddress(location: Location): string {
  return (
    getGoogleBusinessProfile(location.slug)?.address ??
    [location.postcode, location.region].filter(Boolean).join(", ")
  );
}

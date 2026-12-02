import { COMPARE_MAX } from "@/lib/compare/copy";
import type { FinanceIntentSlug } from "@/types/finance";
import type { Vehicle } from "@/types/vehicle";

export type StockCategory = "cars" | "vans";

export type DealStep =
  | "part-exchange"
  | "budget"
  | "decision"
  | "cover"
  | "quote"
  | "reserve";

/** @deprecated Legacy step names kept for redirect maps only. */
export type LegacyDealStep =
  | "configure"
  | "products"
  | "application"
  | "confirmation";

export type ReservationStep =
  | "reserve"
  | "payment"
  | "success"
  | "failed"
  | "manage";

export type EligibilityStep = "start" | "questions" | "result" | "resume";

export type LocationUrlVariant = "canonical" | "legacy";

export interface PendingRoute {
  key: string;
  label: string;
  url: null;
  status: "url-unconfirmed";
  notes: string;
}

function slugify(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, "-");
}

function stockBase(category: StockCategory = "cars"): "/used-cars" | "/used-vans" {
  return category === "vans" ? "/used-vans" : "/used-cars";
}

export const routes = {
  home: "/",

  usedCars: "/used-cars",
  usedVans: "/used-vans",
  savedCars: "/saved-cars",
  search: "/search",

  locations: "/locations",
  locationLegacy: "/location",

  blog: "/blog",

  finance: "/finance.php",
  financeCalculator: "/finance.php/calculator",
  interestFree: "/finance.php/interest-free",
  negativeEquity: "/finance.php/negative-equity",

  eligibility: "/finance-eligibility",
  eligibilityQuestions: "/finance-eligibility/questions",
  eligibilityResult: "/finance-eligibility/result",
  eligibilityResume: "/finance-eligibility/resume",
  /** Capture an existing personal loan offer for sales to try to beat. */
  beatLoanOffer: "/beat-my-offer",

  deal: "/deal",
  dealResume: "/deal/resume",
  reserve: "/reserve",

  sellMyCar: "/sell-my-car",
  partExchange: "/partex.php",
  valuation: "/valuation",
  /** VDP entry hands registration and mileage here. Later prompts own the questions. */
  valuationStart: "/valuation/start",
  valuationResult: "/valuation/result",

  aftersales: "/aftersales",
  service: "/service",
  servicing: "/service",
  servicingPlans: "/servicing/plans",
  servicingAudi: "/servicing-audi.php",
  mot: "/mot",
  warranty: "/warranty",
  warrantyClaims: "/warranty-claims",
  booking: "/booking",
  protection: "/protection",

  about: "/about.php",
  ourGarage: "/our-garage.php",
  ourOnlineReviews: "/our-online-reviews.php",
  aaStandards: "/aa-standards.php",
  howItWorks: "/how-it-works",
  whatToExpect: "/what-to-expect",
  deliveryAndCollection: "/delivery-and-collection",
  contact: "/contact",
  help: "/help",
  faq: "/faq",
  complaints: "/complaints",
  problemWithYourCar: "/problem-with-your-car",
  electricCars: "/electric-cars",
  thirtyDayGuarantee: "/14-day-exchange",
  thirtyDayGuaranteeRequest: "/14-day-exchange/request",
  guaranteeRequests: "/guarantee-requests",
  pricePromise: "/price-promise",
  careers: "/careers",
  offers: "/offers",
  priceDrops: "/used-cars/price-drops",
  usedCarsAutomatic: "/used-cars/automatic",
  cheapToRun: "/used-cars/cheap-to-run",

  getAQuote: "/get-a-quote.php",
  bookingEnquiry: "/booking_enquiry.php",
  compare: "/compare.php",
  referAFriend: "/refer-a-friend.php",

  termsOfUse: "/terms-of-use.php",
  privacyPolicy: "/privacy-policy.php",
  cookiePolicy: "/cookie-policy.php",
  distanceSelling: "/distance-selling.php",
  statusDisclosure: "/status-disclosure.php",
  complaintProcedure: "/complaint-procedure.php",

  legal: "/legal",
  accessibility: "/accessibility",
  vehiclePurchaseTerms: "/legal/vehicle-purchase",
  reservationTerms: "/legal/reservation",
  cancellationRefund: "/legal/cancellation-refund",
  deliveryTerms: "/legal/delivery",
  thirtyDayGuaranteeTerms: "/legal/14-day-exchange",

  designSystem: "/design-system",
} as const;

export type ConfirmedRoute = (typeof routes)[keyof typeof routes];

/**
 * SellCarInstant handoff. Final landing page and UTMs pending Appifest confirmation.
 * Do not invent a live destination — keep this config-driven.
 */
export const sciConfig = {
  baseUrl: "https://www.sellcarinstant.com/",
  utmSource: "oakwood",
  utmMedium: "website",
  utmCampaign: "sell-my-car",
  pending: true as const,
  notes:
    "SCI is live. Confirm the landing page and that UTMs carry across so Oakwood gets credit for the lead.",
} as const;

export function getSciUrl(options?: {
  utmContent?: string;
}): string {
  const params = new URLSearchParams({
    utm_source: sciConfig.utmSource,
    utm_medium: sciConfig.utmMedium,
    utm_campaign: sciConfig.utmCampaign,
  });
  if (options?.utmContent) {
    params.set("utm_content", options.utmContent);
  }
  return `${sciConfig.baseUrl}?${params.toString()}`;
}

export const pendingRoutes = {
  preparationStandards: {
    key: "preparation-standards",
    label: "Preparation standards",
    url: null,
    status: "url-unconfirmed",
    notes:
      "Trust/process page. SEO URL not confirmed. Live content is on /our-garage.php.",
  },
} as const satisfies Record<string, PendingRoute>;

export const MONTHLY_BUDGET_BANDS = [
  "under-200",
  "under-300",
  "under-400",
  "under-500",
  "over-500",
] as const;

export type MonthlyBudgetBand = (typeof MONTHLY_BUDGET_BANDS)[number];

export const CASH_BUDGET_BANDS = [
  "under-7500",
  "under-10000",
  "under-15000",
  "under-20000",
  "over-20000",
] as const;

export type CashBudgetBand = (typeof CASH_BUDGET_BANDS)[number];

/** Reserved make-segment slugs that must never collide with brand pages. */
export const USED_CARS_RESERVED_SEGMENTS = [
  "monthly",
  "body",
  "fuel",
  "automatic",
  "cheap-to-run",
  "price-drops",
  "price",
  "location",
  "showroom",
] as const;

export function getMonthlyBudgetUrl(band: MonthlyBudgetBand | string): string {
  return `${routes.usedCars}/monthly/${slugify(band)}`;
}

export function getCashBudgetUrl(band: CashBudgetBand | string): string {
  return `${routes.usedCars}/${slugify(band)}`;
}

export function getBodyTypeUrl(type: string): string {
  return `${routes.usedCars}/body/${slugify(type)}`;
}

export function getFuelTypeUrl(fuel: string): string {
  return `${routes.usedCars}/fuel/${slugify(fuel)}`;
}

export function getOfferUrl(slug: string): string {
  return `${routes.offers}/${slugify(slug)}`;
}

export function getShowroomStockUrl(location: string): string {
  return getLocationStockUrl(location);
}

export function getUsedCarsUrl(): string {
  return routes.usedCars;
}

export function getUsedVansUrl(): string {
  return routes.usedVans;
}

export function getSearchUrl(
  params?: Record<string, string | number | undefined>,
): string {
  if (!params) {
    return routes.search;
  }

  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === "") {
      return;
    }

    searchParams.set(key, String(value));
  });

  const query = searchParams.toString();
  return query ? `${routes.search}?${query}` : routes.search;
}

/** Eligible 14 Day Exchange cars at the Bury and Chorley showrooms. */
export function getPromiseStockUrl(): string {
  return getSearchUrl({ promise: "1", location: "bury,chorley" });
}

export function getMakeUrl(
  make: string,
  category: StockCategory = "cars",
): string {
  return `${stockBase(category)}/${slugify(make)}`;
}

export function getModelUrl(
  make: string,
  model: string,
  category: StockCategory = "cars",
): string {
  return `${stockBase(category)}/${slugify(make)}/${slugify(model)}`;
}

export function getLocationUrl(
  location: string,
  variant: LocationUrlVariant = "canonical",
): string {
  const slug = slugify(location);
  return variant === "legacy"
    ? `${routes.locationLegacy}/${slug}`
    : `${routes.locations}/${slug}`;
}

export function getLegacyLocationUrl(location: string): string {
  return getLocationUrl(location, "legacy");
}

export function getLocationStockUrl(location: string): string {
  return `${routes.usedCars}/location/${slugify(location)}`;
}

export function getLocationMakeUrl(location: string, make: string): string {
  return `${getLocationStockUrl(location)}/${slugify(make)}`;
}

export function getLocationModelUrl(
  location: string,
  make: string,
  model: string,
): string {
  return `${getLocationMakeUrl(location, make)}/${slugify(model)}`;
}

export function getVehicleUrl(
  vehicle: Pick<Vehicle, "slug"> | string,
): string {
  if (typeof vehicle === "string") {
    return vehicle.startsWith("/") ? vehicle : `/${vehicle}`;
  }

  return `/${vehicle.slug}`;
}

export function parseCompareIds(
  raw?: string | string[] | null,
): string[] {
  const value = Array.isArray(raw) ? raw.join(",") : (raw ?? "");
  const seen = new Set<string>();
  const ids: string[] = [];
  for (const part of value.split(",")) {
    const id = decodeURIComponent(part.trim());
    if (!id || seen.has(id)) {
      continue;
    }
    seen.add(id);
    ids.push(id);
    if (ids.length === COMPARE_MAX) {
      break;
    }
  }
  return ids;
}

export function getCompareUrl(stockIds?: string[]): string {
  const ids = parseCompareIds(stockIds?.join(",") ?? "");
  if (ids.length === 0) {
    return routes.compare;
  }
  return `${routes.compare}?ids=${ids.map(encodeURIComponent).join(",")}`;
}

export function getFinanceIntentUrl(intent: FinanceIntentSlug | string): string {
  if (intent === "0-percent") {
    return routes.interestFree;
  }
  return `${routes.finance}/${slugify(intent)}`;
}

export function getInterestFreeUrl(): string {
  return routes.interestFree;
}

export function getFinanceCalculatorUrl(options?: { stockId?: string }): string {
  if (!options?.stockId) {
    return routes.financeCalculator;
  }

  const searchParams = new URLSearchParams({ vehicle: options.stockId });
  return `${routes.financeCalculator}?${searchParams.toString()}`;
}

export function getContactUrl(options?: {
  stockId?: string;
  topic?: string;
}): string {
  if (!options?.stockId && !options?.topic) {
    return routes.contact;
  }

  const searchParams = new URLSearchParams();
  if (options.stockId) {
    searchParams.set("vehicle", options.stockId);
  }
  if (options.topic) {
    searchParams.set("topic", options.topic);
  }

  return `${routes.contact}?${searchParams.toString()}`;
}

export function getFaqUrl(questionId?: string): string {
  return questionId ? `${routes.help}#${questionId}` : routes.help;
}

export function getLegalUrl(section?: string): string {
  return section ? `${routes.legal}#${section}` : routes.legal;
}

export function getEligibilityUrl(step: EligibilityStep = "start"): string {
  switch (step) {
    case "questions":
      return routes.eligibilityQuestions;
    case "result":
      return routes.eligibilityResult;
    case "resume":
      return routes.eligibilityResume;
    default:
      return routes.eligibility;
  }
}

export function getDealUrl(
  dealId: string,
  step: DealStep = "part-exchange",
): string {
  const base = `${routes.deal}/${dealId}`;

  switch (step) {
    case "budget":
      return `${base}/budget`;
    case "decision":
      return `${base}/decision`;
    case "cover":
      return `${base}/cover`;
    case "quote":
      return `${base}/quote`;
    case "reserve":
      return `${base}/reserve`;
    case "part-exchange":
    default:
      return `${base}/part-exchange`;
  }
}

/** Embedded finance application — outside the four primary wizard steps. */
export function getDealApplicationUrl(dealId: string): string {
  return `${routes.deal}/${dealId}/application`;
}

export function getDealShareUrl(token: string): string {
  return `${routes.deal}/share/${token}`;
}

export function getDealResumeUrl(token?: string): string {
  const base = routes.dealResume;
  // Spec pattern: /deal/resume/{token} (query ?token= still supported by the page).
  return token ? `${base}/${encodeURIComponent(token)}` : base;
}

export function getReserveUrl(
  vehicleId: string,
  step: ReservationStep = "reserve",
): string {
  const base = `${routes.reserve}/${vehicleId}`;

  switch (step) {
    case "payment":
      return `${base}/payment`;
    case "success":
      return `${base}/success`;
    case "failed":
      return `${base}/failed`;
    case "manage":
      return `${base}/manage`;
    default:
      return base;
  }
}

export function getBlogPostUrl(slug: string): string {
  return `${routes.blog}/${slugify(slug)}`;
}

export function getBlogTopicUrl(topic?: string): string {
  if (!topic) {
    return routes.blog;
  }

  return `${routes.blog}?topic=${encodeURIComponent(topic)}`;
}

export function getValuationUrl(result = false): string {
  return result ? routes.valuationResult : routes.valuation;
}

/** Prepared registration and mileage for the next valuation step. No price is calculated. */
export function getVdpValuationStartUrl(input: {
  registration: string;
  mileage: number;
  stockId: string;
}): string {
  const params = new URLSearchParams({
    registration: input.registration,
    mileage: String(input.mileage),
    stock: input.stockId,
  });
  return `${routes.valuationStart}?${params.toString()}`;
}

export type AftersalesBookingType = "service" | "mot" | "diagnostic";

export type AftersalesBookingSource =
  | "aftersales"
  | "service"
  | "mot"
  | "vdp"
  | "px"
  | "deal"
  | "enquiry";

export function getBookingUrl(options?: {
  type?: AftersalesBookingType;
  source?: AftersalesBookingSource;
  location?: string;
}): string {
  if (!options) {
    return routes.booking;
  }

  const searchParams = new URLSearchParams();
  if (options.type) {
    searchParams.set("type", options.type);
  }
  if (options.source) {
    searchParams.set("source", options.source);
  }
  if (options.location) {
    searchParams.set("location", options.location);
  }

  const query = searchParams.toString();
  return query ? `${routes.booking}?${query}` : routes.booking;
}

export function getBookingListUrl(): string {
  return `${routes.service}#your-bookings`;
}

export function getDeliveryAndCollectionUrl(options?: {
  context?: "move-car";
  stockId?: string;
  from?: string;
  to?: string;
}): string {
  if (!options) {
    return routes.deliveryAndCollection;
  }

  const searchParams = new URLSearchParams();
  if (options.context) {
    searchParams.set("context", options.context);
  }
  if (options.stockId) {
    searchParams.set("stock", options.stockId);
  }
  if (options.from) {
    searchParams.set("from", options.from);
  }
  if (options.to) {
    searchParams.set("to", options.to);
  }

  const query = searchParams.toString();
  return query ? `${routes.deliveryAndCollection}?${query}` : routes.deliveryAndCollection;
}

export const legalRoutes = {
  hub: routes.legal,
  termsOfUse: routes.termsOfUse,
  privacyPolicy: routes.privacyPolicy,
  cookiePolicy: routes.cookiePolicy,
  distanceSelling: routes.distanceSelling,
  statusDisclosure: routes.statusDisclosure,
  complaintProcedure: routes.complaintProcedure,
  vehiclePurchaseTerms: routes.vehiclePurchaseTerms,
  reservationTerms: routes.reservationTerms,
  cancellationRefund: routes.cancellationRefund,
  deliveryTerms: routes.deliveryTerms,
  accessibility: routes.accessibility,
} as const;

export const trustRoutes = {
  about: routes.about,
  ourGarage: routes.ourGarage,
  ourOnlineReviews: routes.ourOnlineReviews,
  aaStandards: routes.aaStandards,
  howItWorks: routes.howItWorks,
  whatToExpect: routes.whatToExpect,
  deliveryAndCollection: routes.deliveryAndCollection,
} as const;

export const supportRoutes = {
  contact: routes.contact,
  faq: routes.help,
  help: routes.help,
  complaints: routes.problemWithYourCar,
  problemWithYourCar: routes.problemWithYourCar,
  complaintProcedure: routes.complaintProcedure,
  getAQuote: routes.getAQuote,
  bookingEnquiry: routes.bookingEnquiry,
} as const;

export const aftersalesRoutes = {
  hub: routes.aftersales,
  service: routes.service,
  servicingAudi: routes.servicingAudi,
  mot: routes.mot,
  warranty: routes.warranty,
  warrantyClaims: routes.warrantyClaims,
  booking: routes.booking,
  bookingEnquiry: routes.bookingEnquiry,
} as const;

import { googleBusinessProfiles } from "@/config/locations";
import { routes } from "@/config/routes";
import { guaranteeCopy } from "@/lib/guarantee/copy";

export type HelpTopicId =
  | "all"
  | "buying"
  | "finance"
  | "partex"
  | "reservations"
  | "delivery"
  | "servicing"
  | "warranty"
  | "guarantee"
  | "contact";

export interface HelpTopicLink {
  label: string;
  href: string;
}

export interface HelpTopic {
  id: HelpTopicId;
  name: string;
  blurb: string;
  serviceLinks?: HelpTopicLink[];
}

export interface HelpFaqLink {
  label: string;
  href: string;
  verified: boolean;
}

export interface HelpFaq {
  id: string;
  topicId: Exclude<HelpTopicId, "all">;
  group?: string;
  question: string;
  answer: string;
  link?: HelpFaqLink;
  needsConfirm?: boolean;
}

export interface HelpContactCard {
  id: string;
  title: string;
  body?: string;
  cta?: { label: string; href: string };
  featured?: boolean;
  branches?: Array<{ name: string; phone: string; telHref: string; hours: string }>;
}

export const HELP_TOPICS: HelpTopic[] = [
  { id: "all", name: "All topics", blurb: "Every question in one place. Pick a topic to narrow it down." },
  {
    id: "buying",
    name: "Buying a car",
    blurb: "How Oakwood's finance-first buying journey works.",
    serviceLinks: [{ label: "How it works", href: routes.howItWorks }],
  },
  {
    id: "finance",
    name: "Finance",
    blurb: "Eligibility, the calculator, HP and PCP, deposits and credit history.",
    serviceLinks: [{ label: "Check my rate", href: routes.eligibility }],
  },
  {
    id: "partex",
    name: "Part exchange",
    blurb: "Valuing your car and putting it towards your deposit.",
    serviceLinks: [
      {
        label:
          "Choose your part-exchange car and see its value factored into your new car deal in real time.",
        href: routes.search,
      },
    ],
  },
  {
    id: "reservations",
    name: "Reservations",
    blurb: "£49 card authorisation, 5-day hold, and how to cancel.",
    serviceLinks: [
      { label: "Reservation terms", href: routes.reservationTerms },
      { label: "Help and support", href: routes.help },
    ],
  },
  {
    id: "delivery",
    name: "Delivery and collection",
    blurb: "Getting your car from Bury or Chorley, or delivered.",
    serviceLinks: [
      { label: "Delivery and collection", href: routes.deliveryAndCollection },
      { label: "Distance selling information", href: routes.distanceSelling },
    ],
  },
  {
    id: "servicing",
    name: "Servicing and MOT",
    blurb: "Booking a service or MOT at Bury or Chorley.",
    serviceLinks: [{ label: "Book a service or MOT", href: routes.booking }],
  },
  {
    id: "warranty",
    name: "Warranty",
    blurb: "Your 6-month warranty and how to make a claim.",
    serviceLinks: [
      {
        label: "Report a problem with your car",
        href: routes.problemWithYourCar,
      },
    ],
  },
  {
    id: "guarantee",
    name: "14 Day Exchange Promise",
    blurb: guaranteeCopy.subheadline,
    serviceLinks: [
      { label: "14 Day Exchange Promise", href: routes.thirtyDayGuarantee },
      { label: "Request form", href: routes.thirtyDayGuaranteeRequest },
      { label: "Full terms", href: routes.thirtyDayGuaranteeTerms },
    ],
  },
  {
    id: "contact",
    name: "Contact and complaints",
    blurb: "Reaching the team, opening hours and raising a complaint.",
    serviceLinks: [{ label: "Contact Oakwood", href: routes.contact }],
  },
];

export const HELP_POPULAR_IDS = ["elig-credit", "res-99", "mot-book"] as const;

export const HELP_FAQS: HelpFaq[] = [
  {
    id: "buy-how",
    topicId: "buying",
    question: "How does buying a car from Oakwood work?",
    answer: "Start with your budget, not the car. Check your finance eligibility, find a car that fits, build your deal, add a part exchange if you have one, reserve the car, complete your purchase, then collect it or have it delivered.",
    link: { label: "See how it works", href: "/how-it-works", verified: false },
  },
  {
    id: "need-account",
    topicId: "buying",
    question: "Do I need an account?",
    answer:
      "No account is needed to check finance eligibility, browse cars, reserve online or send us a message.",
    link: { label: "Check my rate", href: routes.eligibility, verified: true },
  },
  {
    id: "buy-account",
    topicId: "buying",
    question: "Do I need an account to check finance or send a message?",
    answer: "No. You don't need an account to check your finance eligibility or to send us a message.",
    link: { label: "Check my rate", href: "/finance-eligibility", verified: true },
  },
  {
    id: "buy-vehicle",
    topicId: "buying",
    question: "What information is on a vehicle page?",
    answer: "Each vehicle page shows the monthly and cash price, specification, location, MOT, provenance notes and the preparation work recorded for that car.",
    link: { label: "Browse used cars", href: "/used-cars", verified: false },
  },
  {
    id: "view-a-car",
    topicId: "buying",
    question: "Where can I view a car?",
    answer:
      `Cars are at ${googleBusinessProfiles.bury.name}, ${googleBusinessProfiles.bury.address}, and ${googleBusinessProfiles.chorley.name}, ${googleBusinessProfiles.chorley.address}. Each vehicle page shows which showroom has the car.`,
    link: { label: "Find a showroom", href: routes.locations, verified: false },
  },
  {
    id: "buy-where",
    topicId: "buying",
    question: "Where can I see the cars?",
    answer: `Our cars are at ${googleBusinessProfiles.bury.name}, ${googleBusinessProfiles.bury.address}, and ${googleBusinessProfiles.chorley.name}, ${googleBusinessProfiles.chorley.address}. Each vehicle page shows which showroom the car is at.`,
    link: { label: "Find a showroom", href: "/locations", verified: false },
  },
  {
    id: "credit-score",
    topicId: "finance",
    group: "Checking eligibility",
    question: "Does checking my eligibility affect my credit score?",
    answer:
      "No. Checking eligibility uses a soft search, which doesn't affect your credit file. A full finance application, with a harder search, only happens later, when you build a deal on a specific car.",
    link: { label: "Check my rate", href: routes.eligibility, verified: true },
    needsConfirm: true,
  },
  {
    id: "elig-credit",
    topicId: "finance",
    group: "Checking eligibility",
    question: "Does checking my eligibility affect my credit score?",
    answer: "No. Checking eligibility uses a soft search, which doesn't affect your credit file. A full finance application, with a harder search, only happens later, when you build a deal on a specific car.",
    link: { label: "Check my rate", href: "/finance-eligibility", verified: true },
    needsConfirm: true,
  },
  {
    id: "elig-app",
    topicId: "finance",
    group: "Checking eligibility",
    question: "Is checking eligibility a finance application?",
    answer: "No. Eligibility is a soft search. The regulated application happens later, when you build a deal on a specific vehicle.",
    link: { label: "Car finance explained", href: "/finance.php", verified: false },
  },
  {
    id: "elig-profile",
    topicId: "finance",
    group: "Checking eligibility",
    question: "What is a finance profile?",
    answer: "If your eligibility check is successful, you get a personalised finance profile to use while you browse. Monthly figures are still illustrations; final terms are confirmed in a full application.",
    link: { label: "Car finance explained", href: "/finance.php", verified: false },
  },
  {
    id: "elig-calc",
    topicId: "finance",
    group: "Checking eligibility",
    question: "Can I use the finance calculator without checking eligibility?",
    answer: "Yes. The calculator gives you an estimate for planning. It isn't an eligibility check or a finance application. Check eligibility when you want a personalised finance profile.",
    link: { label: "Open the calculator", href: "/finance.php/calculator", verified: false },
  },
  {
    id: "elig-start",
    topicId: "finance",
    group: "Checking eligibility",
    question: "I'm new to car finance. Where do I start?",
    answer: "Check eligibility first: it's a short set of questions and a soft search. Then browse cars with monthly figures, and use the calculator to try different deposits or terms.",
    link: { label: "Finance for first-time buyers", href: "/finance.php/first-time-buyer", verified: false },
  },
  {
    id: "hp-how",
    topicId: "finance",
    group: "HP and PCP",
    question: "How does HP car finance work?",
    answer: "Hire Purchase (HP) spreads the amount you finance over a fixed term. You own the car once all payments are made. Figures shown before a full application are illustrations.",
    link: { label: "How HP works", href: "/finance.php/hp", verified: false },
  },
  {
    id: "hp-own",
    topicId: "finance",
    group: "HP and PCP",
    question: "Do I own the car with HP?",
    answer: "You own it once all payments under the HP agreement are made. Until then, you're hiring the car with the option to own it at the end.",
    link: { label: "How HP works", href: "/finance.php/hp", verified: false },
  },
  {
    id: "hp-miles",
    topicId: "finance",
    group: "HP and PCP",
    question: "Does HP have a mileage limit?",
    answer: "HP doesn't have the annual mileage limit that PCP has.",
    link: { label: "How HP works", href: "/finance.php/hp", verified: false },
  },
  {
    id: "pcp-how",
    topicId: "finance",
    group: "HP and PCP",
    question: "How does PCP car finance work?",
    answer: "Personal Contract Purchase (PCP) usually has lower monthly payments because an optional final payment is held back until the end of the agreement. Your annual mileage is part of the agreement.",
    link: { label: "How PCP works", href: "/finance.php/pcp", verified: false },
  },
  {
    id: "pcp-end",
    topicId: "finance",
    group: "HP and PCP",
    question: "What happens at the end of a PCP agreement?",
    answer: "There's usually an optional final payment. Your options at the end, such as paying it or returning the car, are set by the lender and confirmed during your application.",
    link: { label: "How PCP works", href: "/finance.php/pcp", verified: false },
    needsConfirm: true,
  },
  {
    id: "pcp-miles",
    topicId: "finance",
    group: "HP and PCP",
    question: "Why does mileage matter on PCP?",
    answer: "Your annual mileage is part of a PCP agreement and affects the monthly figure. You choose a mileage when you select PCP, and the illustration updates as you change it.",
    link: { label: "How PCP works", href: "/finance.php/pcp", verified: false },
  },
  {
    id: "hp-or-pcp",
    topicId: "finance",
    group: "HP and PCP",
    question: "Should I choose HP or PCP?",
    answer:
      "Neither is better for everyone. HP is simpler: you own the car at the end and there's no final payment. PCP often has lower monthly payments because of the optional final payment, and includes a mileage limit. Compare both on the car you like.",
    link: { label: "Compare HP and PCP", href: "/finance.php/pcp", verified: false },
  },
  {
    id: "hp-vs-pcp",
    topicId: "finance",
    group: "HP and PCP",
    question: "Should I choose HP or PCP?",
    answer: "Neither is better for everyone. HP is simpler: you own the car at the end and there's no final payment. PCP often has lower monthly payments because of the optional final payment, and includes a mileage limit. Compare both on the car you like.",
    link: { label: "Compare HP and PCP", href: "/finance.php/pcp", verified: false },
  },
  {
    id: "dep-none",
    topicId: "finance",
    group: "Deposits",
    question: "Can I get a car without paying a deposit?",
    answer: "You can start your eligibility check with a £0 deposit, but not every car will be available with no deposit. If the amount to finance is above your profile, you may need to add a deposit or choose a lower-priced car.",
    link: { label: "No-deposit car finance", href: "/finance.php/no-deposit", verified: false },
  },
  {
    id: "dep-monthly",
    topicId: "finance",
    group: "Deposits",
    question: "Does my deposit change my monthly payment?",
    answer: "Yes. Your deposit changes the amount you borrow, which changes the estimated monthly payment and the total payable.",
    link: { label: "Open the calculator", href: "/finance.php/calculator", verified: false },
  },
  {
    id: "dep-large",
    topicId: "finance",
    group: "Deposits",
    question: "Do I need a large deposit?",
    answer: "Not necessarily. You can start from £0. A bigger deposit lowers the amount financed, and some cars may need more deposit if they sit above your finance profile.",
    link: { label: "Finance for first-time buyers", href: "/finance.php/first-time-buyer", verified: false },
  },
  {
    id: "cr-bad",
    topicId: "finance",
    group: "Credit history",
    question: "Can I get car finance with bad credit?",
    answer: "A weaker credit history doesn't automatically rule you out, but finance isn't guaranteed. Check your eligibility to see a personalised finance profile; it's a soft search, not an application.",
    link: { label: "Finance with bad credit", href: "/finance.php/bad-credit", verified: false },
  },
  {
    id: "cr-all",
    topicId: "finance",
    group: "Credit history",
    question: "Do you accept everyone for finance?",
    answer: "No. Acceptance isn't guaranteed. Your circumstances matter, and the lender's decision is confirmed during a full application on a specific car.",
    link: { label: "Finance with bad credit", href: "/finance.php/bad-credit", verified: false },
  },
  {
    id: "cr-ccj",
    topicId: "finance",
    group: "Credit history",
    question: "Can I get car finance with a CCJ?",
    answer: "A CCJ doesn't automatically mean approval or rejection. Check eligibility to see your finance profile; the lender confirms its decision during a full application. We can't share lenders' internal rules or give legal advice about a CCJ.",
    link: { label: "Finance with a CCJ", href: "/finance.php/ccj", verified: false },
  },
  {
    id: "se-can",
    topicId: "finance",
    group: "Self-employed",
    question: "Can I get car finance if I'm self-employed?",
    answer: "Yes, you can check eligibility as a self-employed customer. Finance isn't guaranteed; your circumstances are assessed during eligibility and the full application.",
    link: { label: "Self-employed car finance", href: "/finance.php/self-employed", verified: false },
  },
  {
    id: "se-docs",
    topicId: "finance",
    group: "Self-employed",
    question: "What documents do I need if I'm self-employed?",
    answer: "The eligibility check asks how long you've been self-employed. Any documents the lender needs are confirmed during your full application.",
    link: { label: "Self-employed car finance", href: "/finance.php/self-employed", verified: false },
    needsConfirm: true,
  },
  {
    id: "how-valued",
    topicId: "partex",
    question: "How is my part-exchange car valued?",
    answer:
      "Use Sell My Car or the part-exchange journey on site for an estimate. The final figure is confirmed after we inspect your car and it may change.",
    link: { label: "Value my car", href: routes.sellMyCar, verified: false },
  },
  {
    id: "px-deposit",
    topicId: "partex",
    question: "How does my part-exchange value affect my deposit?",
    answer: "Value the car you want to part-exchange, then put that estimate towards an Oakwood car. Any positive equity can go towards your deposit.",
    link: { label: "Value my car", href: "/sell-my-car", verified: false },
  },
  {
    id: "px-cash",
    topicId: "partex",
    question: "Can my part exchange replace a cash deposit?",
    answer: "Yes. Positive equity from your part exchange can be used instead of, or as well as, a cash deposit.",
    link: { label: "Part exchange", href: routes.partExchange, verified: true },
  },
  {
    id: "px-change",
    topicId: "partex",
    question: "Will my part-exchange valuation change?",
    answer: "The online valuation is an estimate. Your final offer is confirmed after we inspect the car, and it may change.",
    link: { label: "Part exchange", href: routes.partExchange, verified: true },
  },
  {
    id: "reserve-online",
    topicId: "reservations",
    question: "Can I reserve a car online?",
    answer:
      "Yes. Start from the vehicle page, complete the reservation step, and we hold the car while you finish your purchase.",
    link: { label: "Reservation terms", href: routes.reservationTerms, verified: true },
  },
  {
    id: "res-99",
    topicId: "reservations",
    question: "How does the £49 reservation work?",
    answer:
      "We place a £49 card authorisation to hold a car for 5 days while you complete your purchase. The money is not taken, and it is applied to the purchase price if you go ahead.",
    link: { label: "Reserve a car", href: "/reserve", verified: false },
  },
  {
    id: "res-refund",
    topicId: "reservations",
    question: "Can I cancel my reservation?",
    answer:
      "Yes. Open your reservation from the manage link and choose Cancel reservation. We release the card authorisation and the car becomes available again.",
    link: { label: "Reservation terms", href: "/legal/reservation", verified: false },
  },
  {
    id: "res-expire",
    topicId: "reservations",
    question: "What happens when my reservation expires?",
    answer:
      "After 5 days the reservation ends, we release the card authorisation, and the car becomes available to other buyers again.",
    link: { label: "Reservation terms", href: "/legal/reservation", verified: false },
    needsConfirm: true,
  },
  {
    id: "res-gone",
    topicId: "reservations",
    question: "What if the car I reserved becomes unavailable?",
    answer:
      "If the car is no longer available, we release the £49 card authorisation. Nothing is charged.",
    link: { label: "Cancellation and refund terms", href: "/legal/cancellation-refund", verified: false },
  },
  {
    id: "delivery",
    topicId: "delivery",
    question: "How does delivery work?",
    answer:
      "You can collect from Oakwood Bury or Chorley, or arrange delivery where available. We confirm options and documents when your purchase is agreed.",
    link: {
      label: "Delivery and collection",
      href: routes.deliveryAndCollection,
      verified: false,
    },
    needsConfirm: true,
  },
  {
    id: "del-options",
    topicId: "delivery",
    question: "Can I collect my car or have it delivered?",
    answer: "You can collect from Oakwood Bury or Oakwood Chorley, from the showroom shown on the vehicle page. If delivery is available for your purchase, we'll confirm where we can deliver and what you need to do on the day.",
    link: { label: "Delivery and collection", href: "/delivery-and-collection", verified: false },
    needsConfirm: true,
  },
  {
    id: "del-bring",
    topicId: "delivery",
    question: "What do I need to bring when I collect my car?",
    answer: "Bring photo identification and any documents we ask for when we confirm your collection appointment.",
    link: { label: "Delivery and collection", href: "/delivery-and-collection", verified: false },
  },
  {
    id: "svc-book",
    topicId: "servicing",
    group: "Servicing",
    question: "How do I book a service?",
    answer: "Request an appointment online or call us. We'll confirm the date and time with you.",
    link: { label: "Book a service", href: "/booking?type=service", verified: true },
  },
  {
    id: "svc-where",
    topicId: "servicing",
    group: "Servicing",
    question: "Where can I have my car serviced?",
    answer: "We service cars at our Bury and Chorley showrooms.",
    link: { label: "Book a service", href: "/booking?type=service", verified: true },
  },
  {
    id: "svc-price",
    topicId: "servicing",
    group: "Servicing",
    question: "How much does a service cost?",
    answer: "We don't publish service prices online yet. We'll confirm the cost when we take your booking.",
    link: { label: "Book a service", href: "/booking?type=service", verified: true },
    needsConfirm: true,
  },
  {
    id: "svc-manu",
    topicId: "servicing",
    group: "Servicing",
    question: "Do you offer manufacturer servicing?",
    answer: "Yes, for Audi, at Bury or Chorley. If you have another make, ask when you book.",
    link: { label: "Audi servicing", href: "/servicing-audi.php", verified: false },
  },
  {
    id: "mot-due",
    topicId: "servicing",
    group: "MOT",
    question: "When is my MOT due?",
    answer:
      "Most cars need their first MOT by the third anniversary of first registration, then every year. Check your V5 or MOT certificate for the exact date.",
    link: { label: "MOT at Oakwood", href: routes.mot, verified: false },
  },
  {
    id: "mot-when",
    topicId: "servicing",
    group: "MOT",
    question: "When does my car need an MOT?",
    answer: "Most cars need their first MOT by the third anniversary of first registration, then every year. This is a UK legal requirement.",
    link: { label: "MOT at Oakwood", href: "/mot", verified: false },
  },
  {
    id: "mot-book",
    topicId: "servicing",
    group: "MOT",
    question: "How do I book an MOT?",
    answer: "Request an MOT online or call us. We'll confirm the appointment with you. MOTs are carried out at Bury and Chorley.",
    link: { label: "Book an MOT", href: "/booking?type=mot", verified: true },
  },
  {
    id: "mot-fail",
    topicId: "servicing",
    group: "MOT",
    question: "What happens if my car fails its MOT?",
    answer: "It may need repairs and a retest before it can be driven, except in limited cases such as driving to a pre-booked repair or retest. If we carried out the test, we'll explain your next steps.",
    link: { label: "MOT at Oakwood", href: "/mot", verified: false },
  },
  {
    id: "war-incl",
    topicId: "warranty",
    question: "Do Oakwood cars come with a warranty?",
    answer:
      "Yes. Every car we sell comes with a 6-month in house warranty included. Claim details are provided with your car.",
    link: { label: "About our warranty", href: "/warranty", verified: false },
  },
  {
    id: "war-cover",
    topicId: "warranty",
    question: "What does the warranty cover?",
    answer: "Listed mechanical and electrical items during the warranty period. You get the full terms with your car.",
    link: { label: "About our warranty", href: "/warranty", verified: false },
  },
  {
    id: "warranty-claim",
    topicId: "warranty",
    question: "How do I make a warranty claim?",
    answer:
      "Use the problem-with-your-car form and choose warranty fault. Include your registration and what has failed.",
    link: {
      label: "Report a warranty fault",
      href: `${routes.problemWithYourCar}?need=warranty`,
      verified: true,
    },
  },
  {
    id: "war-claim",
    topicId: "warranty",
    question: "How do I make a warranty claim?",
    answer: "Start a claim online, or contact us with your vehicle details.",
    link: {
      label: "Start a warranty claim",
      href: `${routes.problemWithYourCar}?need=warranty`,
      verified: true,
    },
  },
  {
    id: "war-photos",
    topicId: "warranty",
    question: "Can I send photos of the problem?",
    answer: "Yes. After we receive your claim, we may ask you to send photos of the issue.",
    link: { label: "Start a warranty claim", href: "/warranty-claims", verified: true },
    needsConfirm: true,
  },
  {
    id: "contact-you",
    topicId: "contact",
    question: "How do I contact you?",
    answer:
      "Call Bury on 0161 762 1000 or Chorley on 01257 826 530, Mon–Sat 09:00–18:00, or send a message any time.",
    link: { label: "Contact Oakwood", href: routes.contact, verified: true },
  },
  {
    id: "con-hours",
    topicId: "contact",
    question: "How do I contact Oakwood, and when are you open?",
    answer: "Call Bury on 0161 762 1000 or Chorley on 01257 826 530, Monday to Saturday, 09:00 to 18:00. You can also send a message or request a callback at any time.",
    link: { label: "Contact Oakwood", href: "/contact", verified: true },
  },
  {
    id: "con-chat",
    topicId: "contact",
    question: "Do you have live chat?",
    answer: "Not yet. Send us a message or request a callback and we'll get back to you.",
    link: { label: "Request a callback", href: "/booking_enquiry.php", verified: true },
  },
  {
    id: "con-complain",
    topicId: "contact",
    question: "How do I make a complaint?",
    answer: "Use the complaint form or call us. Include enough detail for us to understand what happened, plus your order or reservation reference if you have one. We'll review it and contact you using the details you give.",
    link: {
      label: "Problem with your car?",
      href: routes.problemWithYourCar,
      verified: true,
    },
    needsConfirm: true,
  },
  ...guaranteeCopy.faqs.map(
    (item): HelpFaq => ({
      id: `guar-${item.id}`,
      topicId: "guarantee",
      question: item.question,
      answer: item.answer,
      link: {
        label: "14 Day Exchange Promise",
        href: routes.thirtyDayGuarantee,
        verified: true,
      },
    }),
  ),
];

export const HELP_CONTACT_CARDS: HelpContactCard[] = [
  {
    id: "call",
    title: "Call a showroom",
    featured: true,
    branches: [
      { name: googleBusinessProfiles.bury.name, phone: googleBusinessProfiles.bury.telephone, telHref: "tel:01617621000", hours: `Mon to Sat, 09:00 to 18:00 · ${googleBusinessProfiles.bury.address}` },
      { name: googleBusinessProfiles.chorley.name, phone: googleBusinessProfiles.chorley.telephone, telHref: "tel:01257826530", hours: `Mon to Sat, 09:00 to 18:00 · ${googleBusinessProfiles.chorley.address}` },
    ],
  },
  {
    id: "message",
    title: "Send us a message",
    body: "Tell us what you need help with and which showroom suits you. No account needed.",
    cta: { label: "Send a message", href: routes.contact },
  },
  {
    id: "callback",
    title: "Request a callback",
    body: "Pick a time that works and we'll ring you back.",
    cta: { label: "Request a callback", href: routes.bookingEnquiry },
  },
  {
    id: "claim",
    title: "Report a problem with your car",
    body: "Bought from us and something's not right? Start a warranty claim with your vehicle details.",
    cta: {
      label: "Start a report",
      href: routes.problemWithYourCar,
    },
  },
];

export function countFaqsForTopic(topicId: HelpTopicId): number {
  if (topicId === "all") return HELP_FAQS.length;
  return HELP_FAQS.filter((faq) => faq.topicId === topicId).length;
}

export function filterHelpFaqs(topicId: HelpTopicId, query: string): HelpFaq[] {
  const q = query.trim().toLowerCase();
  return HELP_FAQS.filter((faq) => {
    if (topicId !== "all" && faq.topicId !== topicId) return false;
    if (!q) return true;
    return (
      faq.question.toLowerCase().includes(q) ||
      faq.answer.toLowerCase().includes(q) ||
      (faq.group?.toLowerCase().includes(q) ?? false)
    );
  });
}

export function getHelpFaqById(id: string): HelpFaq | undefined {
  return HELP_FAQS.find((faq) => faq.id === id);
}

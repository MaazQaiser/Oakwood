import Link from "next/link";
import { Container, Section } from "@/components/layout/Container";
import {
  IconAa3D,
  IconFees3D,
  IconHours3D,
  IconService3D,
  IconWarranty3D,
  IconWorkshop3D,
  IconZero3D,
} from "@/components/home/WhyOakwoodIcons";
import { routes } from "@/config/routes";
import {
  WHY_OAKWOOD_HEADING,
  WHY_OAKWOOD_INTRO_BODY,
  WHY_OAKWOOD_INTRO_LEAD,
  WHY_OAKWOOD_LINKS,
} from "@/lib/home/why-oakwood";

const USPS = [
  {
    title: "AA 130-point inspection",
    body: "A certified AA engineer checks every car before it is advertised.",
    href: WHY_OAKWOOD_LINKS.aaStandards,
    label: "Inspection standard",
  },
  {
    title: "Six month warranty",
    body: "Included on the car. Longer AA cover is available if you want it.",
    href: WHY_OAKWOOD_LINKS.warranty,
    label: "Warranty details",
  },
  {
    title: "No admin fees",
    body: "The price on the car is the price. Nothing is added at the end.",
    href: routes.usedCars,
    label: "Browse used cars",
  },
  {
    title: "Own workshop",
    body: "Preparation and mechanical work stay in house at Bury and Chorley.",
    href: WHY_OAKWOOD_LINKS.garage,
    label: "Our workshop",
  },
  {
    title: "Aftersales for any car",
    body: "MOT, servicing and repairs, whether you bought the car from us or not.",
    href: routes.servicing,
    label: "Book a service",
  },
  {
    title: "0% on any car",
    body: "Interest free credit is on anything in stock, not a shortlist of models.",
    href: routes.interestFree,
    label: "See 0% finance",
  },
  {
    title: "Open seven days",
    body: "Bury and Chorley. Monday to Saturday, 09:00 to 18:00. Sunday, 10:00 to 17:00.",
    href: routes.locations,
    label: "Showrooms",
  },
] as const;

const ICONS = [
  IconAa3D,
  IconWarranty3D,
  IconFees3D,
  IconWorkshop3D,
  IconService3D,
  IconZero3D,
  IconHours3D,
] as const;

export function WhyOakwood() {
  return (
    <Section id="why-oakwood" aria-label={WHY_OAKWOOD_HEADING}>
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#00719f]">Oakwood</p>
          <h2 className="mt-2 text-h2 text-navy">{WHY_OAKWOOD_HEADING}</h2>
          <p className="mt-3 text-body text-muted">
            {WHY_OAKWOOD_INTRO_LEAD} {WHY_OAKWOOD_INTRO_BODY}
          </p>
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {USPS.map((item, index) => {
            const Icon = ICONS[index];
            return (
              <li key={item.title}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-[24px] bg-[#F7FAFC] px-5 py-6 no-underline ring-1 ring-[#E7EEF4] transition hover:bg-white hover:shadow-[0_14px_32px_rgba(16,40,72,0.06)]"
                >
                  <Icon />
                  <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">{item.body}</p>
                  <span className="mt-5 text-sm font-semibold text-[#00719f] group-hover:underline">
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}

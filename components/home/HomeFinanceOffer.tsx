import Link from "next/link";
import { Container, Section } from "@/components/layout/Container";
import { IconArrow } from "@/components/ui/icons";
import { reservationConfig } from "@/config/reservation";
import { routes } from "@/config/routes";
import { HOME_RATES_FROM } from "@/lib/home/copy";
import { cn } from "@/lib/cn";
import { formatHoldPeriod, reservationAmountLabel } from "@/lib/reservation/format";

export function HomeFinanceOffer() {
  const rate = HOME_RATES_FROM || "Rates from 9.4% APR";
  const amount = reservationAmountLabel(reservationConfig.amount);
  const hold = formatHoldPeriod(reservationConfig.holdDurationDays);
  const cards = [
    {
      title: "Know your rate",
      body: "Soft search first. It leaves no mark on your credit file.",
      href: routes.eligibility,
      label: "Check my rate",
      featured: true,
    },
    {
      title: "Already have a loan offer?",
      body: "Bring it with you and we will see if we can beat it.",
      href: routes.beatLoanOffer,
      label: "Compare my offer",
      featured: false,
    },
  ] as const;

  return (
    <Section id="finance" aria-label="Finance" className="bg-[#F4F8FB]">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#00719f]">One place for the rate</p>
          <h2 className="mt-2 text-h2 text-navy">Finance</h2>
          <p className="mt-3 text-body text-muted">
            {rate}. A soft search tells you your rate with no impact on your credit
            score. HP runs up to 84 months and PCP up to 60 months.
          </p>
        </div>
        <ul className="mt-8 grid gap-3 lg:grid-cols-2">
          {cards.map((card) => (
            <li key={card.title} className="h-full">
              <Link
                href={card.href}
                className={cn(
                  "group flex h-full min-h-56 flex-col rounded-[24px] p-6 no-underline shadow-[0_10px_28px_rgba(16,40,72,0.05)] transition",
                  card.featured
                    ? "bg-[#002852] text-white hover:bg-[#001c3d]"
                    : "bg-white text-navy hover:-translate-y-0.5",
                )}
              >
                <h3 className="text-lg font-semibold tracking-[-0.02em]">{card.title}</h3>
                <p
                  className={cn(
                    "mt-2 text-sm leading-relaxed",
                    card.featured ? "text-white/75" : "text-secondary",
                  )}
                >
                  {card.body}
                </p>
                <span
                  className={cn(
                    "mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold",
                    card.featured ? "text-white" : "text-[#00719f]",
                  )}
                >
                  {card.label}
                  <IconArrow width={16} height={16} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={routes.usedCars}
          className="group mt-3 grid gap-6 rounded-[24px] bg-white p-6 text-navy no-underline shadow-[0_10px_28px_rgba(16,40,72,0.05)] transition hover:-translate-y-0.5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center"
        >
          <div>
            <h3 className="text-lg font-semibold tracking-[-0.02em]">
              Hold a car while you decide
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-secondary">
              The car comes off sale. It is a card authorisation, not a payment taken today.
            </p>
            <dl className="mt-4 grid max-w-md grid-cols-2 gap-4">
              <div>
                <dt className="text-xl font-semibold tabular-nums tracking-[-0.03em]">
                  {amount}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-secondary">
                  Authorised, never taken
                </dd>
              </div>
              <div>
                <dt className="text-xl font-semibold tracking-[-0.03em]">{hold}</dt>
                <dd className="mt-1 text-xs leading-snug text-secondary">
                  Held and off sale
                </dd>
              </div>
            </dl>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#00719f]">
            Find a car to reserve
            <IconArrow width={16} height={16} />
          </span>
        </Link>
      </Container>
    </Section>
  );
}

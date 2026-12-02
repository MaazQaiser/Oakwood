import Link from "next/link";
import { Container, Section } from "@/components/layout/Container";
import { IconArrow } from "@/components/ui/icons";
import { getPromiseStockUrl } from "@/config/routes";

const POINTS = [
  {
    step: "01",
    title: "14 days or 500 miles",
    body: "Whichever comes first, so you can live with the car before you commit.",
  },
  {
    step: "02",
    title: "No exchange fee",
    body: "Changing the car does not add a charge for using the promise.",
  },
  {
    step: "03",
    title: "An exchange, not a refund",
    body: "You swap into another Oakwood car. It is not a money-back guarantee.",
  },
] as const;

export function HomeExchangePromise() {
  return (
    <Section
      id="exchange-promise"
      aria-label="14 Day Exchange Promise"
      className="bg-[#F4F8FB]"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#00719f]">The promise</p>
            <h2 className="mt-2 text-h2 text-navy">14 Day Exchange Promise</h2>
            <p className="mt-3 text-body text-muted">
              Every eligible car can be exchanged if it is not the right one.
              The limit is 14 days or 500 miles, with no exchange fee.
            </p>
          </div>
          <Link
            href={getPromiseStockUrl()}
            className="inline-flex h-12 w-fit items-center gap-3 rounded-full bg-[#002852] py-1 pr-1 pl-5 text-sm font-semibold text-white no-underline hover:bg-[#001c3d]"
          >
            Browse cars
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#002852]">
              <IconArrow width={16} height={16} />
            </span>
          </Link>
        </div>
        <ol className="mt-8 grid gap-3 md:grid-cols-3">
          {POINTS.map((point) => (
            <li
              key={point.step}
              className="rounded-[24px] bg-white px-5 py-6 shadow-[0_10px_28px_rgba(16,40,72,0.05)]"
            >
              <p className="text-sm font-semibold tracking-[0.08em] text-[#0097DB]">
                {point.step}
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-navy">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {point.body}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

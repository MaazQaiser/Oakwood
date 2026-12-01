import Link from "next/link";
import { Container, Section } from "@/components/layout/Container";
import { IconArrow } from "@/components/ui/icons";
import { routes } from "@/config/routes";

export function HomePartExchange() {
  return (
    <Section id="part-exchange" aria-label="Part exchange">
      <Container>
        <div className="overflow-hidden rounded-[32px] bg-[#ECF3F8] lg:grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <p className="text-sm font-semibold text-[#00719f]">Your current car</p>
            <h2 className="mt-2 text-h2 text-navy">Part exchange</h2>
            <p className="mt-4 max-w-md text-body text-muted">
              Value your current car and put that figure towards the next one.
              If you owe more than it is worth, we can settle the shortfall, up
              to 150% of the car you are buying.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href={routes.partExchange}
                className="inline-flex h-12 items-center justify-between gap-3 rounded-full bg-[#002852] py-1 pr-1 pl-5 text-sm font-semibold text-white no-underline hover:bg-[#001c3d] sm:justify-start"
              >
                Value my car
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#002852]">
                  <IconArrow width={16} height={16} />
                </span>
              </Link>
              <Link
                href={routes.negativeEquity}
                className="inline-flex h-12 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-[#002852] no-underline ring-1 ring-[#D7E0E8] hover:bg-[#F7FAFC]"
              >
                If I owe more than it is worth
              </Link>
            </div>
          </div>
          <ul className="grid gap-3 px-6 pb-8 sm:px-8 lg:content-center lg:py-10 lg:pr-10 lg:pl-0">
            <li className="rounded-[22px] bg-white px-5 py-5 shadow-[0_10px_24px_rgba(16,40,72,0.05)]">
              <p className="text-base font-semibold text-navy">A valuation you can use</p>
              <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                The online figure is an estimate until we see the car.
              </p>
            </li>
            <li className="rounded-[22px] bg-[#002852] px-5 py-5 text-white">
              <p className="text-base font-semibold">Negative equity, up to 150%</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                We take the car and settle what you owe, within that limit.
              </p>
            </li>
          </ul>
        </div>
      </Container>
    </Section>
  );
}

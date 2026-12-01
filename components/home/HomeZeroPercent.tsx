import Link from "next/link";
import { Container, Section } from "@/components/layout/Container";
import { IconArrow } from "@/components/ui/icons";
import { routes } from "@/config/routes";

export function HomeZeroPercent() {
  return (
    <Section id="zero-percent" aria-label="0% on any car" className="pt-6! md:pt-8!">
      <Container>
        <div className="grid items-center gap-8 overflow-hidden rounded-[32px] bg-[linear-gradient(145deg,#001c3d_0%,#002852_42%,#0b4f86_100%)] px-6 py-8 text-white shadow-[0_20px_50px_rgba(0,28,61,0.18)] sm:px-8 sm:py-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:px-12 lg:py-12">
          <div>
            <p className="text-sm font-semibold tracking-[-0.01em] text-[#B7DFF6]">
              0% on any car
            </p>
            <h2 className="mt-3 max-w-xl text-[2.15rem] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[2.75rem]">
              Save £761 in interest
            </h2>
            <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-white/80">
              On a £20,000 car with £10,000 down, 18 months at 0% is £556 a month
              and none of it is interest. The same £10,000 of credit at 9.4% APR
              would cost about £761 in interest. Manufacturer 0% is on selected
              models. This is on any car in stock.
            </p>
            <Link
              href={routes.interestFree}
              className="mt-7 inline-flex h-12 items-center gap-3 rounded-full bg-white py-1 pr-1 pl-5 text-sm font-semibold text-[#002852] no-underline hover:bg-[#E7F1F8]"
            >
              See how 0% works
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#002852] text-white">
                <IconArrow width={16} height={16} />
              </span>
            </Link>
          </div>
          <div className="rounded-[24px] bg-white p-6 text-[#002852] shadow-[0_18px_40px_rgba(0,0,0,0.16)] sm:p-7">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#5d6b7a] uppercase">
              Worked example
            </p>
            <p className="mt-3 text-[3.25rem] font-semibold leading-none tracking-[-0.04em]">
              £0
            </p>
            <p className="mt-2 text-sm text-[#5d6b7a]">interest over 18 months</p>
            <dl className="mt-6 grid gap-3 border-t border-[#E7EEF4] pt-5 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#5d6b7a]">Credit</dt>
                <dd className="font-semibold tabular-nums">£10,000</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#5d6b7a]">Monthly at 0%</dt>
                <dd className="font-semibold tabular-nums">£556</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#5d6b7a]">Interest at 9.4% APR</dt>
                <dd className="font-semibold tabular-nums text-[#5d6b7a] line-through">
                  £761
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Container>
    </Section>
  );
}

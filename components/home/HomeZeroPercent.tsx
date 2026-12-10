import Link from "next/link";
import { Container, Section } from "@/components/layout/Container";
import { IconArrow } from "@/components/ui/icons";
import { routes } from "@/config/routes";

function IconTag() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none">
      <path
        d="M2.2 8.4 7.6 3h5.1v5.1l-5.4 5.4a1.2 1.2 0 0 1-1.7 0L2.2 10a1.2 1.2 0 0 1 0-1.6Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="10.2" cy="5.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function HomeZeroPercent() {
  return (
    <Section id="zero-percent" aria-label="0% finance on every car" className="pt-6! md:pt-8!">
      <Container>
        <div className="overflow-hidden rounded-[28px] bg-[linear-gradient(105deg,#031C40_0%,#062E56_58%,#0B3E72_100%)] px-5 py-4 text-white shadow-[0_20px_50px_rgba(3,28,64,0.18)] sm:px-7 lg:px-8 lg:py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <div className="@container w-full min-w-0 lg:w-auto lg:flex-1">
              <h2 className="text-[1.45rem] font-light uppercase leading-[1.08] tracking-[-0.02em] sm:text-[1.7rem] lg:text-[clamp(1rem,5.5cqi,2.5rem)] lg:leading-none lg:whitespace-nowrap">
                0% finance. Every car.
                <br className="lg:hidden" />
                Your choice.
              </h2>
              <p className="mt-2 max-w-[34rem] text-[0.9rem] leading-snug text-white/80 sm:text-[0.95rem]">
                0% APR finance on every car in stock. Choose your next car and
                keep every penny of interest in your pocket.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
                <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
                  <Link
                    href={routes.interestFree}
                    className="inline-flex min-h-12 items-center gap-2.5 rounded-[8px] bg-white py-1.5 pr-4 pl-3 text-left text-[0.82rem] leading-tight font-semibold text-[#042447] no-underline hover:bg-[#E7F1F8]"
                  >
                    <span aria-hidden="true" className="text-base font-bold">
                      £
                    </span>
                    <span className="h-7 w-px bg-[#D5DEE8]" aria-hidden="true" />
                    <span className="max-w-[7.2rem]">
                      Save thousands in interest
                    </span>
                  </Link>
                  <Link
                    href={routes.usedCars}
                    className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-[8px] border border-white/85 px-5 text-sm font-semibold tracking-[0.04em] whitespace-nowrap text-white uppercase no-underline hover:bg-white/10"
                  >
                    Browse cars
                    <IconArrow width={16} height={16} />
                  </Link>
                </div>
                <div className="relative w-[min(100%,16rem)] shrink-0">
                  <img
                    src="/images/home/zero-percent-car.png?v=7"
                    alt=""
                    width={978}
                    height={454}
                    className="relative z-10 h-auto w-full"
                  />
                </div>
              </div>
            </div>

            <div className="relative w-full lg:w-[17.5rem] lg:shrink-0">
              <p className="absolute -top-2.5 right-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#DD2736] px-2.5 py-1 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(221,39,54,0.35)]">
                <IconTag />
                0% Finance
              </p>
              <div className="rounded-[18px] bg-white px-4 pt-5 pb-3.5 text-[#042447] shadow-[0_16px_36px_rgba(0,0,0,0.16)] sm:px-5 sm:pt-5 sm:pb-4">
                <p className="text-[2.65rem] leading-none font-bold tracking-[-0.045em] sm:text-[2.85rem]">
                  £0
                </p>
                <p className="mt-1 text-[0.8rem] text-[#5d6b7a]">Interest over 18 months</p>
                <dl className="mt-3 grid gap-1.5 text-[0.8rem]">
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
                    <dd className="font-semibold tabular-nums">£761</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Container, Section } from "@/components/layout/Container";
import { IconArrow } from "@/components/ui/icons";
import { routes } from "@/config/routes";

export function HomePartExchange() {
  return (
    <Section id="part-exchange" aria-label="Part exchange">
      <Container>
        <div className="overflow-hidden rounded-[32px] bg-[#ECF3F8] lg:grid lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch">
          <div className="px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <p className="text-sm font-semibold text-[#00719f]">Your current car</p>
            <h2 className="mt-2 text-h2 text-navy">Part exchange</h2>
            <p className="mt-4 max-w-md text-body text-muted">
              We take your car whatever you owe on it, up to 150% of the car
              you are buying. Value it online and put that figure towards the
              next one.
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
          <div className="px-6 pb-8 sm:px-8 lg:flex lg:items-center lg:py-6 lg:pr-6 lg:pl-0">
            <div className="relative w-full overflow-hidden rounded-[28px] bg-[linear-gradient(165deg,#d5e7f4_0%,#f7fafc_48%,#e4eef6_100%)] px-4 pt-6 pb-4 sm:px-5">
              <div className="relative mx-auto h-44 w-full max-w-lg sm:h-52">
                <Image
                  src="/images/promo/range-car.png"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 36rem, 100vw"
                  className="object-contain object-center mix-blend-multiply"
                />
              </div>
              <ul className="relative z-10 mt-2 grid gap-3 sm:grid-cols-2">
                <li className="rounded-[22px] bg-white px-5 py-5 shadow-[0_10px_24px_rgba(16,40,72,0.08)]">
                  <p className="text-base font-semibold text-navy">A valuation you can use</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                    The online figure is an estimate until we see the car.
                  </p>
                </li>
                <li className="rounded-[22px] bg-[#002852] px-5 py-5 text-white shadow-[0_10px_24px_rgba(16,40,72,0.12)]">
                  <p className="text-base font-semibold">Whatever you owe, up to 150%</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                    We take the car and settle the finance on it.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

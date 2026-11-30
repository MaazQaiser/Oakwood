import Link from "next/link";
import { Container, Section } from "@/components/layout/Container";
import { getVehicleUrl, routes } from "@/config/routes";
import { formatNumber } from "@/lib/format/money";
import { createPageMetadata } from "@/lib/seo/metadata";
import {
  formatRegistration,
  mileageError,
  parseMileage,
  registrationError,
} from "@/lib/part-exchange/validation";
import { findVehicleByStockId } from "@/lib/vehicles/query";
import { getVehicleTitle } from "@/lib/vehicles/labels";
import {
  VE_START_BODY,
  VE_START_HEADING,
  VE_START_MISSING,
  VE_VDP_MILES_LABEL,
  VE_VDP_REG_LABEL,
} from "@/lib/valuation-entry/copy";

export const metadata = createPageMetadata({
  title: "Value my car",
  description: "Registration and mileage prepared for the next valuation step.",
  path: routes.valuationStart,
  indexable: false,
});

function first(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw?.trim() ?? "";
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const registration = first(params.registration);
  const mileage = first(params.mileage);
  const stockId = first(params.stock);
  const ready = !registrationError(registration) && !mileageError(mileage);
  const miles = ready ? parseMileage(mileage) : undefined;
  const vehicle = stockId ? findVehicleByStockId(stockId) : undefined;

  return (
    <Section className="!pt-8 pb-16">
      <Container width="narrow">
        <h1 className="text-h2 text-navy">{VE_START_HEADING}</h1>
        {ready && miles !== undefined ? (
          <>
            <p className="mt-3 text-body text-muted">{VE_START_BODY}</p>
            <dl className="mt-6 space-y-3 rounded-[20px] bg-[#E7F4FB] px-5 py-5 text-navy">
              <div>
                <dt className="text-caption font-semibold">{VE_VDP_REG_LABEL}</dt>
                <dd className="mt-1 text-body font-semibold tracking-wider">
                  {formatRegistration(registration)}
                </dd>
              </div>
              <div>
                <dt className="text-caption font-semibold">{VE_VDP_MILES_LABEL}</dt>
                <dd className="mt-1 text-body font-semibold">{formatNumber(miles)}</dd>
              </div>
            </dl>
          </>
        ) : (
          <p className="mt-3 text-body text-muted">{VE_START_MISSING}</p>
        )}
        {vehicle ? (
          <p className="mt-6">
            <Link
              href={getVehicleUrl(vehicle)}
              className="font-semibold text-primary underline-offset-2 hover:underline"
            >
              Back to {getVehicleTitle(vehicle)}
            </Link>
          </p>
        ) : (
          <p className="mt-6">
            <Link
              href={routes.usedCars}
              className="font-semibold text-primary underline-offset-2 hover:underline"
            >
              Browse used cars
            </Link>
          </p>
        )}
      </Container>
    </Section>
  );
}

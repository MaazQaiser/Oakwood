import "@/styles/vdp-v2.css";

import { Container, Section } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ValuationEntryCard } from "@/components/valuation-entry/ValuationEntryCard";
import {
  ReservedVehicleNotice,
  SoldVehicleNotice,
  UnavailableVehicleNotice,
} from "@/components/vehicle/ReservationCTA";
import { VdpV2Benefits } from "@/components/vehicle/v2/VdpV2Benefits";
import { VdpV2Chrome } from "@/components/vehicle/v2/VdpV2Chrome";
import { VdpV2DetailsSections } from "@/components/vehicle/v2/VdpV2DetailsSections";
import { VehicleDealPanel } from "@/components/vehicle/deal-panel/VehicleDealPanel";
import { VdpV2GalleryShell } from "@/components/vehicle/v2/VdpV2GalleryShell";
import { MobileVehicleActionBar } from "@/components/vehicle/MobileVehicleActionBar";
import { VdpV2SimilarVehicles } from "@/components/vehicle/v2/VdpV2SimilarVehicles";
import { VdpV2VehicleSummary } from "@/components/vehicle/v2/VdpV2VehicleSummary";
import { EvRunningCostsPanel } from "@/components/vehicle/EvRunningCostsPanel";
import { VehicleCertBadges } from "@/components/vehicle/VehicleCertBadges";
import { VehicleMoveToNearestSite } from "@/components/vehicle/VehicleMoveToNearestSite";
import { VehiclePriceDropAlert } from "@/components/vehicle/VehiclePriceDropAlert";
import { GuaranteePanel } from "@/components/vehicle/GuaranteePanel";
import { isGuaranteeEligible } from "@/lib/guarantee/eligibility";
import type { BreadcrumbItem } from "@/lib/seo";
import type { Vehicle } from "@/types/vehicle";
import type { VehicleDetail } from "@/types/vehicle-detail";

function VdpV2PurchaseStack({ listingClosed }: { listingClosed: boolean }) {
  if (listingClosed) {
    return (
      <div className="vdp-v2__section lg:px-0">
        <div className="vdp-v2__card">
          <p className="text-[14px] leading-[21px] text-[#68778B]">
            This listing is kept available so you can still see the car and compare similar
            stock.
          </p>
          <ValuationEntryCard />
        </div>
      </div>
    );
  }

  return (
    <div className="vdp-v2__section lg:px-0">
      <VehicleDealPanel />
    </div>
  );
}

export function VehicleDetailPageV2({
  vehicle,
  similar,
  breadcrumbs,
}: {
  vehicle: VehicleDetail;
  similar: Vehicle[];
  breadcrumbs: BreadcrumbItem[];
}) {
  const sold = vehicle.availability === "sold";
  const reserved = vehicle.availability === "reserved";
  const unavailable = vehicle.availability === "expired";
  const listingClosed = sold || unavailable;
  const showGuarantee = isGuaranteeEligible(vehicle);

  return (
    <>
      <VdpV2Chrome />
      <Section className="vdp-v2 min-w-0 overflow-x-clip !pt-3 pb-[calc(8.5rem+var(--oak-consent-offset,0px))] lg:!pt-4 lg:pb-[var(--oak-section-y)]">
        <Container width="wide">
          {breadcrumbs.length > 0 ? (
            <div className="mb-3 lg:mb-4">
              <Breadcrumbs items={breadcrumbs} />
            </div>
          ) : null}

          {sold ? (
            <div className="mb-5">
              <SoldVehicleNotice />
            </div>
          ) : reserved ? (
            <div className="mb-5">
              <ReservedVehicleNotice />
            </div>
          ) : unavailable ? (
            <div className="mb-5">
              <UnavailableVehicleNotice />
            </div>
          ) : null}

          <div className="mx-auto flex w-full min-w-0 flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)] lg:items-start lg:gap-10 xl:grid-cols-[minmax(0,1.1fr)_minmax(20rem,26rem)]">
            <div className="min-w-0 overflow-x-clip">
              <div className="vdp-v2-mobile-stack lg:hidden">
                <VdpV2GalleryShell vehicle={vehicle} />
                <div className="mt-4">
                  <VdpV2VehicleSummary vehicle={vehicle} />
                </div>
                <div className="mt-3">
                  <VehicleCertBadges vehicle={vehicle} />
                </div>
                {showGuarantee && !listingClosed ? (
                  <div className="mt-3">
                    <GuaranteePanel vehicle={vehicle} />
                  </div>
                ) : null}
                <VdpV2PurchaseStack listingClosed={listingClosed} />
                {!listingClosed ? <VehiclePriceDropAlert vehicle={vehicle} /> : null}
              </div>

              <div className="hidden lg:block">
                <VdpV2GalleryShell vehicle={vehicle} />
                <div className="mt-4">
                  <VehicleCertBadges vehicle={vehicle} />
                </div>
              </div>

              <VdpV2DetailsSections vehicle={vehicle} />
              <div className="vdp-v2__section lg:px-0">
                <EvRunningCostsPanel vehicle={vehicle} />
              </div>
              <div className="vdp-v2__section lg:px-0">
                <VehicleMoveToNearestSite vehicle={vehicle} />
              </div>
              <VdpV2Benefits vehicle={vehicle} />
              <VdpV2SimilarVehicles vehicles={similar} />
            </div>

            <aside className="hidden min-w-0 space-y-7 lg:sticky lg:top-[calc(var(--oak-header-height)+1rem)] lg:block lg:self-start">
              <VdpV2VehicleSummary vehicle={vehicle} />
              {showGuarantee && !listingClosed ? (
                <GuaranteePanel vehicle={vehicle} />
              ) : null}
              <VdpV2PurchaseStack listingClosed={listingClosed} />
              {!listingClosed ? <VehiclePriceDropAlert vehicle={vehicle} /> : null}
            </aside>
          </div>
        </Container>
      </Section>
      <MobileVehicleActionBar />
    </>
  );
}

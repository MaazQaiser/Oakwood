import {
  ArrowLeftRight,
  ArrowUpRight,
  MapPin,
  RefreshCcw,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { AaWarrantyMark } from "@/components/brand/AaWarrantyMark";
import { routes, trustRoutes } from "@/config/routes";
import { guaranteeCopy } from "@/lib/guarantee/copy";
import { isVehicleGuaranteeEligible } from "@/lib/guarantee/eligibility";
import type { VehicleDetail } from "@/types/vehicle-detail";

const BENEFIT_ICONS: Record<string, LucideIcon> = {
  exchange: RefreshCcw,
  warranty: ShieldCheck,
  prepared: Wrench,
  exchangeCar: ArrowLeftRight,
  location: MapPin,
};

function BenefitMark({ id }: { id: string }) {
  if (id === "aa") {
    return (
      <span
        className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[8px] bg-gradient-to-b from-[#ffe56a] via-[#ffcc00] to-[#e2a400] text-[#111]"
        aria-hidden
      >
        <AaWarrantyMark className="h-7 w-7" decorative framed={false} />
      </span>
    );
  }

  const Icon = BENEFIT_ICONS[id] ?? ShieldCheck;

  return (
    <span
      className="grid h-10 w-10 shrink-0 place-items-center rounded-[8px] bg-[linear-gradient(165deg,#ffffff_0%,#f3faff_36%,#c5e6fb_70%,#79bdf2_100%)] text-[#0B78D6]"
      aria-hidden
    >
      <Icon className="h-[18px] w-[18px]" strokeWidth={2.15} />
    </span>
  );
}

export function VdpV2Benefits({ vehicle }: { vehicle: VehicleDetail }) {
  const items = [
    isVehicleGuaranteeEligible(vehicle)
      ? {
          id: "exchange",
          title: guaranteeCopy.badgeTitle,
          body: guaranteeCopy.badgeDetail,
          href: routes.thirtyDayGuarantee,
        }
      : null,
    vehicle.inspection.available
      ? {
          id: "aa",
          title: "AA inspection",
          body: vehicle.inspection.summary,
          href: trustRoutes.aaStandards,
        }
      : null,
    {
      id: "warranty",
      title: "Warranty included",
      body: vehicle.warranty.summary,
      href: routes.warranty,
    },
    vehicle.preparation.completed
      ? {
          id: "prepared",
          title: "Prepared for sale",
          body: vehicle.preparation.date
            ? `Preparation recorded${vehicle.preparation.technician ? ` by ${vehicle.preparation.technician}` : ""}${vehicle.preparation.date ? ` on ${vehicle.preparation.date}` : ""}.`
            : "This car has been through our preparation checks before listing.",
          href: trustRoutes.ourGarage,
        }
      : null,
    {
      id: "exchangeCar",
      title: "Part exchange welcome",
      body: "Value your current car online and see how it could reduce your deposit.",
      href: "#part-exchange",
    },
    {
      id: "location",
      title: `At Oakwood ${vehicle.locationName}`,
      body: "Collect from the showroom or continue your purchase online.",
      href: routes.locations,
    },
  ].filter(Boolean) as Array<{ id: string; title: string; body: string; href: string }>;

  return (
    <section
      aria-labelledby="vdp-v2-benefits-heading"
      className="vdp-v2__section lg:px-0"
    >
      <h2 id="vdp-v2-benefits-heading" className="vdp-v2__heading">
        Why buy from Oakwood?
      </h2>
      <ul className="mt-3 flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-start gap-3 rounded-[16px] border border-[#DCE4ED] bg-white p-3.5"
          >
            <BenefitMark id={item.id} />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-[15px] font-semibold leading-snug text-[#102747]">
                  {item.title}
                </h3>
                <Link
                  href={item.href}
                  className="inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold text-[#0875D1] no-underline hover:underline"
                >
                  Learn more
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} aria-hidden />
                </Link>
              </div>
              <p className="mt-1 text-[13px] leading-[18px] text-[#68778B]">{item.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

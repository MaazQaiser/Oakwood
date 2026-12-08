import {
  Bluetooth,
  CarFront,
  CircleDot,
  Cog,
  DoorOpen,
  Fuel,
  Gauge,
  Radar,
  Smartphone,
  Snowflake,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { VehicleDetail } from "@/types/vehicle-detail";

const FALLBACK_FEATURES = [
  "Apple CarPlay and Android Auto",
  "Climate control",
  "Parking sensors",
  "Cruise control",
  "Alloy wheels",
  "Bluetooth",
];

function iconForFeature(feature: string): LucideIcon {
  const value = feature.toLowerCase();
  if (value.includes("electric") || value.includes("hybrid")) return Zap;
  if (value.includes("petrol") || value.includes("diesel") || value.includes("plug")) return Fuel;
  if (value.includes("automatic") || value.includes("manual") || value.includes("engine")) return Cog;
  if (value.includes("door")) return DoorOpen;
  if (value.includes("seat")) return Users;
  if (value.includes("carplay") || value.includes("android")) return Smartphone;
  if (value.includes("bluetooth")) return Bluetooth;
  if (value.includes("climate") || value.includes("air con")) return Snowflake;
  if (value.includes("park")) return Radar;
  if (value.includes("cruise")) return Gauge;
  if (value.includes("wheel") || value.includes("alloy")) return CircleDot;
  return CarFront;
}

function FeatureIcon({ feature }: { feature: string }) {
  const Icon = iconForFeature(feature);

  return (
    <span
      className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[linear-gradient(180deg,#ffffff_0%,#E7F3FA_100%)] text-[#0061A2] shadow-[inset_0_1px_0_#fff,0_1px_0_#D5E4EE]"
      aria-hidden
    >
      <Icon className="h-[18px] w-[18px]" strokeWidth={2.15} />
    </span>
  );
}

export function VehicleWhatYouGet({ vehicle }: { vehicle: VehicleDetail }) {
  const features = [
    vehicle.fuelType,
    vehicle.transmission,
    vehicle.bodyStyle,
    vehicle.fullSpecification?.engine,
    vehicle.doors ? `${vehicle.doors} doors` : null,
    vehicle.seats ? `${vehicle.seats} seats` : null,
    ...FALLBACK_FEATURES,
  ]
    .filter(Boolean)
    .slice(0, 8) as string[];

  return (
    <section aria-labelledby="what-you-get-heading" className="min-w-0">
      <h2
        id="what-you-get-heading"
        className="text-[1.75rem] font-medium leading-[1.15em] tracking-[-0.03em] text-navy sm:text-[2rem]"
      >
        What you get
      </h2>
      <p className="mt-2 text-[0.95rem] text-muted">
        The kit that matters on this {vehicle.make} {vehicle.model}.
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex min-h-[6.75rem] flex-col justify-between gap-3 rounded-[20px] bg-[#ECF3F8] p-3.5 text-[0.84rem] font-semibold leading-snug text-[#002852]"
          >
            <FeatureIcon feature={feature} />
            {feature}
          </li>
        ))}
      </ul>
    </section>
  );
}

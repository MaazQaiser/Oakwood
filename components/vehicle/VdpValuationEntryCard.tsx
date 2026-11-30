"use client";

import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/forms/FormControls";
import { useVehicleDeal } from "@/components/vehicle/VehicleDealProvider";
import { getVdpValuationStartUrl } from "@/config/routes";
import { cn } from "@/lib/cn";
import { analyticsEvents, trackEvent } from "@/lib/analytics";
import {
  formatRegistration,
  mileageError,
  normaliseRegistration,
  parseMileage,
  registrationError,
} from "@/lib/part-exchange/validation";
import {
  VE_CARD_CTA,
  VE_VDP_HEADING,
  VE_VDP_MILES_LABEL,
  VE_VDP_MILES_PLACEHOLDER,
  VE_VDP_REG_LABEL,
  VE_VDP_REG_PLACEHOLDER,
  VE_VDP_SUPPORT,
} from "@/lib/valuation-entry/copy";

function formatMileageInput(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 6);
  if (!digits) {
    return "";
  }
  return Number(digits).toLocaleString("en-GB");
}

export function VdpValuationEntryCard({ className }: { className?: string }) {
  const router = useRouter();
  const { vehicle } = useVehicleDeal();
  const headingId = useId();
  const regId = useId();
  const milesId = useId();
  const [registration, setRegistration] = useState("");
  const [mileage, setMileage] = useState("");
  const [regError, setRegError] = useState<string>();
  const [mileError, setMileError] = useState<string>();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextReg = registrationError(registration);
    const nextMiles = mileageError(mileage);
    setRegError(nextReg);
    setMileError(nextMiles);
    if (nextReg || nextMiles) {
      return;
    }
    const miles = parseMileage(mileage);
    if (miles === undefined) {
      return;
    }
    trackEvent(analyticsEvents.pxStarted, {
      source: "vdp_valuation_entry",
      stockId: vehicle.stockId,
    });
    router.push(
      getVdpValuationStartUrl({
        registration: normaliseRegistration(registration),
        mileage: miles,
        stockId: vehicle.stockId,
      }),
    );
  }

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "w-full max-w-[28rem] overflow-hidden rounded-[20px] bg-gradient-to-br from-navy to-[var(--oak-navy-deep)] p-4 text-white shadow-[0_10px_28px_rgb(0_40_82/0.22)] md:p-5",
        className,
      )}
    >
      <h2 id={headingId} className="text-[1.15rem] font-semibold leading-snug tracking-[-0.02em] text-white">
        {VE_VDP_HEADING}
      </h2>
      <p className="mt-1.5 text-body-sm leading-relaxed text-white/85">{VE_VDP_SUPPORT}</p>

      <form className="mt-4" onSubmit={submit} noValidate>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor={regId} className="text-caption font-semibold text-white">
              {VE_VDP_REG_LABEL}
            </label>
            <Input
              id={regId}
              className="mt-1.5 h-12 min-h-12 border-transparent bg-white font-semibold tracking-wider text-navy uppercase placeholder:font-medium placeholder:tracking-normal placeholder:normal-case"
              value={registration}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              placeholder={VE_VDP_REG_PLACEHOLDER}
              error={Boolean(regError)}
              aria-describedby={regError ? `${regId}-error` : undefined}
              onChange={(event) => {
                setRegistration(formatRegistration(event.target.value));
                if (regError) setRegError(undefined);
              }}
            />
            {regError ? (
              <p id={`${regId}-error`} className="mt-1.5 text-caption text-[#ffd5d5]" role="alert">
                {regError}
              </p>
            ) : null}
          </div>

          <div className="min-w-0">
            <label htmlFor={milesId} className="text-caption font-semibold text-white">
              {VE_VDP_MILES_LABEL}
            </label>
            <Input
              id={milesId}
              className="mt-1.5 h-12 min-h-12 border-transparent bg-white text-navy"
              inputMode="numeric"
              autoComplete="off"
              value={mileage}
              placeholder={VE_VDP_MILES_PLACEHOLDER}
              error={Boolean(mileError)}
              aria-describedby={mileError ? `${milesId}-error` : undefined}
              onChange={(event) => {
                setMileage(formatMileageInput(event.target.value));
                if (mileError) setMileError(undefined);
              }}
            />
            {mileError ? (
              <p id={`${milesId}-error`} className="mt-1.5 text-caption text-[#ffd5d5]" role="alert">
                {mileError}
              </p>
            ) : null}
          </div>
        </div>

        <Button
          type="submit"
          variant="secondary"
          className="mt-4 min-h-12! w-full bg-[#FFD100]! text-navy! hover:bg-[#ffe14d]!"
        >
          {VE_CARD_CTA}
        </Button>
      </form>
    </section>
  );
}

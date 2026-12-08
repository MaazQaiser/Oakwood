"use client";

import { useState, useTransition, type ReactNode } from "react";
import { Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/forms/FormControls";
import { submitPriceDropAlert } from "@/features/alerts/actions";
import type { PriceAlertChannel } from "@/types/price-alert";
import type { VehicleDetail } from "@/types/vehicle-detail";

const CHANNEL_OPTIONS: { id: PriceAlertChannel; label: string; icon: ReactNode }[] = [
  { id: "email", label: "Email", icon: <Mail className="h-4 w-4" aria-hidden /> },
  { id: "sms", label: "SMS", icon: <MessageSquare className="h-4 w-4" aria-hidden /> },
  {
    id: "whatsapp",
    label: "WhatsApp",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#25D366]" fill="currentColor" aria-hidden>
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.03c-.24.68-1.2 1.26-1.97 1.42-.53.11-1.21.2-3.51-.75-2.95-1.22-4.84-4.21-4.99-4.4-.14-.2-1.19-1.58-1.19-3.02s.76-2.14 1.03-2.44c.27-.3.58-.37.78-.37h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.49s-.31.38-.44.51c-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.3 2.36 1.45.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.71.81 2 .96.3.15.49.22.56.34.07.13.07.73-.17 1.41z" />
      </svg>
    ),
  },
];

export function VehiclePriceDropAlert({ vehicle }: { vehicle: VehicleDetail }) {
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [channels, setChannels] = useState<PriceAlertChannel[]>(["email"]);
  const [message, setMessage] = useState<string>();
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  if (vehicle.availability !== "available") {
    return null;
  }

  function toggleChannel(channel: PriceAlertChannel) {
    setChannels((current) =>
      current.includes(channel)
        ? current.filter((item) => item !== channel)
        : [...current, channel],
    );
  }

  return (
    <section
      aria-labelledby="price-drop-alert-heading"
      className="rounded-[20px] border border-border bg-white px-4 py-4 md:px-5"
    >
      <h2 id="price-drop-alert-heading" className="text-body font-semibold text-ink">
        Tell me if the price drops
      </h2>
      <p className="mt-1 text-body-sm text-muted">
        Pick how we should reach you. This preview stores your alert until pricing alerts
        are connected live.
      </p>
      <form
        className="mt-4 space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          setError(undefined);
          setMessage(undefined);
          startTransition(async () => {
            const result = await submitPriceDropAlert({
              stockId: vehicle.stockId,
              email,
              telephone,
              channels,
            });
            if (result.ok) {
              setMessage(`Alert saved. Reference ${result.reference}.`);
              setEmail("");
              setTelephone("");
            } else {
              setError(result.error);
            }
          });
        }}
      >
        <fieldset>
          <legend className="text-label text-muted">Alert me by</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {CHANNEL_OPTIONS.map((option) => {
              const active = channels.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-[14px] px-3 text-body-sm ${
                    active
                      ? "bg-primary text-white"
                      : "bg-[#ECF3F8] text-ink ring-1 ring-[#E7EEF4]"
                  }`}
                  aria-pressed={active}
                  onClick={() => toggleChannel(option.id)}
                >
                  {option.icon}
                  {option.label}
                </button>
              );
            })}
          </div>
        </fieldset>
        {channels.includes("email") ? (
          <Field htmlFor="price-alert-email" label="Email">
            <Input
              id="price-alert-email"
              type="email"
              autoComplete="email"
              placeholder="name@email.com"
              className="!rounded-[14px]"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </Field>
        ) : null}
        {channels.includes("sms") || channels.includes("whatsapp") ? (
          <Field htmlFor="price-alert-phone" label="Mobile">
            <Input
              id="price-alert-phone"
              type="tel"
              autoComplete="tel"
              placeholder="07..."
              className="!rounded-[14px]"
              value={telephone}
              onChange={(event) => setTelephone(event.target.value)}
            />
          </Field>
        ) : null}
        <Button type="submit" disabled={pending} className="w-full sm:w-auto">
          {pending ? "Saving…" : "Create price drop alert"}
        </Button>
      </form>
      {message ? (
        <p className="mt-3 text-body-sm text-success" role="status">
          {message}
        </p>
      ) : null}
      {error ? (
        <p className="mt-3 text-body-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </section>
  );
}
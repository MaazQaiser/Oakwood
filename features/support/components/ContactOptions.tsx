"use client";

import type { ComponentType, SVGProps } from "react";
import { Container, Section } from "@/components/layout/Container";
import {
  IconCalendar,
  IconMessage,
  IconPhone,
  IconPin,
} from "@/components/ui/icons";
import { analyticsEvents, trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { toTelHref } from "@/lib/format/phone";
import {
  CONTACT_CALL,
  CONTACT_CALLBACK,
  CONTACT_CHAT_UNAVAILABLE,
  CONTACT_DIRECTIONS,
  CONTACT_MESSAGE,
  CONTACT_METHOD_TITLE,
  CONTACT_OUT_OF_HOURS,
  SUPPORT_CHAT_CONNECTED,
} from "@/lib/support/copy";

const boxClass =
  "group flex aspect-square flex-col items-center justify-center gap-3 rounded-2xl border border-[#D7E0E8] bg-white p-4 text-center no-underline shadow-sm transition hover:-translate-y-0.5 hover:border-[#002852] hover:bg-[#ECF3F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

function MethodIcon({
  icon: Icon,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}) {
  return (
    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#ECF3F8] text-[#002852] transition group-hover:bg-white">
      <Icon width={22} height={22} />
    </span>
  );
}

export function ContactOptions({
  telephone,
  directionsHref,
}: {
  telephone?: string;
  directionsHref: string;
}) {
  const track = (method: string) => {
    trackEvent(analyticsEvents.contactMethodClicked, { method });
  };

  return (
    <Section>
      <Container>
        <h2 id="contact-methods" className="text-h2">
          {CONTACT_METHOD_TITLE}
        </h2>
        <p className="mt-3 max-w-2xl text-body text-muted">{CONTACT_OUT_OF_HOURS}</p>
        {!SUPPORT_CHAT_CONNECTED ? (
          <p className="mt-2 max-w-2xl text-body-sm text-muted">
            {CONTACT_CHAT_UNAVAILABLE}
          </p>
        ) : null}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {telephone ? (
            <a
              href={toTelHref(telephone)}
              className={boxClass}
              onClick={() => track("call")}
            >
              <MethodIcon icon={IconPhone} />
              <span className="text-sm font-semibold text-navy sm:text-base">
                {CONTACT_CALL}
              </span>
            </a>
          ) : null}
          <a href="#contact-form" className={boxClass} onClick={() => track("message")}>
            <MethodIcon icon={IconMessage} />
            <span className="text-sm font-semibold text-navy sm:text-base">
              {CONTACT_MESSAGE}
            </span>
          </a>
          <a
            href="#contact-form"
            className={boxClass}
            onClick={() => {
              track("callback");
              trackEvent(analyticsEvents.callbackRequested, { source: "contact" });
            }}
          >
            <MethodIcon icon={IconCalendar} />
            <span className="text-sm font-semibold text-navy sm:text-base">
              {CONTACT_CALLBACK}
            </span>
          </a>
          <a
            href={directionsHref}
            className={cn(boxClass)}
            onClick={() => track("directions")}
          >
            <MethodIcon icon={IconPin} />
            <span className="text-sm font-semibold text-navy sm:text-base">
              {CONTACT_DIRECTIONS}
            </span>
          </a>
        </div>
      </Container>
    </Section>
  );
}

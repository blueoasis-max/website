"use client";

import { useState } from "react";
import { CalInline } from "@/components/booking/cal-inline";
import { Button } from "@/components/ui/button-link";
import { CONTACT_PAGE as copy } from "@/content/contact";
import { CONTACT } from "@/content/site";
import { track } from "@/lib/analytics";
import { CAL_LINK } from "@/lib/public-config";

/**
 * The Contact page's booking area. With Cal.com configured, one click shows
 * the calendar inline (nothing from Cal.com loads before that, as the privacy
 * policy says). Without it, an honest "coming soon" with the email address.
 */
export function ContactBooking() {
  const [shown, setShown] = useState(false);

  if (!CAL_LINK) {
    return (
      <div className="mt-3 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-2xl text-lg leading-relaxed">{copy.bookingNotLive}</p>
        <a
          href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Free strategy call")}`}
          className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-brand border border-outline px-6 font-semibold text-outline hover:bg-bg"
        >
          Email {CONTACT.email}
        </a>
      </div>
    );
  }

  if (!shown) {
    return (
      <div className="mt-3 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-2xl text-lg leading-relaxed">{copy.bookingLive}</p>
        <Button
          className="shrink-0"
          onClick={() => {
            setShown(true);
            track("booking_opened", { source: "contact-page", package: "" });
          }}
        >
          {copy.bookingShow}
        </Button>
      </div>
    );
  }

  return (
    <CalInline
      namespace="bo-contact"
      source="contact-page"
      className="mt-6 rounded-brand border border-line bg-bg"
    />
  );
}

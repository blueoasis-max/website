"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/content/site";
import { track } from "@/lib/analytics";
import { calNamespace, onCalEvent } from "@/lib/cal-embed";
import { CAL_PACKAGE_QUESTION } from "@/lib/cal-questions";
import { CAL_LINK, CAL_PAGE_URL } from "@/lib/public-config";

type Props = {
  /** Cal.com namespace; one per place the calendar appears. */
  namespace: string;
  /** Where the visitor started, logged with the booking (analytics and the lead log). */
  source: string;
  packageName?: string;
  className?: string;
};

const LOAD_TIMEOUT_MS = 15_000;

/**
 * The Cal.com booking calendar, inline. Times show in the visitor's own time
 * zone (Cal.com handles that). The package and source travel with the booking
 * as metadata, and the package also pre-fills the `package` booking question
 * (Cal.com pre-fills a question from a URL parameter named after its identifier).
 * If Cal.com can't load (offline, blocked), the visitor gets a direct link and
 * the email address instead of an empty box.
 */
export function CalInline({ namespace, source, packageName, className = "" }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !CAL_LINK) return;
    let booked = false;
    // No "ready" signal in time: keep the calendar if Cal.com's frame is there, otherwise offer the fallback.
    const timer = window.setTimeout(() => {
      const loaded = Boolean(host.querySelector("iframe"));
      setStatus((s) => (s === "loading" ? (loaded ? "ready" : "failed") : s));
    }, LOAD_TIMEOUT_MS);

    const off = onCalEvent(namespace, ({ type }) => {
      if (type === "linkReady" || type === "bookerReady") {
        window.clearTimeout(timer);
        setStatus("ready");
      } else if (type === "linkFailed") {
        window.clearTimeout(timer);
        setStatus("failed");
      } else if ((type === "bookingSuccessfulV2" || type === "bookingSuccessful") && !booked) {
        booked = true;
        track("booking_completed", { source, package: packageName ?? "" });
      }
    });

    const dark = document.documentElement.dataset.family === "dark";
    const cal = calNamespace(namespace);
    cal("ui", {
      theme: dark ? "dark" : "light",
      hideEventTypeDetails: false,
      cssVarsPerTheme: {
        // The site's filled buttons: Oasis Blue with white text by day, Sand with Deep Navy by night.
        light: { "cal-brand": "#004AAD", "cal-brand-text": "#FFFFFF" },
        dark: { "cal-brand": "#F3E6D3", "cal-brand-text": "#0B1F3F" },
      },
    });
    cal("inline", {
      elementOrSelector: host,
      calLink: CAL_LINK,
      config: {
        theme: dark ? "dark" : "light",
        "metadata[source]": source,
        ...(packageName ? { "metadata[package]": packageName, [CAL_PACKAGE_QUESTION]: packageName } : {}),
      },
    });

    return () => {
      off();
      window.clearTimeout(timer);
      host.replaceChildren();
    };
  }, [namespace, source, packageName]);

  return (
    <div className={className}>
      {status === "loading" ? (
        <p role="status" className="p-5 text-muted">
          Loading available times…
        </p>
      ) : null}
      {status === "failed" ? (
        <div role="alert" className="space-y-3 p-5">
          <p>The booking calendar didn&apos;t load. You can book on Cal.com directly, or email us.</p>
          <p className="flex flex-col gap-2 sm:flex-row sm:gap-6">
            <a
              href={CAL_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-link underline underline-offset-4"
            >
              Open the booking page<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={`mailto:${CONTACT.email}`} className="font-semibold text-link underline underline-offset-4">
              {CONTACT.email}
            </a>
          </p>
        </div>
      ) : null}
      <div ref={hostRef} className={status === "failed" ? "hidden" : "min-h-[28rem] w-full overflow-auto"} />
    </div>
  );
}

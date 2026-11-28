"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { buttonClasses } from "@/components/ui/button-link";
import { disableAnalytics, enableAnalytics, track } from "@/lib/analytics";
import { onOpenCookieSettings, saveConsent, useConsent, type ConsentChoice } from "@/lib/consent";
import { GA_MEASUREMENT_ID } from "@/lib/public-config";

/**
 * Cookie consent. Google Analytics loads only after the visitor accepts;
 * declining is the default and is as easy as accepting. Without a GA4 ID in
 * .env.local there is nothing to consent to, so no banner appears, and the
 * footer's "Cookie settings" just explains that.
 */
export function ConsentManager() {
  const consent = useConsent();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (consent === "granted" && GA_MEASUREMENT_ID) enableAnalytics();
    else if (consent === "denied") disableAnalytics();
  }, [consent]);

  // CTA clicks: any link or button marked data-cta="…" (dropped unless analytics is on).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-cta]");
      if (el) track("cta_click", { cta: el.getAttribute("data-cta") ?? "" });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  useEffect(
    () =>
      onOpenCookieSettings(() => {
        returnFocus.current = document.activeElement as HTMLElement | null;
        setSettingsOpen(true);
      }),
    [],
  );

  const firstVisit = Boolean(GA_MEASUREMENT_ID) && consent === null;
  const visible = consent !== undefined && (firstVisit || settingsOpen);
  // Before hydration the choice isn't known yet: the banner is in the HTML, hidden, and
  // the <head> script (src/lib/consent-script.ts) shows it at first paint if no choice is
  // stored, so it doesn't wait for React to start.
  const pending = consent === undefined && Boolean(GA_MEASUREMENT_ID);

  useEffect(() => {
    const root = document.documentElement;
    if (visible) root.dataset.consentOpen = "";
    else delete root.dataset.consentOpen;
    if (consent !== undefined) delete root.dataset.consentNeeded;
  }, [visible, consent]);

  useEffect(() => {
    if (settingsOpen) headingRef.current?.focus();
  }, [settingsOpen]);

  if (!visible && !pending) return null;

  const close = () => {
    setSettingsOpen(false);
    returnFocus.current?.focus();
  };
  const choose = (choice: ConsentChoice) => {
    saveConsent(choice);
    if (settingsOpen) close();
  };

  return (
    <section
      aria-labelledby="consent-title"
      onKeyDown={(e) => settingsOpen && e.key === "Escape" && close()}
      className={`${pending ? "bo-consent-pending " : ""}fixed inset-x-3 bottom-3 z-30 rounded-brand border border-line bg-surface p-5 text-ink shadow-[0_12px_40px_rgb(11_31_63/0.25)] sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-md`}
    >
      <h2
        id="consent-title"
        ref={headingRef}
        tabIndex={-1}
        className="font-heading text-lg font-semibold text-heading outline-none"
      >
        Cookies
      </h2>
      {GA_MEASUREMENT_ID ? (
        <>
          <p className="mt-2 text-sm leading-relaxed">
            We&apos;d like to use Google Analytics cookies to see how people use this site, so we can improve it.
            They stay off unless you accept. You can change your mind at any time with &ldquo;Cookie settings&rdquo; at
            the bottom of every page.{" "}
            <Link href="/privacy" className="font-semibold text-link underline underline-offset-4">
              Privacy policy
            </Link>
          </p>
          {consent ? (
            <p className="mt-2 text-sm font-semibold">
              Analytics cookies are currently {consent === "granted" ? "on" : "off"}.
            </p>
          ) : null}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={() => choose("granted")} className={buttonClasses("secondary", "w-full", "Accept analytics")}>
              Accept analytics
            </button>
            <button type="button" onClick={() => choose("denied")} className={buttonClasses("secondary", "w-full", "Decline")}>
              Decline
            </button>
          </div>
        </>
      ) : (
        <p className="mt-2 text-sm leading-relaxed">
          This site doesn&apos;t use analytics or advertising cookies. It only stores what it needs to work and your
          own choices (theme and animations), in your browser.{" "}
          <Link href="/privacy" className="font-semibold text-link underline underline-offset-4">
            Privacy policy
          </Link>
        </p>
      )}
      {settingsOpen ? (
        <button type="button" onClick={close} className="mt-3 min-h-11 text-sm font-semibold text-link underline underline-offset-4">
          Close
        </button>
      ) : null}
    </section>
  );
}

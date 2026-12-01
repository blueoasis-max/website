"use client";

import { useState } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { CalInline } from "@/components/booking/cal-inline";
import { buttonClasses } from "@/components/ui/button-link";
import { ASK_OASIS } from "@/content/ask-oasis";
import { PRICING } from "@/content/pricing";
import { CONTACT, MESSAGING } from "@/content/site";
import { track } from "@/lib/analytics";
import type { AskAction } from "@/lib/ask-oasis/protocol";
import { findPackage } from "@/lib/packages";
import { CAL_LINK } from "@/lib/public-config";
import { toneClass, toneFor } from "@/lib/tones";
import type { ChatMessage } from "./ask-oasis-provider";

const SOURCE = "ask-oasis";

/** An assistant reply: its text, then any buttons it asked for. */
export function AssistantReply({ message, inPanel }: { message: ChatMessage; inPanel: boolean }) {
  if (message.notice === "turn_limit") {
    return (
      <div className="space-y-3">
        <p>{ASK_OASIS.turnLimit}</p>
        <Actions actions={message.actions} inPanel={inPanel} messageId={message.id} />
      </div>
    );
  }
  if (message.status === "error") {
    return (
      <div className="space-y-3">
        <p>{ASK_OASIS.errors[message.error ?? "unavailable"]}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <BookCallButton source={SOURCE} variant="secondary" className="min-h-11 px-4 text-sm" />
          <a href={`mailto:${CONTACT.email}`} className="text-sm font-semibold text-link underline underline-offset-4">
            {CONTACT.email}
          </a>
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {message.text ? (
        <p className="whitespace-pre-line">
          {message.text}
          {message.truncated ? <span className="text-muted"> {ASK_OASIS.truncated}</span> : null}
        </p>
      ) : message.status === "streaming" ? (
        <p className="text-muted">
          <span aria-hidden="true" className="mr-2 inline-block size-2 animate-pulse rounded-full bg-current align-middle motion-reduce:animate-none" />
          {ASK_OASIS.typing}
        </p>
      ) : null}
      {message.status === "done" ? <Actions actions={message.actions} inPanel={inPanel} messageId={message.id} /> : null}
    </div>
  );
}

function Actions({ actions, inPanel, messageId }: { actions: AskAction[]; inPanel: boolean; messageId: string }) {
  if (!actions.length) return null;
  return (
    <div className="space-y-3">
      {actions.map((a, i) => {
        const key = `${a.type}-${i}`;
        if (a.type === "show_package") return <PackageCard key={key} packageId={a.packageId} />;
        if (a.type === "open_booking") return <BookingAction key={key} packageId={a.packageId} inPanel={inPanel} id={`${messageId}-${i}`} />;
        return <HandoffAction key={key} action={a} />;
      })}
    </div>
  );
}

function PackageCard({ packageId }: { packageId: string }) {
  const pkg = findPackage(packageId);
  if (!pkg) return null;
  return (
    <section aria-label={pkg.name} className={`bo-grad-top ${toneClass(toneFor(pkg.id))} rounded-brand border border-line bg-bg p-4 text-ink`}>
      <p className="font-heading text-lg font-semibold text-heading">{pkg.name}</p>
      <p className="text-sm text-muted">{pkg.note}</p>
      <p className="mt-2 font-heading text-xl font-bold text-heading">
        <span className="bo-grad-text">{pkg.priceLabel}</span>
      </p>
      {pkg.setupFee ? <p className="text-xs text-muted">{PRICING.setupFeeNote}</p> : null}
      <ul className="mt-3 space-y-1 text-sm">
        {pkg.highlights.map((h) => (
          <li key={h} className="flex gap-2">
            <span aria-hidden="true">–</span>
            {h}
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-muted">{ASK_OASIS.pricesMayChange}</p>
      <BookCallButton source={SOURCE} packageName={pkg.bookingName} className="mt-3 min-h-11 w-full px-4 text-sm">
        {PRICING.cta}
      </BookCallButton>
    </section>
  );
}

function BookingAction({ packageId, inPanel, id }: { packageId: string | null; inPanel: boolean; id: string }) {
  const pkg = findPackage(packageId);
  const [showCalendar, setShowCalendar] = useState(false);
  // In the chat panel the calendar opens right there; elsewhere (and before
  // Cal.com is set up) the button opens the site's booking dialog.
  if (inPanel && CAL_LINK) {
    if (showCalendar) {
      return (
        <CalInline
          namespace={`bo-chat-${id}`}
          source={SOURCE}
          packageName={pkg?.bookingName}
          className="overflow-hidden rounded-brand border border-line bg-bg"
        />
      );
    }
    return (
      <button
        type="button"
        className={buttonClasses("primary", "min-h-11 w-full px-4 text-sm", ASK_OASIS.showTimes)}
        onClick={() => {
          setShowCalendar(true);
          track("booking_opened", { source: SOURCE, package: pkg?.bookingName ?? "" });
        }}
      >
        {ASK_OASIS.showTimes}
      </button>
    );
  }
  return <BookCallButton source={SOURCE} packageName={pkg?.bookingName} className="min-h-11 w-full px-4 text-sm" />;
}

function handoffText(a: Extract<AskAction, { type: "handoff" }>) {
  return `Hello Blue Oasis,\n\n${a.summary}\n\nName: ${a.name}\nContact: ${a.contact}\n\n(Sent from Ask Oasis on blueoasis.me)`;
}

function HandoffAction({ action }: { action: Extract<AskAction, { type: "handoff" }> }) {
  const text = handoffText(action);
  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Request from ${action.name} (Ask Oasis)`)}&body=${encodeURIComponent(text)}`;
  const number = action.channel === "whatsapp" ? MESSAGING.whatsapp : action.channel === "sms" ? MESSAGING.sms : null;
  const direct =
    number && action.channel === "whatsapp"
      ? `https://wa.me/${number}?text=${encodeURIComponent(text)}`
      : number && action.channel === "sms"
        ? `sms:+${number}?&body=${encodeURIComponent(text)}`
        : null;

  return (
    <section aria-label={ASK_OASIS.personHeading} className="space-y-3 rounded-brand border border-line bg-bg p-4 text-ink">
      {direct ? (
        <a
          href={direct}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("primary", "min-h-11 w-full px-4 text-sm", ASK_OASIS.handoff[action.channel === "whatsapp" ? "whatsapp" : "sms"])}
        >
          {ASK_OASIS.handoff[action.channel === "whatsapp" ? "whatsapp" : "sms"]}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <>
          <p className="text-sm">{ASK_OASIS.handoff.notConnected[action.channel]}</p>
          <a href={mailto} className={buttonClasses("primary", "min-h-11 w-full px-4 text-sm", ASK_OASIS.handoff.email)}>
            {ASK_OASIS.handoff.email}
          </a>
          {action.channel !== "email" ? (
            <BookCallButton source={SOURCE} variant="secondary" className="min-h-11 w-full px-4 text-sm" />
          ) : null}
        </>
      )}
    </section>
  );
}

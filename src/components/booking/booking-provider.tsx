"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { CONTACT } from "@/content/site";
import { track } from "@/lib/analytics";

export type BookingRequest = {
  /** Where the visitor clicked, for analytics (e.g. "hero", "header", "pricing-card"). */
  source: string;
  /** Package the visitor is interested in, pre-selected in the booking tool. */
  packageName?: string;
};

type BookingContextValue = { open: (req: BookingRequest) => void };

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}

/** Booking tool embed URL. Unset until the founders choose and configure a tool. */
const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "";

function embedUrl(req: BookingRequest) {
  const url = new URL(BOOKING_URL);
  url.searchParams.set("utm_source", "website");
  url.searchParams.set("utm_content", req.source);
  if (req.packageName) url.searchParams.set("package", req.packageName);
  return url.toString();
}

function mailto(req: BookingRequest) {
  const subject = "Free strategy call";
  const body = req.packageName
    ? `Hello Blue Oasis,\n\nI'd like to book a free strategy call. I'm interested in: ${req.packageName}.\n\n`
    : "Hello Blue Oasis,\n\nI'd like to book a free strategy call.\n\n";
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * One booking dialog for the whole site. Every "Book" button opens it, so
 * configuring the booking tool (NEXT_PUBLIC_BOOKING_URL) lights up the site at
 * once. Until then the dialog says plainly that online booking isn't ready and
 * offers email and the contact page instead.
 */
export function BookingProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [request, setRequest] = useState<BookingRequest | null>(null);

  const open = useCallback((req: BookingRequest) => {
    setRequest(req);
    track("booking_opened", { source: req.source, package: req.packageName ?? "" });
    dialogRef.current?.showModal();
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <BookingContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="booking-title"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[min(40rem,calc(100vw-2rem))] max-w-none rounded-brand border border-line bg-bg p-0 text-ink backdrop:bg-navy/70"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line p-5 sm:p-6">
          <div>
            <h2 id="booking-title" className="font-heading text-xl font-semibold text-heading sm:text-2xl">
              Book your free strategy call
            </h2>
            {request?.packageName ? (
              <p className="mt-1 text-muted">You&apos;re interested in: {request.packageName}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={close}
            className="grid size-11 shrink-0 place-items-center rounded-brand text-heading hover:bg-alt"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 3l10 10M13 3 3 13" />
            </svg>
            <span className="sr-only">Close</span>
          </button>
        </div>

        {BOOKING_URL && request ? (
          <iframe
            title="Booking calendar"
            src={embedUrl(request)}
            className="h-[min(42rem,70vh)] w-full"
            loading="lazy"
          />
        ) : (
          <div className="space-y-5 p-5 sm:p-6">
            <p className="text-lg leading-relaxed">
              Online booking is being set up. In the meantime, email us and we&apos;ll arrange a time that suits you —
              the call is free and there&apos;s no obligation.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={mailto(request ?? { source: "dialog" })}
                className="inline-flex min-h-12 items-center justify-center rounded-brand bg-btn px-6 font-semibold text-btn-ink hover:bg-btn/88"
              >
                Email {CONTACT.email}
              </a>
              <a
                href="/contact"
                onClick={close}
                className="inline-flex min-h-12 items-center justify-center rounded-brand border border-btn2 px-6 font-semibold text-btn2 hover:bg-alt"
              >
                Go to the contact page
              </a>
            </div>
          </div>
        )}
      </dialog>
    </BookingContext.Provider>
  );
}

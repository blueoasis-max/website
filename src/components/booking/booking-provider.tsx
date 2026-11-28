"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { CONTACT } from "@/content/site";
import { track } from "@/lib/analytics";
import { CAL_LINK } from "@/lib/public-config";
import { CalInline } from "./cal-inline";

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

function mailto(req: BookingRequest) {
  const subject = "Free strategy call";
  const body = req.packageName
    ? `Hello Blue Oasis,\n\nI'd like to book a free strategy call. I'm interested in: ${req.packageName}.\n\n`
    : "Hello Blue Oasis,\n\nI'd like to book a free strategy call.\n\n";
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * One booking dialog for the whole site. Every "Book" button opens it, so
 * setting NEXT_PUBLIC_CAL_LINK in .env.local lights up the Cal.com calendar
 * everywhere at once. Until then the dialog says plainly that online booking
 * isn't ready and offers email and the contact page instead. The calendar
 * (and anything Cal.com sets) loads only while the dialog is open.
 */
export function BookingProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [request, setRequest] = useState<BookingRequest | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback((req: BookingRequest) => {
    setRequest(req);
    setIsOpen(true);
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
        onClose={() => setIsOpen(false)}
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

        {CAL_LINK ? (
          isOpen && request ? (
            <CalInline
              key={`${request.source}|${request.packageName ?? ""}`}
              namespace="bo-dialog"
              source={request.source}
              packageName={request.packageName}
              className="h-[min(42rem,75vh)] overflow-auto"
            />
          ) : null
        ) : (
          <div className="space-y-5 p-5 sm:p-6">
            <p className="text-lg leading-relaxed">
              Online booking is being set up. In the meantime, email us and we&apos;ll arrange a time that suits you —
              the call takes 30 minutes, it&apos;s free and there&apos;s no obligation.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={mailto(request ?? { source: "dialog" })}
                className="bo-btn bo-btn-primary inline-flex min-h-12 items-center justify-center rounded-brand bg-accent px-6 font-semibold text-accent-ink"
              >
                Email {CONTACT.email}
              </a>
              <a
                href="/contact"
                onClick={close}
                className="inline-flex min-h-12 items-center justify-center rounded-brand border border-outline px-6 font-semibold text-outline hover:bg-alt"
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

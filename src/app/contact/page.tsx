import type { Metadata } from "next";
import { BookCallButton } from "@/components/booking/book-call-button";
import { ContactForm } from "@/components/contact/contact-form";
import { Container, Eyebrow, Heading, Lead } from "@/components/ui/layout";
import { CONTACT_PAGE as copy } from "@/content/contact";
import { CONTACT } from "@/content/site";

export const metadata: Metadata = {
  title: "Book a free strategy call",
  description: copy.metaDescription,
  alternates: { canonical: "/contact" },
};

/** Booking tool embed URL. Unset until the founders choose and configure a tool. */
const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "";

export default function ContactPage() {
  return (
    <main id="main">
      <section aria-labelledby="contact-title" className="bg-bg pt-16 pb-10 sm:pt-24">
        <Container>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h1
            id="contact-title"
            className="mt-4 font-heading text-[2rem] leading-[1.1] font-bold text-heading sm:text-5xl lg:text-[3.5rem]"
          >
            {copy.title}
          </h1>
          <Lead className="mt-6 max-w-2xl">{copy.intro}</Lead>
        </Container>
      </section>

      <section aria-labelledby="booking-title" className="bg-bg pb-12">
        <Container>
          <div className="rounded-brand border border-line bg-alt p-6 sm:p-8">
            <Heading id="booking-title" size="md">
              {copy.bookingHeading}
            </Heading>
            {BOOKING_URL ? (
              <iframe
                title="Booking calendar"
                src={`${BOOKING_URL}${BOOKING_URL.includes("?") ? "&" : "?"}utm_source=website&utm_content=contact-page`}
                className="mt-6 h-[42rem] w-full rounded-brand border border-line bg-bg"
                loading="lazy"
              />
            ) : (
              <div className="mt-3 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <p className="max-w-2xl text-lg leading-relaxed">{copy.bookingNotLive}</p>
                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Free strategy call")}`}
                  className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-brand border border-btn2 px-6 font-semibold text-btn2 hover:bg-bg"
                >
                  Email {CONTACT.email}
                </a>
              </div>
            )}
          </div>
        </Container>
      </section>

      <section aria-labelledby="form-title" className="bg-bg pb-20 sm:pb-28">
        <Container className="grid gap-12 lg:grid-cols-[2fr_1fr] lg:gap-16">
          <div>
            <Heading id="form-title" size="md">
              {copy.formHeading}
            </Heading>
            <p className="mt-2 text-muted">{copy.formIntro}</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside aria-labelledby="details-title" className="space-y-6 lg:pt-14">
            <div className="rounded-brand border border-line bg-surface p-6">
              <h2 id="details-title" className="font-heading text-lg font-semibold text-heading">
                {copy.detailsHeading}
              </h2>
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="text-sm text-muted">Email</dt>
                  <dd>
                    <a href={`mailto:${CONTACT.email}`} className="font-semibold text-link underline underline-offset-4">
                      {CONTACT.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">Based in</dt>
                  <dd>{CONTACT.location}</dd>
                </div>
              </dl>
              <p className="mt-6 text-sm leading-relaxed text-muted">{copy.international}</p>
            </div>
            {BOOKING_URL ? <BookCallButton source="contact-aside" className="w-full" /> : null}
          </aside>
        </Container>
      </section>
    </main>
  );
}

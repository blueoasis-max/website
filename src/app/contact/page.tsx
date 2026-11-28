import type { Metadata } from "next";
import { ContactBooking } from "@/components/contact/contact-booking";
import { ContactForm } from "@/components/contact/contact-form";
import { Container, Eyebrow, Heading, Lead } from "@/components/ui/layout";
import { CONTACT_PAGE as copy } from "@/content/contact";
import { CONTACT } from "@/content/site";

export const metadata: Metadata = {
  title: "Book a free strategy call",
  description: copy.metaDescription,
  alternates: { canonical: "/contact" },
};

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
          <dl aria-label={copy.detailsHeading} className="mt-8 flex flex-col gap-x-10 gap-y-3 border-t border-line pt-6 sm:flex-row sm:flex-wrap">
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
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{copy.international}</p>
        </Container>
      </section>

      <section aria-labelledby="contact-booking-title" className="bg-bg pb-12">
        <Container>
          <div className="rounded-brand border border-line bg-alt p-6 sm:p-8">
            <Heading id="contact-booking-title" size="md">
              {copy.bookingHeading}
            </Heading>
            <ContactBooking />
          </div>
        </Container>
      </section>

      <section aria-labelledby="form-title" className="bg-bg pb-12 sm:pb-16">
        <Container>
          <ContactForm title={copy.formHeading} intro={copy.formIntro} />
        </Container>
      </section>
    </main>
  );
}

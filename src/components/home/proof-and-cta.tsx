import { BookCallButton } from "@/components/booking/book-call-button";
import { ButtonLink } from "@/components/ui/button-link";
import { Container, Eyebrow } from "@/components/ui/layout";
import { HOME_SECTIONS } from "@/content/home";

/** Proof uses only approved facts. Testimonials stay hidden until real ones exist. */
export function ProofSection() {
  const copy = HOME_SECTIONS.proof;
  return (
    <section aria-labelledby="proof-title" className="bg-alt py-16 sm:py-20">
      <Container>
        <Eyebrow id="proof-title">{copy.eyebrow}</Eyebrow>
        <dl className="mt-8 grid gap-10 sm:grid-cols-2">
          {copy.items.map((item) => (
            <div key={item.figure} className="border-t-2 border-btn pt-6">
              <dt className="font-heading text-4xl font-bold text-heading">{item.figure}</dt>
              <dd className="mt-3 max-w-md text-lg leading-relaxed">{item.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function FinalCta({ source }: { source: string }) {
  const copy = HOME_SECTIONS.finalCta;
  return (
    <section aria-labelledby="final-cta-title" className="bg-bg py-20 sm:py-28">
      <Container className="text-center">
        <h2
          id="final-cta-title"
          className="mx-auto max-w-[18ch] text-balance font-heading text-[2rem] leading-tight font-bold text-heading sm:text-5xl"
        >
          {copy.heading}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed sm:text-xl">{copy.body}</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <BookCallButton source={source} />
          <ButtonLink href="/pricing" variant="secondary" data-cta="final-see-pricing">
            See pricing
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

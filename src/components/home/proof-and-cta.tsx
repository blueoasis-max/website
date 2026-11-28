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
            <div key={item.figure} className="border-t-2 border-heading pt-6">
              <dt className="font-heading text-4xl font-bold text-heading">{item.figure}</dt>
              <dd className="mt-3 max-w-md text-lg leading-relaxed">{item.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

import { Eyebrow, Heading, Lead, Section } from "@/components/ui/layout";
import { COMPANY, DIFFERENTIATORS } from "@/content/company";
import { HOME_SECTIONS } from "@/content/home";

export function WhySection() {
  const copy = HOME_SECTIONS.why;
  return (
    <Section labelledBy="why-title">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <Heading id="why-title" className="mt-4">
            {copy.heading}
          </Heading>
          <Lead className="mt-6">{COMPANY.difference}</Lead>
        </div>
        <ol className="divide-y divide-line border-y border-line">
          {DIFFERENTIATORS.map((d, i) => (
            <li key={d.title} className="grid grid-cols-[3rem_1fr] gap-4 py-7 sm:grid-cols-[4rem_1fr]">
              <span aria-hidden="true" className="font-heading text-lg font-semibold text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-heading text-xl font-semibold text-heading">{d.title}</h3>
                <p className="mt-2 text-lg leading-relaxed">{d.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

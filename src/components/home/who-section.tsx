import { Eyebrow, Heading, Section } from "@/components/ui/layout";
import { AUDIENCE } from "@/content/company";
import { HOME_SECTIONS } from "@/content/home";
import { PRICING } from "@/content/pricing";

export function WhoSection() {
  const copy = HOME_SECTIONS.who;
  return (
    <Section labelledBy="who-title">
      <Eyebrow>{copy.eyebrow}</Eyebrow>
      <Heading id="who-title" className="mt-4 max-w-[26ch]">
        {copy.heading}
      </Heading>

      <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-10">
        <div className="lg:col-span-2">
          <p className="text-xl leading-relaxed">Any industry, anywhere — where the owner makes the decisions, and the business is:</p>
          <ul className="mt-6 space-y-3 text-lg">
            {AUDIENCE.primarySignals.map((s) => (
              <li key={s} className="flex gap-3">
                <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-heading" />
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-8 border-t border-line pt-6">
            <p className="font-semibold text-heading">{copy.industriesLabel}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {PRICING.industries.map((i) => (
                <li key={i} className="rounded-full border border-line px-3 py-1 text-sm">
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8 border-t border-line pt-6 text-lg leading-relaxed text-muted">
            We also work with {AUDIENCE.secondary.charAt(0).toLowerCase() + AUDIENCE.secondary.slice(1)}
          </p>
        </div>

        <aside aria-labelledby="who-international" className="rounded-brand border border-line bg-surface p-6 sm:p-8">
          <h3 id="who-international" className="font-heading text-lg font-semibold text-heading">
            Working with us from the US, UK, Canada or Australia
          </h3>
          <ul className="mt-4 space-y-3">
            {AUDIENCE.international.map((s) => (
              <li key={s} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-heading" />
                {s}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}

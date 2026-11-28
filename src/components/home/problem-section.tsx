import { Eyebrow, Heading, Section } from "@/components/ui/layout";
import { ExternalLink } from "@/components/ui/text-link";
import { HOME_SECTIONS } from "@/content/home";
import { stat } from "@/content/stats";

export function ProblemSection() {
  const copy = HOME_SECTIONS.problem;
  const lead = stat(copy.leadStat);
  const supporting = copy.supportingStats.map(stat);

  return (
    <Section labelledBy="problem-title">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-20">
        <div>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <Heading id="problem-title" className="mt-4 max-w-[20ch]">
            {copy.heading}
          </Heading>
        </div>
        <figure className="border-l-4 border-heading pl-6 sm:pl-8">
          <p aria-hidden="true" className="font-heading text-6xl font-bold leading-none text-heading sm:text-7xl">
            {lead.figure}
          </p>
          <p className="mt-4 text-xl leading-relaxed sm:text-2xl">
            <span className="sr-only">{lead.figure} </span>
            {lead.claim}.
          </p>
          <figcaption className="mt-3 text-sm text-muted">
            Source: <ExternalLink href={lead.url}>{lead.source}</ExternalLink>
          </figcaption>
        </figure>
      </div>

      <ul className="mt-14 grid gap-8 border-t border-line pt-10 sm:grid-cols-2">
        {supporting.map((s) => (
          <li key={s.id} className="flex gap-5">
            <span className="w-24 shrink-0 font-heading text-3xl font-bold text-heading">{s.figure}</span>
            <div>
              <p className="text-lg leading-relaxed">{s.claim}.</p>
              <p className="mt-1 text-sm text-muted">
                Source: <ExternalLink href={s.url}>{s.source}</ExternalLink>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

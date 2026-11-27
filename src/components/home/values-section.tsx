import { Eyebrow, Heading, Section } from "@/components/ui/layout";
import { VALUES } from "@/content/company";
import { HOME_SECTIONS } from "@/content/home";

/** The five values spell OASIS, echoing the logo's wide geometric capitals. */
export function ValuesSection() {
  const copy = HOME_SECTIONS.values;
  return (
    <Section tone="alt" labelledBy="values-title">
      <Eyebrow>{copy.eyebrow}</Eyebrow>
      <Heading id="values-title" className="mt-4">
        {copy.heading}
      </Heading>
      <ol className="mt-12 grid gap-px overflow-hidden rounded-brand border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
        {VALUES.map((v, i) => (
          <li key={`${v.letter}-${i}`} className="flex gap-5 bg-surface p-6 sm:block sm:p-7">
            <span
              aria-hidden="true"
              className="block w-10 shrink-0 font-heading text-4xl font-bold leading-none text-heading sm:w-auto sm:text-5xl"
            >
              {v.letter}
            </span>
            <div>
              <h3 className="font-heading text-lg font-semibold text-heading sm:mt-5">{v.name}</h3>
              <p className="mt-2 leading-relaxed">{v.meaning}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

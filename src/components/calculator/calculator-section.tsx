import { Eyebrow, Heading, Lead, Section } from "@/components/ui/layout";
import { CALCULATOR as copy } from "@/content/calculator";
import { MissedEnquiryCalculator } from "./missed-enquiry-calculator";

export function CalculatorSection({ source, tone = "alt" }: { source: string; tone?: "base" | "alt" }) {
  return (
    <Section tone={tone} labelledBy={`${source}-calc-title`} id="calculator">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start lg:gap-16">
        <div>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <Heading id={`${source}-calc-title`} className="mt-4">
            {copy.heading}
          </Heading>
          <Lead className="mt-5">{copy.intro}</Lead>
        </div>
        <MissedEnquiryCalculator source={source} />
      </div>
    </Section>
  );
}

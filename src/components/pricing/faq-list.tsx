import { JsonLd } from "@/components/seo/json-ld";
import { PRICING_FAQS } from "@/content/faqs";

/**
 * Plain, crawlable questions and answers (no accordion), with FAQPage
 * structured data. Visually quiet, lower on the page.
 */
export function FaqList() {
  return (
    <>
      <dl className="divide-y divide-line border-y border-line">
        {PRICING_FAQS.map((f) => (
          <div key={f.id} id={`faq-${f.id}`} className="scroll-mt-28 py-6 sm:grid sm:grid-cols-[1fr_1.4fr] sm:gap-10">
            <dt className="font-heading text-lg font-semibold text-heading">{f.question}</dt>
            <dd className="mt-2 leading-relaxed sm:mt-0">{f.answer}</dd>
          </div>
        ))}
      </dl>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: PRICING_FAQS.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
    </>
  );
}

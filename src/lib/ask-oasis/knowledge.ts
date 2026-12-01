import { approvedTestimonial, confirmedResults, publicLines, WORK_PAGES } from "@/content/clients";
import { AUDIENCE, COMPANY, DIFFERENTIATORS, FOUNDERS, VALUES } from "@/content/company";
import { PRICING_FAQS } from "@/content/faqs";
import { AUTOMATION_CHANNELS, AUTOMATION_FIT } from "@/content/offers";
import { CUSTOM, formatPackagePrice, GETTING_STARTED, HOW_WE_WORK, PRICING, SERVICES } from "@/content/pricing";
import { CONTACT } from "@/content/site";
import { STATS } from "@/content/stats";

/**
 * The approved facts Ask Oasis may use, generated from the same content files
 * the pages render (src/content/*, services.json). Change a price or a line
 * there and the assistant knows on the next deploy. Nothing here is written
 * for the assistant alone, so it can't drift from the site.
 */

const list = (items: readonly string[]) => items.map((i) => `- ${i}`).join("\n");

function services() {
  return SERVICES.map((svc) => {
    const packages = svc.packages
      .map((p) =>
        [
          `### ${svc.shortName} ${p.tier} (package id: ${p.id})`,
          `Price: ${formatPackagePrice(p)}${p.setupFee ? ` — ${PRICING.setupFeeNote.toLowerCase()} (no amount is published; never quote one)` : ""}`,
          `Best for: ${p.bestFor}`,
          `Includes:\n${list(p.includes)}`,
          `Not included:\n${list(p.notIncluded)}`,
          `Optional add-ons (quoted separately):\n${list(p.addOns)}`,
        ].join("\n"),
      )
      .join("\n\n");
    return [`## ${svc.name}`, `Outcome: ${svc.outcome}`, svc.note ?? null, packages].filter(Boolean).join("\n");
  }).join("\n\n");
}

/**
 * Clients and projects with a write-up (clients.json), with no results or quotes unless they are confirmed
 * there.
 */
function clientsKnowledge() {
  if (!WORK_PAGES.length) return "- No client work, case studies or client testimonials are published yet.";
  const lines = WORK_PAGES.map((c) => {
    const results = confirmedResults(c).map((r) => `${r.metric}: ${r.before ? `${r.before} → ` : ""}${r.after}${r.period ? ` (${r.period})` : ""}, source: ${r.source}`);
    const quote = approvedTestimonial(c);
    return [
      `  - ${c.name} (${c.industry}, ${c.location}). Services: ${publicLines(c.services).join(", ")}. Page: https://blueoasis.me/work/${c.id}`,
      results.length ? `    Confirmed results: ${results.join("; ")}` : "    No published results.",
      quote ? `    Approved quote: "${quote.quote}" (${quote.name}, ${quote.role})` : null,
    ]
      .filter(Boolean)
      .join("\n");
  });
  return `- Brands we've worked with:\n${lines.join("\n")}\n- Mention only these clients, and only the results and quotes listed here.`;
}

export function buildKnowledge(): string {
  return `## Company
- Name: ${COMPANY.name} (${COMPANY.descriptor}). Website: https://blueoasis.me
- What we are: ${COMPANY.whatWeAre}
- Positioning: ${COMPANY.positioning}
- Tagline: ${COMPANY.tagline}
- Headquarters: ${COMPANY.headquarters}. Markets: ${COMPANY.markets}.
- Experience: ${COMPANY.experience}.
- What makes us different: ${COMPANY.difference}
- Value proposition: ${COMPANY.valueProposition}
- Mission: ${COMPANY.mission}
- Vision: ${COMPANY.vision}
- Founders: ${FOUNDERS.map((f) => `${f.name} (${f.title})`).join(", ")}. No further biography is published.
- Values (the OASIS values):
${VALUES.map((v) => `  - ${v.name}: ${v.meaning}`).join("\n")}
- Why Blue Oasis:
${DIFFERENTIATORS.map((d) => `  - ${d.title}: ${d.body}`).join("\n")}
${clientsKnowledge()}
Blue Oasis is not a hospitality-only business; it works with businesses in every industry.

## Who we help
- ${AUDIENCE.primary}
${list(AUDIENCE.primarySignals)}
- Also: ${AUDIENCE.secondary}
- For US and international clients:
${list(AUDIENCE.international)}

## The free strategy call
The entry point for every new client: 30 minutes, free, no obligation. Blue Oasis learns about the business and recommends a service and package. A free call does not include implementation, a full audit or a detailed project plan; a paid advisory session or discovery workshop may be recommended for projects that need detailed planning. There is no online checkout or payment on the website.

## Services and packages
${PRICING.intro}
Industries: ${PRICING.industries.join(", ")} (and others; not hospitality-only).
There are six services. Five have Starter, Growth and Premium packages; the sixth is custom projects.

${services()}

How AI lead follow-up works (AI Automation & Business Systems):
${(SERVICES.find((x) => x.id === "automation")?.howItWorks ?? []).map((s) => `- ${s.step}: ${s.body}`).join("\n")}
${AUTOMATION_FIT}
Channels in ${AUTOMATION_CHANNELS.NG.market}: ${AUTOMATION_CHANNELS.NG.list.join(", ")}. ${AUTOMATION_CHANNELS.NG.fees}
Channels in the ${AUTOMATION_CHANNELS.US.market}: ${AUTOMATION_CHANNELS.US.list.join(", ")}. ${AUTOMATION_CHANNELS.US.fees}

## ${CUSTOM.name} (package id: ${CUSTOM.id})
${CUSTOM.outcome}
Price: ${CUSTOM.price}. ${CUSTOM.quoteNote}
Example projects:
${list(CUSTOM.examples)}
How custom projects work:
${CUSTOM.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join("\n")}

## Getting started
${GETTING_STARTED.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join("\n")}

## How we work (general policies)
${HOW_WE_WORK.map((p) => `- ${p.title}: ${p.body}`).join("\n")}

## Pricing notes
- All prices are in US dollars. ${PRICING.disclaimer} All prices are proposed and may change.
- Every package button says "${PRICING.cta}".

## Common questions
${PRICING_FAQS.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n")}

## Contact
- Email: ${CONTACT.email} (the only email to share). Location: ${CONTACT.location}.
- WhatsApp, phone and social media handles aren't published yet.

## Approved statistics (always name the source)
${STATS.map((s) => `- ${s.figure} ${s.claim}. Source: ${s.source} (${s.url})`).join("\n")}`;
}

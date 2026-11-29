import { approvedTestimonial, confirmedResults, publicLines, SHOWN_CLIENTS } from "@/content/clients";
import { AUDIENCE, COMPANY, DIFFERENTIATORS, FOUNDERS, VALUES } from "@/content/company";
import { PRICING_FAQS } from "@/content/faqs";
import { AI_FOLLOW_UP, GROWTH_RETAINERS, ONBOARDING_STEPS, RETAINER_AREAS } from "@/content/offers";
import { formatPrice, PRICING, type PriceCell } from "@/content/pricing";
import { CONTACT } from "@/content/site";
import { STATS } from "@/content/stats";

/**
 * The approved facts Ask Oasis may use, generated from the same content files
 * the pages render (src/content/*, pricing.json). Change a price or a line
 * there and the assistant knows on the next deploy. Nothing here is written
 * for the assistant alone, so it can't drift from the site.
 */

const usd = (p: PriceCell | null | undefined) => formatPrice(p) ?? "not set";

const list = (items: readonly string[]) => items.map((i) => `- ${i}`).join("\n");

function aiPackages() {
  return PRICING.aiPackages
    .map((p) => {
      const lines = [
        `### ${p.name} (package id: ${p.id}) — ${p.billing}`,
        `Price: ${usd(p.price)}`,
        p.listPrice ? `List price after the founding offer: ${usd(p.listPrice)}` : null,
        p.priceNote ? `Note: ${p.priceNote}` : null,
        `Includes:\n${list(p.includes)}`,
      ];
      return lines.filter(Boolean).join("\n");
    })
    .join("\n\n");
}

function rateCard() {
  return PRICING.rateCard.items.map((i) => `- ${i.item}: ${usd(i.price)}`).join("\n");
}

function retainers() {
  const labels = PRICING.retainers.featureLabels;
  return PRICING.retainers.tiers
    .map((t) => {
      const features = (Object.keys(labels) as (keyof typeof labels)[])
        .map((k) => `- ${labels[k]}: ${t.features[k] ?? "Not included"}`)
        .join("\n");
      return [
        `### ${t.name} (package id: ${t.id})`,
        `Best for: ${t.bestFor}`,
        `Price: ${usd(t.price)}${t.adSpendSeparate ? ` (${PRICING.retainers.adSpendNote.toLowerCase()})` : ""}`,
        features,
      ].join("\n");
    })
    .join("\n\n");
}

/**
 * Brands the team has worked with: only clients the founders have shown (clients.json), with no results or
 * quotes unless they are confirmed there. Nothing about hidden clients.
 */
function clientsKnowledge() {
  if (!SHOWN_CLIENTS.length) return "- No client work, case studies or client testimonials are published yet.";
  const lines = SHOWN_CLIENTS.map((c) => {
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
  return `- Brands our team has worked with (describe them this way; some work was done before Blue Oasis was formed):\n${lines.join("\n")}\n- Mention only these clients, and only the results and quotes listed here.`;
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
The entry point for every new client: 30 minutes, free, no obligation. Blue Oasis learns about the business and recommends a package. After the call the client is invoiced, then onboarding begins. There is no online checkout or payment on the website. Don't confuse it with the paid advisory session or the paid discovery workshop (part of Premium).

## Offer A: ${AI_FOLLOW_UP.name} — "${AI_FOLLOW_UP.headline}"
${AI_FOLLOW_UP.summary}
Path: ${AI_FOLLOW_UP.path}.
How it works:
${AI_FOLLOW_UP.howItWorks.map((s) => `- ${s.step}: ${s.body}`).join("\n")}
${AI_FOLLOW_UP.firstFit}
Channels in ${AI_FOLLOW_UP.channels.NG.market}: ${AI_FOLLOW_UP.channels.NG.list.join(", ")}. ${AI_FOLLOW_UP.channels.NG.fees}
Channels in the ${AI_FOLLOW_UP.channels.US.market}: ${AI_FOLLOW_UP.channels.US.list.join(", ")}. ${AI_FOLLOW_UP.channels.US.fees}

${aiPackages()}

Founding offer: ${PRICING.foundingOffer.headline}. ${PRICING.foundingOffer.detail}

${PRICING.rateCard.title}:
${rateCard()}

## Offer B: ${GROWTH_RETAINERS.name} — "${GROWTH_RETAINERS.headline}"
${GROWTH_RETAINERS.summary}
Areas:
${RETAINER_AREAS.map((a) => `- ${a.label}: ${a.body}`).join("\n")}

${retainers()}

## Add-ons (${PRICING.addOns.note.toLowerCase()})
${list(PRICING.addOns.items)}

## How onboarding works
${ONBOARDING_STEPS.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join("\n")}

## Pricing notes
- ${PRICING.disclaimer} All prices are tentative.
- Every package button says "${PRICING.cta}".

## Common questions
${PRICING_FAQS.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n")}

## Contact
- Email: ${CONTACT.email} (the only email to share). Location: ${CONTACT.location}.
- WhatsApp, phone and social media handles aren't published yet.

## Approved statistics (always name the source)
${STATS.map((s) => `- ${s.figure} ${s.claim}. Source: ${s.source} (${s.url})`).join("\n")}`;
}

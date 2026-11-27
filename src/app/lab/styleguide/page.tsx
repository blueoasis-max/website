import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { FullLogo } from "@/components/brand/logo";
import { SiteHeader } from "@/components/site/site-header";
import { ThemeSwitch } from "@/components/theme/theme-switch";
import { Button } from "@/components/ui/button-link";
import { Badge, Card, Container, Eyebrow, Heading, Lead } from "@/components/ui/layout";
import { TextLink } from "@/components/ui/text-link";
import type { Stage } from "@/lib/lagos-time";
import { SITE_TOKENS, siteCssVars, type SiteTokens } from "@/lib/theme";

export const metadata: Metadata = {
  title: "Style guide",
  robots: { index: false, follow: false },
};

const STAGES: { stage: Stage; label: string; when: string }[] = [
  { stage: "dawn", label: "Dawn", when: "05:00–08:00 Lagos" },
  { stage: "day", label: "Day", when: "08:00–17:00 Lagos · Light choice" },
  { stage: "dusk", label: "Dusk", when: "17:00–20:00 Lagos" },
  { stage: "night", label: "Night", when: "20:00–05:00 Lagos · Dark choice" },
];

const ROLES: (keyof SiteTokens)[] = ["bg", "alt", "surface", "ink", "muted", "heading", "link", "line", "btn", "btnInk", "btn2", "focus"];

function Specimen({ title }: { title: string }) {
  return (
    <div className="space-y-6">
      <FullLogo title={null} className="w-44 text-heading" />
      <div>
        <Eyebrow>Growth &amp; automations</Eyebrow>
        <h3 className="mt-3 font-heading text-[2rem] leading-tight font-bold text-heading">{title}</h3>
        <Lead className="mt-3">Strategy first. Results always.</Lead>
      </div>
      <p className="text-base leading-relaxed">
        Body text in Inter. We run your social, ads and email as one system, and show the numbers every month.{" "}
        <TextLink href="/pricing">See pricing</TextLink>.
      </p>
      <p className="text-base text-muted">Secondary text — notes, captions and small print.</p>
      <div className="flex flex-wrap gap-3">
        <Button>Book a free strategy call</Button>
        <Button variant="secondary">See pricing</Button>
      </div>
      <Card className="space-y-3">
        <Badge>Founding price</Badge>
        <Heading as="h4" size="sm">
          Card heading
        </Heading>
        <p className="text-muted">Cards sit on the surface colour with a hairline border.</p>
      </Card>
      <div className="rounded-brand bg-alt p-4 text-sm">Alternate band colour</div>
    </div>
  );
}

export default function StyleGuidePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="py-12">
        <Container className="space-y-6">
          <Eyebrow>Internal · not public</Eyebrow>
          <h1 className="font-heading text-[2rem] font-bold text-heading sm:text-5xl">Style guide</h1>
          <Lead>
            Brand tokens and building blocks in each Lagos-time palette. Colours are roles, not raw values, so every
            component follows the theme.
          </Lead>
          <div className="flex items-center gap-3 text-heading">
            <span className="text-sm font-semibold">Live theme for this page:</span>
            <ThemeSwitch />
          </div>
        </Container>

        <Container className="mt-12 grid gap-6 lg:grid-cols-2">
          {STAGES.map(({ stage, label, when }) => (
            <section
              key={stage}
              aria-label={`${label} palette`}
              style={{ ...siteCssVars(SITE_TOKENS[stage]), "--focus-ring": "rgb(var(--c-focus))" } as CSSProperties}
              className="rounded-brand border border-line bg-bg p-6 text-ink sm:p-8"
            >
              <p className="mb-6 text-sm font-semibold text-muted">
                {label} · {when}
              </p>
              <Specimen title={`${label} palette`} />
              <ul className="mt-8 grid grid-cols-4 gap-2 text-xs sm:grid-cols-6">
                {ROLES.map((role) => (
                  <li key={role} className="space-y-1">
                    <span
                      className="block h-8 rounded-[4px] border border-line"
                      style={{ background: `rgb(${SITE_TOKENS[stage][role].join(" ")})` }}
                    />
                    <span className="text-muted">{role}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </Container>
      </main>
    </>
  );
}

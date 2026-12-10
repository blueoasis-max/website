"use client";

import { Instrument_Serif, Inter_Tight } from "next/font/google";
import { usePathname } from "next/navigation";
import { useBooking } from "@/components/booking/booking-provider";
import { FullLogo } from "@/components/brand/logo";
import { CookieSettingsButton } from "@/components/consent/cookie-settings-button";
import { PauseToggle } from "@/components/motion/pause-toggle";
import { CONTACT, CTA, FOOTER_CTA, LEGAL_NAV, NAV, POSITIONING_LINE, SOCIALS } from "@/content/site";
import { FOOTER_DAY, FOOTER_NIGHT } from "@/lib/footer-palettes";
import { useResolvedTheme } from "@/lib/use-theme";
import { LagosStatus } from "./lagos-status";
import MeadowRiseFooter, { type MeadowSocial, type MeadowSocialIcon } from "./meadow-rise-footer";

// The faces the founders' footer names first. Not preloaded: the footer is below the fold.
const sans = Inter_Tight({ subsets: ["latin"], display: "swap", preload: false });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", display: "swap", preload: false });

/** Social networks the footer has icons for. TikTok has none yet, so it waits for one. */
const ICONS: Partial<Record<string, MeadowSocialIcon>> = { LinkedIn: "linkedin", Instagram: "instagram" };

/** Analytics source for the footer's booking button, e.g. "pricing-final". */
function sourceFor(pathname: string) {
  const page = pathname.split("/").filter(Boolean)[0] ?? "home";
  return `${page}-final`;
}

/**
 * The site footer, with the closing call to action: the founders' "Meadow Rise
 * Footer" (cta.md), used as is (build document, section 6, motion moment 5).
 * Its hills are in brand colours (founders, 28 November 2026, instead of the
 * component's green): Mist to Oasis Blue to Deep Navy by day, a moonlit blue range
 * at night (src/lib/footer-palettes.ts). Blue Oasis content
 * comes from src/content/site.ts. The newsletter signup is off: there is no
 * newsletter or sign-up list yet (turn on with `newsletter` and `onSubscribe`).
 */
export function SiteFooter() {
  const pathname = usePathname();
  const { open } = useBooking();
  const source = sourceFor(pathname);
  const dark = useResolvedTheme()?.family === "dark";

  const socials: MeadowSocial[] = SOCIALS.flatMap((s) => {
    const icon = ICONS[s.label];
    return s.href && icon ? [{ icon, href: s.href, label: s.label }] : [];
  });

  return (
    <MeadowRiseFooter
      name="Blue Oasis"
      className="max-lg:pb-20"
      palette={dark ? FOOTER_NIGHT : FOOTER_DAY}
      brandHref="/"
      logo={<FullLogo title={null} className="h-auto w-[170px]" />}
      heading={FOOTER_CTA.headingLines.map((line, i) => (i === FOOTER_CTA.accentLine ? `*${line}*` : line)).join("\n")}
      subheading={FOOTER_CTA.body}
      cta={{
        label: CTA.primary,
        href: "/contact",
        dataCta: source,
        onClick: (e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
          e.preventDefault();
          open({ source });
        },
      }}
      tagline={POSITIONING_LINE}
      brandExtra={<LagosStatus />}
      newsletter={false}
      columns={[
        { title: "Explore", links: NAV.map((n) => ({ label: n.label, href: n.href })) },
        {
          title: "Contact",
          links: [
            { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
            { label: FOOTER_CTA.audit.label, href: FOOTER_CTA.audit.href },
            { label: FOOTER_CTA.secondary, href: "/pricing" },
          ],
        },
      ]}
      socials={socials}
      copyright="© Blue Oasis. All rights reserved."
      legal={LEGAL_NAV.map((l) => ({ label: l.label, href: l.href }))}
      bottomExtra={
        <>
          <PauseToggle className="-ml-3 text-[12px]! font-medium! underline-offset-4 hover:underline" />
          <CookieSettingsButton className="cursor-pointer underline-offset-4 hover:underline" />
        </>
      }
      fontFamily={`${sans.style.fontFamily}, "Inter", system-ui, sans-serif`}
      serifFamily={`${serif.style.fontFamily}, Georgia, serif`}
    />
  );
}

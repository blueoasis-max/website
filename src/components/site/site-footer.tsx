import Link from "next/link";
import { FullLogo } from "@/components/brand/logo";
import { CookieSettingsButton } from "@/components/consent/cookie-settings-button";
import { PauseToggle } from "@/components/motion/pause-toggle";
import { CONTACT, LEGAL_NAV, NAV, POSITIONING_LINE, SOCIALS } from "@/content/site";
import { LagosStatus } from "./lagos-status";

const linkClass = "rounded-[4px] text-mist underline-offset-4 hover:text-white hover:underline";

/** Always Deep Navy with the reversed (white) logo, whatever the theme. */
export function SiteFooter() {
  const socials = SOCIALS.filter((s): s is { label: string; href: string } => Boolean(s.href));
  return (
    <footer className="bg-navy text-mist [--focus-ring:#fff]">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-5">
          <Link href="/" aria-label="Blue Oasis home" className="inline-block rounded-brand p-1">
            <FullLogo title={null} className="h-auto w-[190px] text-white" />
          </Link>
          <p className="max-w-sm text-lg leading-relaxed text-white">{POSITIONING_LINE}</p>
          <LagosStatus className="text-sm" />
        </div>

        <nav aria-label="Footer">
          <h2 className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-white">Explore</h2>
          <ul className="mt-4 space-y-3">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-white">Contact</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                {CONTACT.email}
              </a>
            </li>
            <li>{CONTACT.location}</li>
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 pt-6 pb-24 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:pb-6">
          <p>© Blue Oasis</p>
          <PauseToggle className="-ml-3 self-start text-mist hover:bg-white/10 hover:text-white sm:ml-0 sm:self-auto" />
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className={`${linkClass} cursor-pointer`} />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Wordmark } from "@/components/brand/logo";
import { PauseToggle } from "@/components/motion/pause-toggle";
import { ButtonLink } from "@/components/ui/button-link";

/**
 * Temporary header for the hero experiment. Full navigation, mobile menu and
 * theme switch arrive in the site-shell phase.
 */
export function SiteHeader({ tone = "onLight" }: { tone?: "onLight" | "onDark" }) {
  const onDark = tone === "onDark";
  return (
    <header
      className={`${onDark ? "absolute inset-x-0 top-0 z-20 text-white [--focus-ring:#fff]" : "relative border-b border-mist bg-white text-primary"}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-8">
        <Link href="/" aria-label="Blue Oasis home" className="rounded-brand p-1">
          <Wordmark title={null} className="h-auto w-[150px] sm:w-[176px]" />
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <PauseToggle className={onDark ? "text-white hover:bg-white/10" : "text-primary hover:bg-mist"} />
          <div className="hidden lg:block">
            <ButtonLink href="/contact" variant={onDark ? "primaryOnDark" : "primary"}>
              Book a free strategy call
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}

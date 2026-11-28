import { AskBar } from "@/components/ask-oasis/ask-bar";
import { RingIcon } from "@/components/brand/logo";
import { Container } from "@/components/ui/layout";
import { HERO_CHIPS } from "@/content/ask-oasis";
import { HOME_HERO } from "@/content/home";

/**
 * The Home Ask Oasis bar, directly under the hero (the founders' hero layout
 * has no room for it inside). Shows a visibly inactive bar until Ask Oasis is
 * configured.
 */
export function AskBand() {
  return (
    <section aria-label={HOME_HERO.askOasis.label} className="border-b border-line bg-bg py-8 sm:py-10">
      <Container className="max-w-3xl">
        <AskBar tone="page" source="hero" chips={HERO_CHIPS} fallback={<AskOasisComingSoon />} />
      </Container>
    </section>
  );
}

/** The ask bar until Ask Oasis is configured: visibly not live yet. */
function AskOasisComingSoon() {
  const copy = HOME_HERO;
  return (
    <div className="flex items-center gap-3 rounded-brand border border-line bg-surface p-2 pl-4">
      <RingIcon title={null} className="size-5 shrink-0 text-heading" />
      <label htmlFor="ask-oasis-hero" className="sr-only">
        {copy.askOasis.label}
      </label>
      <input
        id="ask-oasis-hero"
        type="text"
        disabled
        placeholder={copy.askOasis.placeholder}
        className="min-w-0 flex-1 bg-transparent py-2 text-base text-ink placeholder:text-muted disabled:cursor-not-allowed"
      />
      <span className="shrink-0 rounded-[6px] bg-alt px-3 py-2 text-sm font-semibold text-heading">
        <span className="sr-only">{copy.askOasis.label}: </span>
        {copy.askOasis.status}
      </span>
    </div>
  );
}

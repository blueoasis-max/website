import { AskBar } from "@/components/ask-oasis/ask-bar";
import { ChatComingSoon } from "@/components/ask-oasis/chat-ui";
import { Container } from "@/components/ui/layout";
import { HERO_CHIPS } from "@/content/ask-oasis";
import { HOME_HERO } from "@/content/home";

/**
 * The Home Ask Oasis chat window, directly under the hero (the founders' hero
 * layout has no room for it inside). Shows a visibly inactive window until Ask
 * Oasis is configured.
 */
export function AskBand() {
  const copy = HOME_HERO.askOasis;
  return (
    <section aria-label={copy.label} className="bo-ask-band border-b border-line py-12 sm:py-16">
      <Container>
        <AskBar
          className="mx-auto max-w-2xl"
          source="hero"
          chips={HERO_CHIPS}
          fallback={
            <div className="mx-auto max-w-2xl">
              <ChatComingSoon
              inputId="ask-oasis-hero"
              label={copy.label}
              placeholder={copy.placeholder}
              status={copy.status}
              message={copy.comingSoon}
              />
            </div>
          }
        />
      </Container>
    </section>
  );
}

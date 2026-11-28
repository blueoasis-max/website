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
    <section aria-label={copy.label} className="border-b border-line bg-bg py-10 sm:py-14">
      <Container className="max-w-3xl">
        <AskBar
          source="hero"
          chips={HERO_CHIPS}
          fallback={
            <ChatComingSoon
              inputId="ask-oasis-hero"
              label={copy.label}
              placeholder={copy.placeholder}
              status={copy.status}
              message={copy.comingSoon}
            />
          }
        />
      </Container>
    </section>
  );
}

import { BookCallButton } from "@/components/booking/book-call-button";
import { Component as LuminaInteractiveList, type LuminaSlide } from "@/components/ui/lumina-interactive-list";
import { Container, Eyebrow, Lead } from "@/components/ui/layout";
import { WORK_COPY, type Client } from "@/content/clients";
import { LogoLoop } from "./logo-loop";
import { Testimonials } from "./testimonials";
import { WorkGrid } from "./work-grid";

/**
 * The Work page body: the founders' slider (one slide per client with a cover image), then the heading,
 * the logo loop and the filterable project grid, then testimonials (hidden until three are approved).
 * `preview` is the private /lab/clients page, which shows every client.
 */
export function WorkView({ clients, preview = false }: { clients: readonly Client[]; preview?: boolean }) {
  const slides: LuminaSlide[] = clients
    .filter((c) => c.gallery.length)
    .map((c) => ({
      title: c.name,
      description: c.about,
      media: c.gallery[0].src,
      href: preview ? `/lab/clients/${c.id}` : `/work/${c.id}`,
      linkLabel: "View the project",
    }));

  return (
    <main id="main">
      {preview ? (
        <p role="note" className="bg-[#fff4d6] px-4 py-3 text-center text-sm font-semibold text-[#3d2a00]">
          {WORK_COPY.previewNote}
        </p>
      ) : null}

      {slides.length ? <LuminaInteractiveList slides={slides} label="Featured work" /> : null}

      <section aria-labelledby="work-title" className="bg-bg pt-16 pb-20 sm:pt-20 sm:pb-24">
        <Container>
          <Eyebrow>{WORK_COPY.eyebrow}</Eyebrow>
          <h1 id="work-title" className="mt-4 font-heading text-[2rem] leading-[1.1] font-bold text-heading sm:text-5xl">
            {WORK_COPY.title}
          </h1>
          {clients.length ? (
            <Lead className="mt-5 max-w-2xl">{WORK_COPY.intro}</Lead>
          ) : (
            <div className="mt-8 max-w-2xl">
              <Lead>{WORK_COPY.empty}</Lead>
              <BookCallButton source="work-empty" className="mt-6" />
            </div>
          )}
        </Container>

        {clients.length ? (
          <>
            <div className="mt-10">
              <LogoLoop clients={clients} preview={preview} framed={false} />
            </div>
            <Container className="mt-12">
              <WorkGrid clients={clients} preview={preview} />
              <div className="mt-14">
                <BookCallButton source={preview ? "work-preview" : "work"} />
              </div>
            </Container>
          </>
        ) : null}
      </section>

      {preview ? null : <Testimonials />}
    </main>
  );
}

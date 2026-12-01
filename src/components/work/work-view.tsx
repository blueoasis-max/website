import { BookCallButton } from "@/components/booking/book-call-button";
import { Component as LuminaInteractiveList, type LuminaSlide } from "@/components/ui/lumina-interactive-list";
import { Container, Eyebrow, Lead } from "@/components/ui/layout";
import { hasSnapshot, LOGO_CLIENTS, logoSlide, WORK_COPY, type Client } from "@/content/clients";
import { LogoLoop } from "./logo-loop";
import { Testimonials } from "./testimonials";
import { WorkGrid } from "./work-grid";

/**
 * The Work page: heading; "Brands we've worked with" (the founders' Lumina slider showing only the client
 * logo files, then the moving strip with every client); Projects (filterable cards); testimonials last
 * (hidden until three are approved).
 */
export function WorkView({ clients, projects }: { clients: readonly Client[]; projects: readonly Client[] }) {
  const slides: LuminaSlide[] = LOGO_CLIENTS.map((c) => ({
    title: c.name,
    description: c.about,
    media: logoSlide(c),
    ...(hasSnapshot(c) ? { href: `/work/${c.id}`, linkLabel: "View our work" } : {}),
  }));

  return (
    <main id="main">
      <section aria-labelledby="work-title" className="bg-bg pt-16 sm:pt-20">
        <Container>
          <Eyebrow>{WORK_COPY.eyebrow}</Eyebrow>
          <h1 id="work-title" className="mt-4 font-heading text-[2rem] leading-[1.1] font-bold text-heading sm:text-5xl">
            {WORK_COPY.title}
          </h1>
          <Lead className="mt-5 max-w-2xl">{WORK_COPY.intro}</Lead>
        </Container>
      </section>

      <section aria-labelledby="clients-title" className="bg-bg pt-14 pb-16 sm:pt-16 sm:pb-20">
        <Container>
          <h2 id="clients-title" className="font-heading text-2xl leading-tight font-semibold text-heading sm:text-3xl">
            {WORK_COPY.clientsTitle}
          </h2>
        </Container>
        {slides.length ? (
          <div className="mt-8">
            <LuminaInteractiveList slides={slides} label="Client logos" />
          </div>
        ) : null}
        <div className="mt-10">
          <LogoLoop clients={clients} framed={false} />
        </div>
      </section>

      <section aria-labelledby="projects-title" className="border-t border-line bg-bg pt-14 pb-20 sm:pt-16 sm:pb-24">
        <Container>
          <h2 id="projects-title" className="font-heading text-2xl leading-tight font-semibold text-heading sm:text-3xl">
            {WORK_COPY.projectsTitle}
          </h2>
          <div className="mt-8">
            <WorkGrid projects={projects} />
          </div>
          <div className="mt-14">
            <BookCallButton source="work" />
          </div>
        </Container>
      </section>

      <Testimonials />
    </main>
  );
}

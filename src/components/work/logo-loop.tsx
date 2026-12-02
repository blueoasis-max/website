import { Container, Eyebrow } from "@/components/ui/layout";
import { WORK_COPY, type Client } from "@/content/clients";
import { ClientLogo } from "./client-logo";

/** Seconds per logo at about 40 px/s (160 px tile + 24 px gap). */
const SECONDS_PER_LOGO = 4.6;

/**
 * "Brands we've worked with" on Home: a slow, endless row of client logos (or name tiles). Pauses on hover
 * and keyboard focus; still and wrapping for reduced motion and the Pause control (CSS in globals.css).
 * Since the Work page was archived (founders, 2 December 2026; archive/work-page.md), the tiles are not
 * links; the archive has the version that opened each client's snapshot.
 */
export function LogoLoop({ clients }: { clients: readonly Client[] }) {
  if (!clients.length) return null;

  const set = (hidden: boolean) => (
    <ul className="bo-loop-set" aria-hidden={hidden || undefined} inert={hidden || undefined}>
      {clients.map((c, i) => (
        <li key={c.id}>
          <span className="bo-logo-tile block rounded-brand" role="img" aria-label={c.name}>
            <ClientLogo client={c} tone={i % 5} />
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="logo-loop-title" className="border-y border-line bg-bg py-10 sm:py-12">
      <Container>
        <Eyebrow id="logo-loop-title" className="text-center">
          {WORK_COPY.loopLabel}
        </Eyebrow>
      </Container>
      <div className="mt-6">
        <div className="bo-loop" style={{ ["--loop-duration" as string]: `${Math.max(20, clients.length * SECONDS_PER_LOGO)}s` }}>
          <div className="bo-loop-track">
            {set(false)}
            {set(true)}
          </div>
        </div>
      </div>
    </section>
  );
}

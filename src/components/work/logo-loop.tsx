"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { Container, Eyebrow } from "@/components/ui/layout";
import { loopClients, WORK_COPY, type Client } from "@/content/clients";
import { ClientLogo } from "./client-logo";
import { ClientSnapshot } from "./client-snapshot";

/** Seconds per logo at about 40 px/s (160 px tile + 24 px gap). */
const SECONDS_PER_LOGO = 4.6;

/**
 * "Brands our team has worked with": a slow, endless row of client logos. Each logo is a button that opens
 * that client's project snapshot in a drawer. Pauses on hover and keyboard focus; still and wrapping for
 * reduced motion and the Pause control (CSS in globals.css). Renders nothing until a client is shown.
 *
 * `preview` (the private /lab/clients page) shows every client, including hidden ones.
 */
export function LogoLoop({
  clients,
  preview = false,
  framed = true,
}: {
  clients: readonly Client[];
  preview?: boolean;
  /** Wrap in its own titled band (Home); false when the page already has a heading (Work). */
  framed?: boolean;
}) {
  const shown = loopClients(clients, preview);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Client | null>(null);
  if (!shown.length) return null;

  const open = (c: Client) => {
    setActive(c);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const pageHref = (c: Client) => (preview ? `/lab/clients/${c.id}` : `/work/${c.id}`);

  const set = (hidden: boolean) => (
    <ul className="bo-loop-set" aria-hidden={hidden || undefined} inert={hidden || undefined}>
      {shown.map((c) => (
        <li key={c.id}>
          <button
            type="button"
            className="bo-logo-tile block rounded-brand"
            aria-label={`View our work with ${c.name}`}
            onClick={() => open(c)}
            tabIndex={hidden ? -1 : undefined}
          >
            <ClientLogo client={c} preview={preview} />
          </button>
        </li>
      ))}
    </ul>
  );

  const loop = (
    <div className="bo-loop" style={{ ["--loop-duration" as string]: `${Math.max(20, shown.length * SECONDS_PER_LOGO)}s` }}>
      <div className="bo-loop-track">
        {set(false)}
        {set(true)}
      </div>
    </div>
  );

  return (
    <>
      {framed ? (
        <section aria-labelledby="logo-loop-title" className="border-y border-line bg-bg py-10 sm:py-12">
          <Container>
            <Eyebrow id="logo-loop-title" className="text-center">
              {WORK_COPY.loopLabel}
            </Eyebrow>
          </Container>
          <div className="mt-6">{loop}</div>
        </section>
      ) : (
        loop
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="snapshot-title"
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="bo-drawer overflow-y-auto border border-line bg-bg p-0 text-ink backdrop:bg-navy/70"
      >
        {active ? (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <ClientLogo client={active} preview={preview} className="!h-14 !w-28 max-sm:!hidden" />
                <div>
                  <h2 id="snapshot-title" className="font-heading text-xl leading-tight font-semibold text-heading">
                    {active.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    {active.industry} · {active.location}
                  </p>
                </div>
              </div>
              <button type="button" onClick={close} className="inline-flex min-h-11 shrink-0 items-center rounded-brand px-3 font-semibold text-link underline underline-offset-4">
                {WORK_COPY.snapshot.close}
              </button>
            </div>

            <div className="mt-6">
              <ClientSnapshot client={active} level={3} />
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
              <BookCallButton source={`client-snapshot-${active.id}`} onOpen={close} />
              <Link href={pageHref(active)} className="inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">
                {WORK_COPY.snapshot.open}
              </Link>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}

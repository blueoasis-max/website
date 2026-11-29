"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { matchesFilter, publicLines, WORK_FILTERS, type Client, type WorkFilterId } from "@/content/clients";
import { ClientLogo } from "./client-logo";

/** Project cards with service filters. Filters with no matching project are left out. */
export function WorkGrid({ clients, preview = false }: { clients: readonly Client[]; preview?: boolean }) {
  const [filter, setFilter] = useState<WorkFilterId>("all");
  const filters = WORK_FILTERS.filter((f) => f.id === "all" || clients.some((c) => matchesFilter(c, f.id)));
  const visible = clients.filter((c) => matchesFilter(c, filter));
  const href = (c: Client) => (preview ? `/lab/clients/${c.id}` : `/work/${c.id}`);

  return (
    <div>
      {filters.length > 2 ? (
        <div role="group" aria-label="Filter by service" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors ${
                filter === f.id ? "border-heading bg-heading text-bg" : "border-line text-heading hover:bg-alt"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((c) => {
          const cover = c.gallery[0];
          return (
            <li key={c.id}>
              <Link
                href={href(c)}
                className="group flex h-full flex-col overflow-hidden rounded-brand border border-line bg-surface transition-shadow hover:shadow-lg"
              >
                <span className="relative block aspect-[4/3] bg-alt">
                  {cover ? (
                    <Image src={cover.src} alt="" fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <ClientLogo client={c} preview={preview} />
                    </span>
                  )}
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="font-heading text-lg font-semibold text-heading group-hover:underline">{c.name}</span>
                  <span className="mt-1 text-sm text-muted">{c.industry}</span>
                  <span className="mt-4 flex flex-wrap gap-1.5">
                    {publicLines(c.services).slice(0, 3).map((s) => (
                      <span key={s} className="rounded-[6px] border border-line px-2 py-0.5 text-xs font-semibold text-heading">
                        {s}
                      </span>
                    ))}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

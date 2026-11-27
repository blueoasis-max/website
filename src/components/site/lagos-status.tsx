"use client";

import { STATUS } from "@/content/site";
import { useLagosMinute } from "@/lib/use-theme";

function hhmm(minute: number) {
  return `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
}

/**
 * Lagos status line. Shows the studio / out-of-hours messages only once
 * working hours are confirmed and Ask Oasis is live (see STATUS in
 * src/content/site.ts); until then, just the time in Lagos.
 */
export function LagosStatus({ className = "" }: { className?: string }) {
  const minute = useLagosMinute();
  if (minute < 0) return <p className={className}>Based in Lagos, Nigeria</p>;

  const hours = STATUS.workingHours;
  let message: string | null = null;
  if (hours) {
    const open = minute >= hours.start && minute < hours.end;
    if (open) message = STATUS.inStudio;
    else if (STATUS.askOasisLive) message = STATUS.outOfHours;
  }

  return (
    <p className={className}>
      <span aria-hidden="true" className="mr-2 inline-block size-2 rounded-full bg-accent align-middle" />
      {message ?? (
        <>
          It&apos;s <time>{hhmm(minute)}</time> in Lagos, Nigeria
        </>
      )}
    </p>
  );
}

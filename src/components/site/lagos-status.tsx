"use client";

import { STATUS } from "@/content/site";
import { lagosWeekday } from "@/lib/lagos-time";
import { useLagosMinute } from "@/lib/use-theme";

function hhmm(minute: number) {
  return `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
}

/**
 * Lagos status line: "We're in the studio" during working hours (Mon–Fri
 * 9:00–17:00 Lagos). Outside them, the Ask Oasis message once the assistant is
 * live; until then, the time in Lagos. See STATUS in src/content/site.ts.
 */
export function LagosStatus({ className = "" }: { className?: string }) {
  const minute = useLagosMinute();
  if (minute < 0) return <p className={className}>Based in Lagos, Nigeria</p>;

  const hours = STATUS.workingHours;
  let message: string | null = null;
  if (hours) {
    const open = hours.days.includes(lagosWeekday()) && minute >= hours.start && minute < hours.end;
    if (open) message = STATUS.inStudio;
    else if (STATUS.askOasisLive) message = STATUS.outOfHours;
  }

  return (
    <p className={className}>
      <span aria-hidden="true" className="mr-2 inline-block size-2 rounded-full bg-accent align-middle night:bg-highlight" />
      {message ?? (
        <>
          It&apos;s <time>{hhmm(minute)}</time> in Lagos, Nigeria
        </>
      )}
    </p>
  );
}

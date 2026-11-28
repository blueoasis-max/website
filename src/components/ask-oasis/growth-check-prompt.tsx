"use client";

import { Button } from "@/components/ui/button-link";
import { SERVICES_PAGE } from "@/content/pages";
import { GROWTH_CHECK_PROMPT } from "@/lib/ask-oasis/protocol";
import { useAskOasis } from "./ask-oasis-provider";

/** "Take the 60-second Growth check": starts it in the chat panel, or explains it's coming soon. */
export function GrowthCheckPrompt({ className = "" }: { className?: string }) {
  const { enabled, busy, send } = useAskOasis();
  if (!enabled) return <p className={`max-w-2xl text-lg ${className}`}>{SERVICES_PAGE.growthCheck}</p>;
  return (
    <div className={`flex max-w-3xl flex-col gap-4 sm:flex-row sm:items-center ${className}`}>
      <p className="text-lg">{SERVICES_PAGE.growthCheckLive}</p>
      <Button
        variant="secondary"
        disabled={busy}
        className="shrink-0"
        onClick={() => send(GROWTH_CHECK_PROMPT, { source: "services-growth-check", openPanel: true })}
      >
        {SERVICES_PAGE.growthCheckButton}
      </Button>
    </div>
  );
}

"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { RingIcon } from "@/components/brand/logo";
import { gradientFor } from "@/components/ui/button-link";
import { ASK_OASIS } from "@/content/ask-oasis";
import { useAskOasis } from "./ask-oasis-provider";

// The panel's code loads only when someone opens it, so it never slows the page.
const ChatPanel = dynamic(() => import("./chat-panel"), { ssr: false });

/**
 * The Ask Oasis chat bubble, on every page once Ask Oasis is configured. Also
 * holds the one live region that reads finished replies to screen readers.
 */
export function ChatLauncher() {
  const { enabled, panelOpen, openPanel, closePanel, announcement } = useAskOasis();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // When the panel closes, return focus to the bubble (only if focus was in the panel).
  useEffect(() => {
    if (wasOpen.current && !panelOpen) {
      const active = document.activeElement;
      if (!active || active === document.body || !document.contains(active)) buttonRef.current?.focus();
    }
    wasOpen.current = panelOpen;
  }, [panelOpen]);

  if (!enabled) return null;

  return (
    <>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
      {panelOpen ? (
        <ChatPanel onClose={() => { closePanel(); buttonRef.current?.focus(); }} />
      ) : null}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={panelOpen}
        aria-haspopup="dialog"
        onClick={() => (panelOpen ? closePanel() : openPanel("bubble"))}
        className={`bo-ask-launcher bo-btn bo-g-${gradientFor(ASK_OASIS.openChat)} fixed right-4 bottom-20 z-30 inline-flex min-h-12 items-center gap-2 px-4 font-semibold lg:bottom-6 lg:right-6 ${panelOpen ? "max-sm:hidden" : ""}`}
      >
        <RingIcon title={null} className="size-5" />
        {ASK_OASIS.openChat}
        <span className="sr-only">, {ASK_OASIS.aiLabel}</span>
      </button>
    </>
  );
}

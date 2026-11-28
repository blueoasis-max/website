"use client";

import { openCookieSettings } from "@/lib/consent";

/** Footer "Cookie settings": reopens the cookie choices on any page. */
export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie settings
    </button>
  );
}

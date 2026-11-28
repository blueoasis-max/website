"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { CTA } from "@/content/site";

/**
 * Sticky "Book a call" bar on phones and tablets. Appears once the visitor has
 * scrolled past the first screen (the hero already has the button), and is
 * hidden on the contact page, which is the booking page itself.
 */
export function MobileBookBar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Past most of the first screen — or, on short pages, most of the way down.
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 0 && window.scrollY >= Math.min(window.innerHeight * 0.6, maxScroll * 0.8));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (pathname === "/contact") return null;

  return (
    <div
      inert={!scrolled}
      aria-hidden={!scrolled}
      className={`bo-book-bar fixed inset-x-0 bottom-0 z-20 border-t border-line bg-bg/95 p-3 lg:hidden ${scrolled ? "" : "invisible"}`}
    >
      <BookCallButton source="mobile-sticky" className="w-full">
        {CTA.short}
      </BookCallButton>
    </div>
  );
}

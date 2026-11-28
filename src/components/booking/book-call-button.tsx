"use client";

import type { ReactNode } from "react";
import { buttonClasses, labelOf, type ButtonVariant } from "@/components/ui/button-link";
import { CTA } from "@/content/site";
import { useBooking } from "./booking-provider";

type Props = {
  source: string;
  packageName?: string;
  variant?: ButtonVariant;
  className?: string;
  children?: ReactNode;
  onOpen?: () => void;
};

/**
 * Opens the booking dialog. It is a real link to /contact, so it still works
 * before JavaScript loads or if it fails.
 */
export function BookCallButton({ source, packageName, variant = "primary", className = "", children, onOpen }: Props) {
  const { open } = useBooking();
  return (
    <a
      href="/contact"
      data-no-ripple
      data-cta={source}
      className={buttonClasses(variant, className, labelOf(children ?? CTA.primary))}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        onOpen?.();
        open({ source, packageName });
      }}
    >
      {children ?? CTA.primary}
    </a>
  );
}

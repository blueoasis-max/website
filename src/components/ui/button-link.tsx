import Link from "next/link";
import type { ComponentProps } from "react";

export type ButtonVariant = "primary" | "secondary";

const BASE =
  "bo-btn inline-flex min-h-12 items-center justify-center gap-2 rounded-brand px-6 text-center text-base font-semibold disabled:cursor-not-allowed disabled:opacity-60";

// The hover and focus effect (a soft gradient fill with a glow beneath, adapted
// from button.md) lives in globals.css under .bo-btn; each variant sets its colours.
const VARIANTS: Record<ButtonVariant, string> = {
  // Filled buttons in calm brand colours (Oasis Blue with white text by day, Sand with
  // Deep Navy text by night; the founders asked on 28 Nov 2026 for less Tangerine), and
  // outline buttons in Oasis Blue by day, Sky Blue by night (Blue_Oasis_Colours.md).
  primary: "bo-btn-primary bg-cta text-cta-ink",
  secondary: "bo-btn-secondary border border-outline text-outline",
};

export function buttonClasses(variant: ButtonVariant = "primary", className = "") {
  return `${BASE} ${VARIANTS[variant]} ${className}`;
}

type Props = ComponentProps<typeof Link> & { variant?: ButtonVariant };

export function ButtonLink({ variant = "primary", className = "", ...props }: Props) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function Button({ variant = "primary", className = "", type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}

import Link from "next/link";
import type { ComponentProps } from "react";

export type ButtonVariant = "primary" | "secondary" | "primaryOnDark" | "secondaryOnDark";

const BASE =
  "bo-btn inline-flex min-h-12 items-center justify-center gap-2 rounded-brand px-6 text-center text-base font-semibold disabled:cursor-not-allowed disabled:opacity-60";

// The hover and focus effect (a soft gradient fill with a glow beneath, adapted
// from button.md) lives in globals.css under .bo-btn; each variant sets its colours.
const VARIANTS: Record<ButtonVariant, string> = {
  // Follow the site theme (Oasis Blue by day, white by night).
  primary: "bo-btn-primary bg-btn text-btn-ink",
  secondary: "bo-btn-secondary border border-btn2 text-btn2",
  // Always on the dark hero background.
  primaryOnDark: "bo-btn-primary-on-dark bg-white text-primary",
  secondaryOnDark: "bo-btn-secondary-on-dark border border-white/80 text-white",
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

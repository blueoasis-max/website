import Link from "next/link";
import type { ComponentProps } from "react";

export type ButtonVariant = "primary" | "secondary" | "primaryOnDark" | "secondaryOnDark";

const BASE =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-brand px-6 text-center text-base font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
  // Follow the site theme (Oasis Blue by day, white by night).
  primary: "bg-btn text-btn-ink hover:bg-btn/88",
  secondary: "border border-btn2 text-btn2 hover:bg-alt",
  // Always on the dark hero water.
  primaryOnDark: "bg-white text-primary hover:bg-mist",
  secondaryOnDark: "border border-white/80 text-white hover:bg-white/10",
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

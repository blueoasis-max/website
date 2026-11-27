import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "primaryOnDark" | "secondaryOnDark";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-[#003d8f]",
  secondary: "border border-primary text-primary hover:bg-mist",
  primaryOnDark: "bg-white text-primary hover:bg-mist",
  secondaryOnDark: "border border-white/80 text-white hover:bg-white/10",
};

type Props = ComponentProps<typeof Link> & { variant?: Variant };

export function ButtonLink({ variant = "primary", className = "", ...props }: Props) {
  return (
    <Link
      className={`inline-flex min-h-12 items-center justify-center rounded-brand px-6 text-base font-semibold transition-colors duration-150 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}

import Link from "next/link";
import { isValidElement, type ComponentProps, type ReactNode } from "react";

/** Kept for callers; every button now has the same button.md look (globals.css, .bo-btn). */
export type ButtonVariant = "primary" | "secondary" | "primaryOnDark" | "secondaryOnDark";

const BASE =
  "bo-btn inline-flex min-h-12 items-center justify-center gap-2 px-6 text-center font-semibold disabled:cursor-not-allowed disabled:opacity-60";

/**
 * Which of button.md's five gradients a button gets (.bo-g-0 to .bo-g-4: Home purple,
 * Video blue, Photo orange, Share green-aqua, Tym pink). The founders asked for the
 * file's mix (28 November 2026); each label always gets the same one, so a button looks
 * the same wherever it appears. The main call to action takes the blue, the one closest
 * to Oasis Blue.
 */
const FIXED: Record<string, number> = {
  "book a free strategy call": 1,
  "see pricing": 0,
};

export function gradientFor(label: string | undefined, variant: ButtonVariant = "primary"): number {
  const key = (label ?? "").trim().toLowerCase();
  if (!key) return variant === "secondary" || variant === "secondaryOnDark" ? 0 : 1;
  if (key in FIXED) return FIXED[key];
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return h % 5;
}

/** The visible text of a button's children (for choosing its gradient). */
export function labelOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(labelOf).join("");
  if (isValidElement<{ children?: ReactNode; className?: string }>(node)) {
    // Skip screen-reader-only text, and the alternative label of a responsive pair
    // (e.g. <span class="xl:hidden">short</span><span class="hidden xl:inline">long</span>).
    const classes = node.props.className?.split(/\s+/) ?? [];
    if (classes.includes("sr-only") || classes.includes("hidden")) return "";
    return labelOf(node.props.children);
  }
  return "";
}

export function buttonClasses(variant: ButtonVariant = "primary", className = "", label?: string) {
  return `${BASE} bo-g-${gradientFor(label, variant)} ${className}`;
}

type Props = ComponentProps<typeof Link> & { variant?: ButtonVariant };

export function ButtonLink({ variant = "primary", className = "", ...props }: Props) {
  return <Link className={buttonClasses(variant, className, labelOf(props.children))} {...props} />;
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function Button({ variant = "primary", className = "", type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className, labelOf(props.children))} {...props} />;
}

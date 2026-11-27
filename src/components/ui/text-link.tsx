import Link from "next/link";
import type { ComponentProps } from "react";

const CLASSES =
  "font-semibold text-link underline decoration-1 underline-offset-4 hover:decoration-2";

/** Internal link in running text. Always underlined, so it never relies on colour alone. */
export function TextLink({ className = "", ...props }: ComponentProps<typeof Link>) {
  return <Link className={`${CLASSES} ${className}`} {...props} />;
}

/** External link (opens in a new tab and says so to screen readers). */
export function ExternalLink({ className = "", children, ...props }: ComponentProps<"a">) {
  return (
    <a className={`${CLASSES} ${className}`} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

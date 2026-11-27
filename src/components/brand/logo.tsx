import type { SVGProps } from "react";
import { FULL_LOGO, ICON, WORDMARK } from "./logo-paths";

type LogoProps = Omit<SVGProps<SVGSVGElement>, "viewBox" | "children"> & {
  /** Accessible name. Pass `null` when the logo sits inside a labelled link. */
  title?: string | null;
};

function a11y(title: string | null | undefined, fallback: string) {
  if (title === null) return { "aria-hidden": true as const, focusable: false as const };
  return { role: "img" as const, "aria-label": title ?? fallback };
}

/** Logo without the descriptor. Colour follows `currentColor`. */
export function Wordmark({ title, ...props }: LogoProps) {
  return (
    <svg viewBox={WORDMARK.vb} fill="currentColor" {...a11y(title, "Blue Oasis")} {...props}>
      {WORDMARK.d.map((d) => (
        <path key={d.slice(0, 24)} d={d} />
      ))}
    </svg>
  );
}

/** Full logo with "GROWTH & AUTOMATIONS". Use at 160 px wide or more. */
export function FullLogo({ title, ...props }: LogoProps) {
  return (
    <svg
      viewBox={FULL_LOGO.vb}
      fill="currentColor"
      {...a11y(title, "Blue Oasis — Growth & Automations")}
      {...props}
    >
      {FULL_LOGO.d.map((d) => (
        <path key={d.slice(0, 24)} d={d} />
      ))}
    </svg>
  );
}

/** The ring O on its own. */
export function RingIcon({ title, ...props }: LogoProps) {
  return (
    <svg viewBox={ICON.vb} fill="currentColor" {...a11y(title, "Blue Oasis")} {...props}>
      {ICON.d.map((d) => (
        <path key={d.slice(0, 24)} d={d} fillRule="evenodd" />
      ))}
    </svg>
  );
}

import Image from "next/image";
import type { Client } from "@/content/clients";

/**
 * A client's logo, in its own colours, on a light plate (logos are supplied on white), or the client's name
 * as its logo when there is no logo file. Never a made-up logo.
 *
 * `tone` (0–4, button.md's five gradients; the logo strip): a logo tile gets a gradient bar along its bottom
 * edge; a name tile is filled with the gradient, with a deep navy name (#071226, 4.8:1 or more on all five
 * gradients, as on the menu buttons). Colour is always visible, no hover needed (founders, 1 December 2026).
 */
export function ClientLogo({ client, tone, className = "" }: { client: Client; tone?: number; className?: string }) {
  const toned = tone !== undefined;
  const plate = client.logo
    ? `border border-line bg-white${toned ? ` bo-tone-${tone} bo-grad-bottom` : ""}`
    : toned
      ? `bo-tone-${tone} bo-grad-fill`
      : "border border-line bg-white";
  return (
    <span
      className={`relative flex h-[72px] w-[160px] shrink-0 items-center justify-center overflow-hidden rounded-brand px-4 ${plate} ${className}`}
    >
      {client.logo ? (
        <Image src={client.logo} alt="" fill sizes="160px" className="object-contain p-3" />
      ) : (
        <span className={`text-center font-heading text-sm leading-tight font-bold ${toned ? "text-[#071226]" : "text-[#0b1f3f]"}`}>
          {client.name}
        </span>
      )}
    </span>
  );
}

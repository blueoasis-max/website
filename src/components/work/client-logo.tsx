import Image from "next/image";
import type { Client } from "@/content/clients";

/**
 * A client's logo, in its own colours, on a light plate (logos are supplied on white), or a text wordmark
 * tile when there is no logo file. Never a made-up logo. `tone` (0–4, button.md's five gradients) adds a
 * gradient bar along the tile's bottom edge (the logo strip).
 */
export function ClientLogo({ client, tone, className = "" }: { client: Client; tone?: number; className?: string }) {
  const bar = tone === undefined ? "" : ` bo-tone-${tone} bo-grad-bottom`;
  return (
    <span
      className={`relative flex h-[72px] w-[160px] shrink-0 items-center justify-center overflow-hidden rounded-brand border border-line bg-white px-4${bar} ${className}`}
    >
      {client.logo ? (
        <Image src={client.logo} alt="" fill sizes="160px" className="object-contain p-3" />
      ) : (
        <span className="text-center font-heading text-sm leading-tight font-semibold text-[#0b1f3f]">{client.name}</span>
      )}
    </span>
  );
}

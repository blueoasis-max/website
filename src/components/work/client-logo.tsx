import Image from "next/image";
import { logoFor, type Client } from "@/content/clients";

/**
 * A client's logo on a light plate (logos are supplied on white), or a text wordmark tile when there is
 * no logo or no permission to show it. Never a made-up logo.
 */
export function ClientLogo({ client, preview = false, className = "" }: { client: Client; preview?: boolean; className?: string }) {
  const logo = logoFor(client, preview);
  return (
    <span
      className={`relative flex h-[72px] w-[160px] shrink-0 items-center justify-center overflow-hidden rounded-brand border border-line bg-white px-4 ${className}`}
    >
      {logo ? (
        <Image src={logo} alt="" fill sizes="160px" className="object-contain p-3" />
      ) : (
        <span className="text-center font-heading text-sm leading-tight font-semibold text-[#0b1f3f]">{client.name}</span>
      )}
    </span>
  );
}

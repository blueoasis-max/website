"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ClientImage } from "@/content/clients";

/** A client's gallery: thumbnails that open a larger view (a native dialog: Esc and focus return work). */
export function ClientGallery({ images, clientName }: { images: ClientImage[]; clientName: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<ClientImage | null>(null);
  if (!images.length) return null;

  const show = (img: ClientImage) => {
    setOpen(img);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <ul className="grid grid-cols-2 gap-3">
        {images.map((img) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => show(img)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-brand border border-line bg-alt"
            >
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 280px, 45vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
              <span className="sr-only">: open larger</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialogRef}
        aria-label={open ? open.alt : `${clientName} image`}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[min(72rem,calc(100vw-2rem))] max-w-none rounded-brand bg-transparent p-0 backdrop:bg-navy/85"
      >
        {open ? (
          <figure className="relative">
            <Image src={open.src} alt={open.alt} width={1600} height={1000} sizes="(min-width: 1152px) 1152px, 100vw" className="h-auto max-h-[85svh] w-full rounded-brand bg-white object-contain" />
            <figcaption className="mt-2 text-center text-sm text-white">{open.alt}</figcaption>
          </figure>
        ) : null}
        <button
          type="button"
          onClick={close}
          className="absolute top-2 right-2 inline-flex min-h-11 items-center rounded-brand bg-white px-4 font-semibold text-[#0b1f3f] shadow"
        >
          Close
        </button>
      </dialog>
    </>
  );
}

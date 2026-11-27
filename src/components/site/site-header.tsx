"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { Wordmark } from "@/components/brand/logo";
import { PauseToggle } from "@/components/motion/pause-toggle";
import { ThemeSwitch } from "@/components/theme/theme-switch";
import { CTA, NAV } from "@/content/site";

/** Pages whose first section is the dark hero water; the header floats over it. */
const OVERLAY_ROUTES = new Set(["/", "/lab/hero"]);

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const overlay = OVERLAY_ROUTES.has(pathname);
  const menuRef = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menuRef.current?.close();

  return (
    <header
      className={
        overlay
          ? "absolute inset-x-0 top-0 z-30 text-white [--focus-ring:#fff]"
          : "sticky top-0 z-30 border-b border-line bg-bg text-heading"
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-8 lg:py-5">
        <Link href="/" aria-label="Blue Oasis home" className="shrink-0 rounded-brand p-1">
          <Wordmark title={null} className="h-auto w-[150px] xl:w-[170px]" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const current = isCurrent(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`rounded-brand px-2 py-2 text-[0.95rem] font-semibold underline-offset-8 hover:underline xl:px-3 ${current ? "underline decoration-2" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeSwitch />
          <PauseToggle compact className={overlay ? "hover:bg-white/10" : "hover:bg-alt"} />
          <BookCallButton
            source="header"
            variant={overlay ? "primaryOnDark" : "primary"}
            className="min-h-11 whitespace-nowrap px-4 xl:px-5"
          >
            <span className="xl:hidden">{CTA.short}</span>
            <span className="hidden xl:inline">{CTA.primary}</span>
          </BookCallButton>
        </div>

        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => menuRef.current?.showModal()}
          className="inline-flex min-h-11 items-center gap-2 rounded-brand px-3 font-semibold lg:hidden"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5" stroke="currentColor" strokeWidth="1.8">
            <path d="M3 6h14M3 10h14M3 14h14" />
          </svg>
          Menu
        </button>
      </div>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-heading backdrop:bg-transparent lg:hidden"
      >
        <div className="flex items-center justify-between px-4 py-4 sm:px-8">
          <Link href="/" aria-label="Blue Oasis home" onClick={closeMenu} className="rounded-brand p-1">
            <Wordmark title={null} className="h-auto w-[150px]" />
          </Link>
          <button
            type="button"
            onClick={closeMenu}
            className="inline-flex min-h-11 items-center gap-2 rounded-brand px-3 font-semibold"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 3l10 10M13 3 3 13" />
            </svg>
            Close
          </button>
        </div>
        <nav aria-label="Main" className="px-4 pt-4 sm:px-8">
          <ul className="divide-y divide-line border-y border-line">
            {NAV.map((item) => {
              const current = isCurrent(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={current ? "page" : undefined}
                    className={`flex min-h-14 items-center font-heading text-xl font-semibold ${current ? "underline decoration-2 underline-offset-8" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="space-y-6 px-4 py-8 sm:px-8">
          <BookCallButton source="mobile-menu" onOpen={closeMenu} className="w-full" />
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm font-semibold">Colour theme</span>
            <ThemeSwitch />
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm font-semibold">Motion</span>
            <PauseToggle className="border border-line hover:bg-alt" />
          </div>
        </div>
      </dialog>
    </header>
  );
}

import Link from "next/link";
import { SiteHeader } from "./site-header";

/** Honest stand-in for pages that are not built yet, so hero links never dead-end. */
export function PageInProgress({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-2xl px-4 py-20 sm:px-8">
        <p className="font-heading text-xs font-medium uppercase tracking-[0.22em] text-primary">Page in progress</p>
        <h1 className="mt-4 font-heading text-[2rem] leading-tight font-bold text-primary sm:text-5xl">{title}</h1>
        <div className="mt-6 space-y-4 text-lg leading-relaxed">{children}</div>
        <p className="mt-10">
          <Link href="/" className="font-semibold text-primary underline underline-offset-4">
            Back to the home page
          </Link>
        </p>
      </main>
    </>
  );
}

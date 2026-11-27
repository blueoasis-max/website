import { Eyebrow } from "@/components/ui/layout";
import { TextLink } from "@/components/ui/text-link";
import { SiteHeader } from "./site-header";

/** Honest stand-in for pages that are not built yet, so links never dead-end. */
export function PageInProgress({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-2xl px-4 py-20 sm:px-8">
        <Eyebrow>Page in progress</Eyebrow>
        <h1 className="mt-4 font-heading text-[2rem] leading-tight font-bold text-heading sm:text-5xl">{title}</h1>
        <div className="mt-6 space-y-4 text-lg leading-relaxed">{children}</div>
        <p className="mt-10">
          <TextLink href="/">Back to the home page</TextLink>
        </p>
      </main>
    </>
  );
}

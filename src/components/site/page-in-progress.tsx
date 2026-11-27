import { BookCallButton } from "@/components/booking/book-call-button";
import { Eyebrow } from "@/components/ui/layout";
import { TextLink } from "@/components/ui/text-link";

type Props = {
  title: string;
  /** Shown above the title. */
  eyebrow?: string;
  children: React.ReactNode;
};

/** Honest stand-in for pages that are not built yet, so links never dead-end. */
export function PageInProgress({ title, eyebrow = "Page in progress", children }: Props) {
  return (
    <main id="main" className="mx-auto max-w-2xl px-4 py-20 sm:px-8">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-4 font-heading text-[2rem] leading-tight font-bold text-heading sm:text-5xl">{title}</h1>
      <div className="mt-6 space-y-4 text-lg leading-relaxed">{children}</div>
      <div className="mt-10 flex flex-wrap items-center gap-6">
        <BookCallButton source="page-in-progress" />
        <TextLink href="/">Back to the home page</TextLink>
      </div>
    </main>
  );
}

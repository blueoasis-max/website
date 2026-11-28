import type { ComponentProps, ElementType, ReactNode } from "react";

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-8 ${className}`} {...props} />;
}

type SectionProps = {
  /** Page background or the alternate band colour. */
  tone?: "base" | "alt";
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
};

/** A full-width page band with consistent vertical rhythm. */
export function Section({ tone = "base", id, labelledBy, className = "", children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-16 sm:py-24 ${tone === "alt" ? "bg-alt" : "bg-bg"} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ className = "", ...props }: ComponentProps<"p">) {
  return (
    <p
      className={`font-heading text-xs font-medium uppercase tracking-[0.2em] text-heading sm:text-sm ${className}`}
      {...props}
    />
  );
}

type HeadingProps = ComponentProps<"h2"> & { as?: ElementType; size?: "lg" | "md" | "sm" };

const HEADING_SIZES = {
  lg: "text-[1.75rem] leading-[1.15] sm:text-[2rem]",
  md: "text-2xl leading-tight",
  sm: "text-xl leading-snug",
};

/** H2/H3 scale from the build document: Montserrat SemiBold, 24–32 px, sentence case. */
export function Heading({ as: Tag = "h2", size = "lg", className = "", ...props }: HeadingProps) {
  return <Tag className={`text-balance font-heading font-semibold text-heading ${HEADING_SIZES[size]} ${className}`} {...props} />;
}

export function Lead({ className = "", ...props }: ComponentProps<"p">) {
  return <p className={`text-lg leading-relaxed text-ink sm:text-xl ${className}`} {...props} />;
}

export function Card({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`rounded-brand border border-line bg-surface p-6 sm:p-8 ${className}`} {...props} />;
}

export function Badge({ className = "", ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`inline-flex items-center rounded-[6px] border border-line bg-bg px-2.5 py-1 text-sm font-semibold text-ink night:border-transparent night:bg-highlight night:text-highlight-ink ${className}`}
      {...props}
    />
  );
}

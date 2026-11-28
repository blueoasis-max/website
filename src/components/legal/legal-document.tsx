import Link from "next/link";
import type { ReactNode } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { Eyebrow } from "@/components/ui/layout";
import { CONTACT } from "@/content/site";
import type { Block, LegalDoc } from "@/lib/legal-doc";

const linkClass = "font-semibold text-link underline underline-offset-4";

const INLINE =
  /\*\*(.+?)\*\*|`([^`]+)`|\[\[(TBD[^\]]*)\]\]|\[([^\]]+)\]\(([^)\s]+)\)|([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

/** A to-be-decided item from the draft, kept visible on purpose until a lawyer completes it. */
function Tbd({ children }: { children: string }) {
  return (
    <mark className="rounded-[4px] bg-alt px-1 text-ink ring-1 ring-line ring-inset">[[{children}]]</mark>
  );
}

function inline(text: string, key = "i"): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let n = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${n++}`;
    if (m[1] !== undefined) out.push(<strong key={k}>{inline(m[1], k)}</strong>);
    else if (m[2] !== undefined) out.push(<code key={k} className="rounded-[4px] bg-alt px-1 text-[0.9em]">{m[2]}</code>);
    else if (m[3] !== undefined) out.push(<Tbd key={k}>{m[3]}</Tbd>);
    else if (m[4] !== undefined) {
      const href = m[5];
      out.push(
        href.startsWith("/") ? (
          <Link key={k} href={href} className={linkClass}>
            {m[4]}
          </Link>
        ) : (
          <a key={k} href={href} className={linkClass} rel="noopener noreferrer">
            {m[4]}
          </a>
        ),
      );
    } else if (m[6] !== undefined) {
      // Only the public address becomes a link; anything else stays plain text.
      out.push(
        m[6] === CONTACT.email ? (
          <a key={k} href={`mailto:${CONTACT.email}`} className={linkClass}>
            {m[6]}
          </a>
        ) : (
          m[6]
        ),
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function renderBlock(b: Block, i: number) {
  switch (b.kind) {
    case "heading":
      return b.level === 2 ? (
        <h2 key={i} id={b.id} className="mt-12 scroll-mt-24 font-heading text-2xl font-semibold text-heading">
          {inline(b.text, `h${i}`)}
        </h2>
      ) : (
        <h3 key={i} id={b.id} className="mt-8 scroll-mt-24 font-heading text-xl font-semibold text-heading">
          {inline(b.text, `h${i}`)}
        </h3>
      );
    case "paragraph":
      return (
        <p key={i} className="mt-4">
          {b.lines.map((line, j) => (
            <span key={j}>
              {j > 0 ? <br /> : null}
              {inline(line, `p${i}-${j}`)}
            </span>
          ))}
        </p>
      );
    case "list":
      return (
        <ul key={i} className="mt-4 list-disc space-y-2 pl-6 marker:text-muted">
          {b.items.map((item, j) => (
            <li key={j}>{inline(item, `l${i}-${j}`)}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div
          key={i}
          role="region"
          aria-label={`Table: ${b.head.join(", ")}`}
          tabIndex={0}
          className="mt-6 overflow-x-auto rounded-brand border border-line"
        >
          <table className="w-full min-w-[32rem] border-collapse text-left text-base">
            <thead className="bg-alt">
              <tr>
                {b.head.map((h, j) => (
                  <th key={j} scope="col" className="px-4 py-3 align-top font-semibold text-heading">
                    {inline(h, `th${i}-${j}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, r) => (
                <tr key={r} className="border-t border-line">
                  {row.map((c, j) => (
                    <td key={j} className="px-4 py-3 align-top">
                      {inline(c, `td${i}-${r}-${j}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

/** A legal page rendered from its draft in `legal/`, with every [[TBD]] left visible. */
export function LegalDocument({ doc, source }: { doc: LegalDoc; source: string }) {
  return (
    <main id="main" className="bg-bg pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-8">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-4 font-heading text-[2rem] leading-tight font-bold text-heading sm:text-5xl">{doc.title}</h1>
        <p className="mt-4 text-muted">Last updated: {inline(doc.lastUpdated || "[[TBD: date of publication]]", "lu")}</p>
        <div className="mt-8 text-lg leading-relaxed">{doc.blocks.map(renderBlock)}</div>
        <div className="mt-14 flex flex-wrap items-center gap-6 border-t border-line pt-8">
          <BookCallButton source={source} />
        </div>
      </div>
    </main>
  );
}

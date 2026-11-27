// Case studies — HIDDEN from navigation and search until real, client-approved
// case studies exist (build document, section 7). Never add invented clients,
// numbers or quotes.

export type CaseStudy = {
  slug: string;
  client: string;
  challenge: string;
  whatWeDid: string[];
  /** Before-and-after numbers the client approved for publication. */
  results: { label: string; before: string; after: string }[];
  quote?: { text: string; name: string; role: string };
};

export const CASE_STUDIES_PAGE = {
  eyebrow: "Case studies",
  title: "Results, not likes.",
  empty: "Case studies will appear here once our founding clients have approved them.",
} as const;

export const CASE_STUDIES: CaseStudy[] = [];

import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Reads the legal drafts in `legal/` (privacy-policy.md, terms.md) at build
 * time and parses the small Markdown subset they use: front matter, headings,
 * paragraphs, bullet lists and tables, with bold, code, links and [[TBD]]
 * markers inline. Edit the .md files, not the pages.
 */

export type Block =
  | { kind: "heading"; level: 1 | 2 | 3; text: string; id: string }
  | { kind: "paragraph"; lines: string[] }
  | { kind: "list"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][] };

export type LegalDoc = {
  title: string;
  lastUpdated: string;
  blocks: Block[];
  /** True while any [[TBD]] remains, so the page stays out of search results. */
  hasTbd: boolean;
};

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

export function parseLegalMarkdown(source: string): LegalDoc {
  let text = source.replace(/\r\n?/g, "\n");
  const meta: Record<string, string> = {};
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (fm) {
    for (const line of fm[1].split("\n")) {
      const m = /^([\w-]+):\s*(.*)$/.exec(line);
      if (m) meta[m[1]] = m[2].replace(/^"(.*)"$/, "$1");
    }
    text = text.slice(fm[0].length);
  }

  const blocks: Block[] = [];
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; ) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    const h = /^(#{1,3})\s+(.*)$/.exec(line);
    if (h) {
      const level = h[1].length as 1 | 2 | 3;
      blocks.push({ kind: "heading", level, text: h[2].trim(), id: slug(h[2]) });
      i++;
      continue;
    }
    if (line.trimStart().startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trimStart().startsWith("|")) rows.push(cells(lines[i++]));
      const body = rows.slice(1).filter((r) => !r.every((c) => /^:?-+:?$/.test(c)));
      blocks.push({ kind: "table", head: rows[0], rows: body });
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^[-*]\s+/, ""));
      blocks.push({ kind: "list", items });
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,3}\s|[-*]\s|\s*\|)/.test(lines[i])) para.push(lines[i++].trim());
    blocks.push({ kind: "paragraph", lines: para });
  }

  const titleBlock = blocks.find((b) => b.kind === "heading" && b.level === 1);
  return {
    title: meta.title || (titleBlock?.kind === "heading" ? titleBlock.text : ""),
    lastUpdated: meta.last_updated ?? "",
    blocks: blocks.filter((b) => b !== titleBlock),
    hasTbd: source.includes("[[TBD"),
  };
}

export function readLegalDoc(file: "privacy-policy.md" | "terms.md"): LegalDoc {
  return parseLegalMarkdown(readFileSync(join(process.cwd(), "legal", file), "utf8"));
}

/**
 * Ask Oasis server settings, all from environment variables (.env.local, or
 * the host's settings once deployed). The API key is read only on the server
 * and never sent to the browser; pages only learn whether it is set.
 */

const MODELS = ["claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"] as const;
const EFFORTS = ["low", "medium", "high"] as const;

export type AskOasisModel = (typeof MODELS)[number];
export type AskOasisEffort = (typeof EFFORTS)[number];

export function askOasisApiKey(): string | null {
  return process.env.ANTHROPIC_API_KEY?.trim() || null;
}

export function askOasisConfigured(): boolean {
  return askOasisApiKey() !== null;
}

/** Claude Opus 5.5 unless ASK_OASIS_MODEL names one of the other supported models. */
export function askOasisModel(): AskOasisModel {
  const v = process.env.ASK_OASIS_MODEL?.trim();
  if (!v) return "claude-opus-5-5";
  if ((MODELS as readonly string[]).includes(v)) return v as AskOasisModel;
  console.warn(`ASK_OASIS_MODEL "${v}" isn't supported; using claude-opus-5-5.`);
  return "claude-opus-5-5";
}

/** How much the model thinks before replying. "low" suits short chat replies. */
export function askOasisEffort(): AskOasisEffort {
  const v = process.env.ASK_OASIS_EFFORT?.trim();
  return v && (EFFORTS as readonly string[]).includes(v) ? (v as AskOasisEffort) : "low";
}

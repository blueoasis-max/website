/**
 * Which of button.md's five gradients each item uses (.bo-tone-0 to .bo-tone-4 in
 * globals.css: 0 purple, 1 blue, 2 orange, 3 green-aqua, 4 pink). A service keeps the
 * same colour wherever it appears (Home, Services, Pricing, Ask Oasis), its packages
 * share it, and OASIS spells itself out in all five.
 */
export type Tone = 0 | 1 | 2 | 3 | 4;

/** Per service (services.json). Six services, five gradients: neighbours never share one. */
const BY_SERVICE: Record<string, Tone> = {
  automation: 1,
  content: 0,
  video: 2,
  youtube: 4,
  web: 3,
  custom: 2,
};

/** The tone for a service or package id ("content" or "content-growth"), or by position for anything else. */
export function toneFor(id: string | undefined, index = 0): Tone {
  const service = id?.split("-")[0];
  if (service && service in BY_SERVICE) return BY_SERVICE[service];
  return (((index % 5) + 5) % 5) as Tone;
}

export const toneClass = (tone: Tone) => `bo-tone-${tone}`;

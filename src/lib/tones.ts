/**
 * Which of button.md's five gradients each item uses (.bo-tone-0 to .bo-tone-4 in
 * globals.css: 0 purple, 1 blue, 2 orange, 3 green-aqua, 4 pink). A package keeps the
 * same colour wherever it appears (Pricing, Services, Ask Oasis), and OASIS spells
 * itself out in all five.
 */
export type Tone = 0 | 1 | 2 | 3 | 4;

const BY_ID: Record<string, Tone> = {
  // AI follow-up packages
  starter: 1,
  care: 0,
  premium: 4,
  // Growth retainers
  foundation: 1,
  growth: 0,
  scale: 2,
};

/** The tone for a package or tier id, or by position for anything else. */
export function toneFor(id: string | undefined, index = 0): Tone {
  if (id && id in BY_ID) return BY_ID[id];
  return (((index % 5) + 5) % 5) as Tone;
}

export const toneClass = (tone: Tone) => `bo-tone-${tone}`;

export type HeroImage = { src: string };
export type HeroImageSets = { day: HeroImage[]; night: HeroImage[] };

const set = (name: "day" | "night", count: number): HeroImage[] =>
  Array.from({ length: count }, (_, i) => ({ src: `/hero/${name}/${name}-${String(i + 1).padStart(2, "0")}.jpg` }));

/**
 * Cards for the hero image corridor, in order; both rails show the same
 * sequence. The day set shows 05:00–17:00 Lagos time, the night set otherwise.
 * Portrait images work best (18:25 crop). The corridor is decorative and
 * hidden from screen readers, so no alt text is needed.
 *
 * Supplied by the founders for the hero experiment. Licences not yet cleared —
 * see docs/hero-image-sources.md before publishing.
 */
export const HERO_IMAGE_SETS: HeroImageSets = {
  day: set("day", 11),
  night: set("night", 12),
};

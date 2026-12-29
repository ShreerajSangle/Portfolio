/** Real app screens in src/assets/proof, as `<name>-<width>.avif|webp`.
 * `narrow` is a crop or second capture that stays readable on a phone.
 * `bleed` runs the screen to the panel's edge, on the screen's own background. */
type Size = { width: number; height: number; widths: number[] };
type Shot = Size & { narrow?: Size; bleed?: boolean };

export const shots = {
  "job-tracker-counter": {
    width: 2068,
    height: 1360,
    widths: [720, 1080, 1920],
    narrow: { width: 1464, height: 1360, widths: [480, 880] },
    bleed: true,
  },
  "job-tracker-list": { width: 2560, height: 1600, widths: [960, 1440, 2240] },
  "soulsense-personas": {
    width: 2560,
    height: 1300,
    widths: [960, 1440, 2240],
    narrow: { width: 1536, height: 2128, widths: [480, 880] },
  },
} satisfies Record<string, Shot>;

export type ShotName = keyof typeof shots;

export const shot = (name: ShotName): Shot => shots[name];

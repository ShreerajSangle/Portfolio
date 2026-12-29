/** Real app screenshots in src/assets/proof, as `<name>-<width>.avif|webp`.
 * `narrow` is a second capture or crop that stays readable on a phone. */
export const shots = {
  "soulsense-personas": { width: 2560, height: 1300, narrow: { width: 1536, height: 2128 } },
  "job-tracker-import": { width: 1920, height: 1460, narrow: { width: 1072, height: 1352 } },
  "job-tracker-list": { width: 2560, height: 1600, narrow: null },
  "closet-iq-outfits": { width: 2560, height: 1600, narrow: { width: 880, height: 1320 } },
};

export type ShotName = keyof typeof shots;

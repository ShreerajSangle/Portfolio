const LONG_SLEEVES =
  "M35 14 Q50 24 65 14 L82 21 Q88 24 90 33 L98 92 L86 95 L79 56 L79 116 Q50 121 21 116 L21 56 L14 95 L2 92 L10 33 Q12 24 18 21 Z";

/** Outline first, then the seams drawn on top of it. */
const shapes = {
  tee: [
    "M35 14 Q50 27 65 14 L83 21 Q88 24 91 31 L98 50 L83 57 L79 48 L79 116 Q50 121 21 116 L21 48 L17 57 L2 50 L9 31 Q12 24 17 21 Z",
    "M32 15.5 Q50 32 68 15.5 M21 48 L20 36 M79 48 L80 36",
  ],
  shirt: [
    LONG_SLEEVES,
    "M35 14 L40 32 L50 21 L60 32 L65 14 M50 21 V119 M53.5 38 V38.1 M53.5 56 V56.1 M53.5 74 V74.1 M53.5 92 V92.1 M3 85 L15 87.5 M97 85 L85 87.5 M60 48 H72 V62 L66 65 L60 62 Z",
  ],
  hoodie: [
    LONG_SLEEVES,
    "M33 15 C30 34 44 42 50 44 C56 42 70 34 67 15 M46 42 V58 M54 42 V58 M34 84 H66 L74 106 H26 Z M21 110 Q50 115 79 110 M3 85 L15 87.5 M97 85 L85 87.5",
  ],
  bomber: [
    "M36 13 Q50 20 64 13 L82 21 Q88 24 90 33 L98 86 L85 90 L79 58 L81 104 L79 115 H21 L19 104 L21 58 L15 90 L2 86 L10 33 Q12 24 18 21 Z",
    "M33 14.5 Q50 27 67 14.5 M50 22 V115 M19 104 H81 M3.5 78 L16 81 M96.5 78 L84 81 M29 74 L37 88 M71 74 L63 88 M56 42 H68",
  ],
  trousers: [
    "M28 6 H72 L76 40 L80 124 H58 L50 52 L42 124 H20 L24 40 Z",
    "M27 15 H73 M50 15 V36 Q50 42 44 42 M29 15 Q30 27 24.5 31 M71 15 Q70 27 75.5 31 M50 42 V52",
  ],
  boots: [
    "M34 24 H62 L63 70 C64 84 72 87 82 90 C92 93 96 99 96 108 V116 H33 C30 100 36 78 34 24 Z",
    "M42 24 L43 58 Q48 66 53 58 L54 24 M32.5 108 H96",
  ],
} as const;

type GarmentProps = { shape: keyof typeof shapes; color: string };

/** A flat drawing of one item in the colour stored for it. */
export function Garment({ shape, color }: GarmentProps) {
  const [outline, seams] = shapes[shape];
  // Seams are light on dark cloth and dark on light cloth.
  const dark = parseInt(color.slice(3, 5), 16) < 0x90;
  const item = (
    <>
      <path d={outline} fill={color} className="garment-edge" />
      <path d={seams} className={dark ? "seam-light" : "seam-dark"} />
    </>
  );
  return (
    <svg aria-hidden="true" viewBox="0 0 100 130" className="garment">
      {shape === "boots" && <g transform="translate(-24 -7)">{item}</g>}
      {item}
    </svg>
  );
}

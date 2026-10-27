export type CandlePlacement = {
  x: number;
  y: number;
  scale: number;
  zIndex: number;
};

export type CakeCandleConfig = {
  cakeId: string;
  placements: CandlePlacement[];
};

type Surface = {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
};

/**
 * Local slots on a cake top. u is left to right, v is back to front.
 * Index 2 is the taller center candle and the last flame to go out.
 */
const slots = [
  { u: -0.62, v: -0.72 },
  { u: -0.4, v: 0.58 },
  { u: 0.02, v: -0.06 },
  { u: 0.46, v: 0.7 },
  { u: 0.6, v: -0.52 },
];

function round(value: number) {
  return Math.round(value * 1000) / 1000;
}

function arrange(cakeId: string, surface: Surface, pattern = slots): CakeCandleConfig {
  return {
    cakeId,
    placements: pattern.map((slot, index) => {
      const depth = (slot.v + 1) / 2;
      return {
        x: round(surface.cx + slot.u * surface.rx),
        y: round(surface.cy + slot.v * surface.ry),
        scale: round((0.9 + depth * 0.14) * (index === 2 ? 1.04 : 1)),
        zIndex: Math.round((surface.cy + slot.v * surface.ry) * 100),
      };
    }),
  };
}

/**
 * Coordinates are fractions of the square cake image.
 * y is the frosting contact point, not the flame tip.
 * Each surface is the clear inner top, inside rims, fruit, and decorations.
 */
const layouts: CakeCandleConfig[] = [
  {
    cakeId: "chocolate-cake",
    placements: [
      { x: 0.42, y: 0.362, scale: 0.9, zIndex: 36 },
      { x: 0.4, y: 0.448, scale: 1.02, zIndex: 45 },
      { x: 0.51, y: 0.398, scale: 1.08, zIndex: 40 },
      { x: 0.62, y: 0.452, scale: 1.02, zIndex: 45 },
      { x: 0.6, y: 0.356, scale: 0.9, zIndex: 36 },
    ],
  },
  arrange("vanilla-cake", { cx: 0.5, cy: 0.325, rx: 0.11, ry: 0.04 }),
  arrange("red-velvet", { cx: 0.5, cy: 0.318, rx: 0.18, ry: 0.072 }),
  arrange("carrot-cake", { cx: 0.5, cy: 0.33, rx: 0.14, ry: 0.05 }),
  arrange("cheesecake", { cx: 0.5, cy: 0.4, rx: 0.16, ry: 0.062 }),
  arrange("black-forest", { cx: 0.5, cy: 0.3, rx: 0.1, ry: 0.036 }),
  arrange("tres-leches", { cx: 0.48, cy: 0.355, rx: 0.13, ry: 0.072 }),
  arrange("fruit-cake", { cx: 0.5, cy: 0.325, rx: 0.085, ry: 0.032 }),
  arrange("matcha-cake", { cx: 0.5, cy: 0.318, rx: 0.12, ry: 0.046 }),
  arrange("mawa-cake", { cx: 0.5, cy: 0.34, rx: 0.13, ry: 0.048 }),
  {
    cakeId: "pavlova",
    placements: [
      { x: 0.38, y: 0.33, scale: 0.9, zIndex: 33 },
      { x: 0.36, y: 0.43, scale: 1, zIndex: 43 },
      { x: 0.5, y: 0.268, scale: 1.04, zIndex: 27 },
      { x: 0.64, y: 0.435, scale: 1.02, zIndex: 44 },
      { x: 0.62, y: 0.328, scale: 0.92, zIndex: 33 },
    ],
  },
  arrange("kyiv-cake", { cx: 0.5, cy: 0.4, rx: 0.13, ry: 0.034 }),
  arrange("dundee-cake", { cx: 0.5, cy: 0.4, rx: 0.11, ry: 0.05 }),
  arrange("boterkoek", { cx: 0.5, cy: 0.4, rx: 0.13, ry: 0.055 }),
  arrange("sacher-torte", { cx: 0.5, cy: 0.43, rx: 0.15, ry: 0.045 }),
  arrange("illustration", { cx: 0.5, cy: 0.548, rx: 0.14, ry: 0.02 }),
];

const byId = new Map(layouts.map((layout) => [layout.cakeId, layout]));

export function findCakeCandles(cakeId?: string) {
  return byId.get(cakeId || "") ?? byId.get("chocolate-cake")!;
}

export function listCakeCandleLayouts() {
  return layouts;
}

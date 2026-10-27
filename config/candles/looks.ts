export type CandleTone = {
  wax: [string, string, string];
  melt: [string, string];
};

export type CandleLook = CandleTone & {
  id: string;
  name: string;
  note: string;
  ridges?: boolean;
  spiral?: boolean;
  heart?: boolean;
  sparkler?: boolean;
  center?: CandleTone;
};

export const candleLooks: CandleLook[] = [
  {
    id: "classic",
    name: "Classic",
    note: "Four blush tapers and a taller champagne-gold center.",
    wax: ["#e7a0b4", "#fff2f6", "#d56b8c"],
    melt: ["#fff7f8", "#f0b4c4"],
    center: {
      wax: ["#c9962e", "#fff1c2", "#e2b34e"],
      melt: ["#fff8e4", "#e2b34e"],
    },
  },
  {
    id: "spiral",
    name: "Spiral",
    note: "A pastel spiral of blush and cream.",
    wax: ["#fff5f8", "#f29bbd", "#fff5f8"],
    melt: ["#fff7f8", "#f3c2d2"],
    spiral: true,
  },
  {
    id: "champagne",
    name: "Champagne Gold",
    note: "Pale gold wax that catches the flame.",
    wax: ["#e7d3a2", "#fff6d8", "#c4a15a"],
    melt: ["#fff8e4", "#e2c178"],
    center: {
      wax: ["#f3e2b0", "#fff9e8", "#d7b15a"],
      melt: ["#fffdf4", "#f0d48a"],
    },
  },
  {
    id: "rose-gold",
    name: "Rose Gold",
    note: "Warm metal, blush and gold together.",
    wax: ["#e7b39a", "#f8e0d2", "#c48474"],
    melt: ["#fff4ee", "#e8b8a4"],
  },
  {
    id: "ivory",
    name: "Ivory Taper",
    note: "A slim cream taper. The center one is gold.",
    wax: ["#f3e2c0", "#fff8ea", "#e4cc96"],
    melt: ["#fffaf0", "#f0d7a0"],
    center: {
      wax: ["#c9962e", "#fff1c2", "#e2b34e"],
      melt: ["#fff8e4", "#e2b34e"],
    },
  },
  {
    id: "heart",
    name: "Heart",
    note: "Rose wax with a small heart on each candle.",
    wax: ["#e7a8b8", "#fff0f3", "#d9788c"],
    melt: ["#fff7f8", "#f0b8c4"],
    heart: true,
  },
  {
    id: "sparkler",
    name: "Sparkler",
    note: "A bright stick. Sparks lift off the flame.",
    wax: ["#d9dde6", "#f7f8fb", "#b7becc"],
    melt: ["#fffdf8", "#e7ebf2"],
    sparkler: true,
  },
];

export function findCandleLook(id?: string) {
  return candleLooks.find((look) => look.id === id) ?? candleLooks[0];
}

export function candleWax(look: CandleLook, index: number) {
  const tone = index === 2 && look.center ? look.center : look;
  if (look.spiral && !(index === 2 && look.center)) {
    return `repeating-linear-gradient(118deg, ${tone.wax[0]} 0 5px, ${tone.wax[1]} 5px 10px)`;
  }
  return `linear-gradient(90deg, ${tone.wax[0]}, ${tone.wax[1]}, ${tone.wax[2]})`;
}

export function candleMelt(look: CandleLook, index: number) {
  const tone = index === 2 && look.center ? look.center : look;
  return `linear-gradient(to bottom, ${tone.melt[0]}, ${tone.melt[1]})`;
}

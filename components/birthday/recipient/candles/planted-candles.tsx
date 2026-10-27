import { findCakeCandles } from "@/config/candles/placements";
import { candleMelt, candleWax, findCandleLook, type CandleLook } from "@/config/candles/looks";

const flicker = [
  { delay: "0.04s", duration: "1.35s", glow: "1.8s" },
  { delay: "0.52s", duration: "2.2s", glow: "2.4s" },
  { delay: "0.16s", duration: "1.55s", glow: "1.45s" },
  { delay: "0.78s", duration: "2.45s", glow: "2.05s" },
  { delay: "0.28s", duration: "1.75s", glow: "1.65s" },
];

function bodyShape(look: CandleLook, index: number) {
  const focal = index === 2;
  const width = look.sparkler ? 0.58 : look.heart ? 1.08 : look.id === "ivory" ? 0.76 : 1;
  const height = (look.sparkler ? 0.88 : look.heart ? 0.9 : look.id === "ivory" ? 1.14 : 1) * (focal ? 1.18 : 1);
  return { width, height };
}

function Flame({
  index,
  motion,
  reduced,
  sparkler,
}: {
  index: number;
  motion: "flicker" | "lean" | "die";
  reduced: boolean;
  sparkler: boolean;
}) {
  const gradientId = `candle-flame-${index}`;
  const motionClass = motion === "die" ? "candle-gust" : motion === "lean" ? "candle-lean" : "candle-flame";
  const timing = flicker[index] ?? flicker[0];
  return (
    <span className={`relative z-30 block ${sparkler ? "h-6 w-4" : "h-7 w-4"}`} aria-hidden="true">
      <span className={`absolute bottom-1 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full blur-md ${motion === "die" ? "opacity-20" : "bg-[#ffb703]/40"}`} />
      <svg
        viewBox="0 0 32 48"
        className={`absolute bottom-0 left-1/2 ${sparkler ? "h-6 w-4" : "h-7 w-4"} ${motionClass}`}
        style={motion === "flicker" && !reduced ? { animationDelay: timing.delay, animationDuration: timing.duration } : undefined}
      >
        <defs>
          <linearGradient id={gradientId} x1="16" y1="48" x2="16" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={sparkler ? "#fffef8" : "#fff4c8"} />
            <stop offset="42%" stopColor={sparkler ? "#ffe38a" : "#ffb703"} />
            <stop offset="100%" stopColor={sparkler ? "#ff9f1c" : "#e07a12"} />
          </linearGradient>
        </defs>
        <path d="M16 47 C 10 34, 10 18, 16 2 C 22 18, 22 34, 16 47 Z" fill={`url(#${gradientId})`} />
        <path d="M16 40 C 13 32, 13 22, 16 14 C 19 22, 19 32, 16 40 Z" fill="#fff8e6" />
        <ellipse cx="16" cy="42" rx="1.7" ry="2.2" fill="#f7fbff" opacity="0.9" />
      </svg>
    </span>
  );
}

function Sparks() {
  const bits = [
    { sx: "6px", delay: "0s" },
    { sx: "-7px", delay: "0.34s" },
  ];
  return (
    <>
      {bits.map((bit) => (
        <span
          key={bit.delay}
          className="candle-spark pointer-events-none absolute bottom-2 left-1/2 h-[3px] w-[3px] rounded-full bg-[#fff6d0]"
          style={{ ["--sx" as string]: bit.sx, animationDelay: bit.delay }}
        />
      ))}
    </>
  );
}

function PlantedCandle({
  index,
  look,
  lit,
  leaning,
  dying,
  reduced,
  x,
  y,
  scale,
  zIndex,
}: {
  index: number;
  look: CandleLook;
  lit: boolean;
  leaning: boolean;
  dying: boolean;
  reduced: boolean;
  x: number;
  y: number;
  scale: number;
  zIndex: number;
}) {
  const shape = bodyShape(look, index);
  const motion = reduced ? "flicker" : dying ? "die" : leaning ? "lean" : "flicker";
  const timing = flicker[index] ?? flicker[0];
  return (
    <div
      className="absolute"
      style={{
        left: `${x * 100}%`,
        top: `${y * 100}%`,
        width: `${2.35 * scale * shape.width}%`,
        height: `${14.2 * scale * shape.height}%`,
        transform: "translate(-50%, calc(-100% + 3px))",
        zIndex,
      }}
    >
      <span
        className={`pointer-events-none absolute left-1/2 top-[96%] h-[42%] w-[240%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(255,176,60,0.42),transparent_70%)] ${lit && !reduced ? "candle-glow" : ""}`}
        style={lit && !reduced ? { animationDelay: timing.delay, animationDuration: timing.glow } : { opacity: lit ? 0.35 : 0.08 }}
      />
      <span className="absolute -bottom-[3%] left-1/2 h-[7%] w-[170%] -translate-x-1/2 rounded-[100%] bg-[#1a0e08]/45 blur-[0.5px]" />
      <div className="flex h-full w-full flex-col items-center">
        {lit ? (
          <span className="relative block">
            <Flame index={index} motion={motion} reduced={reduced} sparkler={Boolean(look.sparkler)} />
            {look.sparkler && !reduced && !dying ? <Sparks /> : null}
          </span>
        ) : (
          <span className="relative block h-7 w-4 shrink-0" aria-hidden="true">
            <span className={`absolute bottom-1 left-1/2 h-7 w-2 rounded-full bg-white/45 ${reduced ? "opacity-0" : "candle-smoke"}`} />
          </span>
        )}
        <span className="relative z-20 -mb-px h-2 w-[1.5px] shrink-0 rounded-full bg-[#2a211c]" />
        <div
          className="relative z-10 min-h-0 w-[58%] flex-1"
          style={{
            background: candleWax(look, index),
            borderRadius: look.sparkler ? "2px" : "46% 46% 28% 28% / 14% 14% 10% 10%",
            boxShadow: "inset -2px 0 3px rgba(48,22,12,0.28), inset 2px 0 3px rgba(255,255,255,0.62)",
          }}
        >
          {look.heart ? (
            <svg viewBox="0 0 12 12" className="pointer-events-none absolute left-1/2 top-[42%] h-2 w-2 -translate-x-1/2" aria-hidden="true">
              <path d="M6 10.2 1.6 6.1a2.2 2.2 0 0 1 3.1-3.1L6 4.2l1.3-1.2a2.2 2.2 0 0 1 3.1 3.1L6 10.2Z" fill="#fff7f8" />
            </svg>
          ) : null}
          <span className="absolute -top-1 left-1/2 z-20 h-2 w-[150%] -translate-x-1/2 rounded-[100%]" style={{ background: candleMelt(look, index) }} />
          <span className="absolute inset-y-1 left-[34%] w-px bg-white/70" />
        </div>
        <span
          className="relative z-20 -mt-0.5 h-[5px] w-[108%] shrink-0 rounded-[100%]"
          style={{ background: "linear-gradient(180deg, #fff6d4, #e2b34e 46%, #8d6420)" }}
        />
      </div>
    </div>
  );
}

export function PlantedCandles({
  cakeId,
  lookId,
  out = [false, false, false, false, false],
  dying = [false, false, false, false, false],
  leaning = false,
  reduced = false,
}: {
  cakeId?: string;
  lookId?: string;
  out?: boolean[];
  dying?: boolean[];
  leaning?: boolean;
  reduced?: boolean;
}) {
  const look = findCandleLook(lookId);
  const layout = findCakeCandles(cakeId);
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {layout.placements.map((placement, index) => (
        <PlantedCandle
          key={`${layout.cakeId}-${index}`}
          index={index}
          look={look}
          lit={!out[index]}
          leaning={leaning}
          dying={Boolean(dying[index]) && !out[index]}
          reduced={reduced}
          x={placement.x}
          y={placement.y}
          scale={placement.scale}
          zIndex={placement.zIndex}
        />
      ))}
    </div>
  );
}

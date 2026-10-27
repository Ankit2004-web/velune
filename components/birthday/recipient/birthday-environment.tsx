"use client";

const strands = [
  { x: 12, bulbs: [8, 22, 38, 54, 72] },
  { x: 24, bulbs: [14, 30, 48, 66] },
  { x: 76, bulbs: [10, 26, 44, 62, 78] },
  { x: 88, bulbs: [16, 34, 52, 70] },
];

const leftBalloons = [
  { cx: 9, cy: 28, r: 7.2, fill: "var(--theme-primary)", delay: "0s" },
  { cx: 16, cy: 22, r: 5.4, fill: "var(--theme-secondary)", delay: "0.6s" },
  { cx: 7, cy: 42, r: 5.8, fill: "var(--theme-accent)", delay: "1.1s" },
  { cx: 15, cy: 40, r: 4.2, fill: "color-mix(in srgb, var(--theme-primary) 55%, white)", delay: "0.3s" },
];

const rightBalloons = [
  { cx: 91, cy: 26, r: 7, fill: "var(--theme-secondary)", delay: "0.4s" },
  { cx: 84, cy: 22, r: 5.2, fill: "var(--theme-primary)", delay: "1.3s" },
  { cx: 93, cy: 42, r: 5.6, fill: "var(--theme-accent)", delay: "0.2s" },
  { cx: 85, cy: 40, r: 4.4, fill: "color-mix(in srgb, var(--theme-secondary) 50%, white)", delay: "0.9s" },
];

function Balloon({
  cx,
  cy,
  r,
  fill,
  delay,
  reduced,
}: {
  cx: number;
  cy: number;
  r: number;
  fill: string;
  delay: string;
  reduced: boolean;
}) {
  return (
    <g className={reduced ? undefined : "env-sway"} style={{ transformOrigin: `${cx}% ${cy - r - 4}%`, animationDelay: delay }}>
      <line x1={cx} y1={cy + r} x2={cx + 0.4} y2={cy + r + 8} stroke="color-mix(in srgb, var(--theme-text) 40%, transparent)" strokeWidth="0.15" />
      <ellipse cx={cx} cy={cy} rx={r * 0.92} ry={r} fill={fill} />
      <ellipse cx={cx - r * 0.28} cy={cy - r * 0.32} rx={r * 0.22} ry={r * 0.12} fill="white" opacity="0.4" />
      <ellipse cx={cx} cy={cy + r * 0.92} rx={r * 0.12} ry={r * 0.08} fill="color-mix(in srgb, var(--theme-text) 25%, transparent)" />
    </g>
  );
}

function Flower({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M0 28 C 6 16, 4 8, 0 0" fill="none" stroke="color-mix(in srgb, var(--theme-accent) 55%, #3d6b45)" strokeWidth="0.6" />
      <ellipse cx="6" cy="12" rx="4" ry="1.6" fill="color-mix(in srgb, var(--theme-accent) 40%, #6ea36a)" transform="rotate(-30 6 12)" />
      <circle cx="-1" cy="2" r="2.4" fill="var(--theme-primary)" />
      <circle cx="2.2" cy="0.4" r="2" fill="var(--theme-secondary)" />
      <circle cx="0.6" cy="-1.2" r="1.2" fill="color-mix(in srgb, var(--theme-accent) 40%, white)" />
    </g>
  );
}

export function BirthdayEnvironment({ reduced = false, className = "" }: { reduced?: boolean; className?: string }) {
  const folds = [6, 28, 50, 72, 94];
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, color-mix(in srgb, var(--theme-surface) 72%, white) 0%, var(--theme-bg) 58%, color-mix(in srgb, var(--theme-bg) 70%, black) 100%)" }} />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="env-fold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="color-mix(in srgb, var(--theme-bg) 40%, black)" stopOpacity="0.16" />
            <stop offset="50%" stopColor="color-mix(in srgb, var(--theme-surface) 55%, white)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="color-mix(in srgb, var(--theme-bg) 45%, black)" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        {folds.map((x, index) => (
          <path
            key={x}
            d={`M${x} 0 C ${x - 3} 30, ${x + 4} 55, ${x - 1} 100 L ${x + 9} 100 C ${x + 12} 58, ${x + 4} 28, ${x + 8} 0 Z`}
            fill="url(#env-fold)"
            opacity={index % 2 === 0 ? 0.9 : 0.55}
          />
        ))}
        <path d="M0 0 C 6 18, 4 40, 0 100 L 8 100 C 10 46, 7 16, 9 0 Z" fill="color-mix(in srgb, var(--theme-primary) 28%, var(--theme-bg))" opacity="0.55" />
        <path d="M100 0 C 94 18, 96 40, 100 100 L 92 100 C 90 46, 93 16, 91 0 Z" fill="color-mix(in srgb, var(--theme-primary) 28%, var(--theme-bg))" opacity="0.55" />
        {strands.map((strand) => (
          <g key={strand.x}>
            <line x1={strand.x} y1="0" x2={strand.x} y2="82" stroke="color-mix(in srgb, var(--theme-accent) 70%, white)" strokeWidth="0.12" opacity="0.7" />
            {strand.bulbs.map((y, index) => (
              <g key={y} className={reduced ? undefined : "env-twinkle"} style={{ animationDelay: `${(index * 0.37) % 2.4}s` }}>
                <circle cx={strand.x} cy={y} r="1.15" fill="color-mix(in srgb, var(--theme-accent) 35%, white)" opacity="0.35" />
                <circle cx={strand.x} cy={y} r="0.42" fill="color-mix(in srgb, var(--theme-accent) 20%, white)" />
              </g>
            ))}
          </g>
        ))}
        {leftBalloons.map((balloon) => (
          <Balloon key={`l-${balloon.cx}`} {...balloon} reduced={reduced} />
        ))}
        {rightBalloons.map((balloon) => (
          <Balloon key={`r-${balloon.cx}`} {...balloon} reduced={reduced} />
        ))}
        <g className="hidden sm:block">
          <Flower x={4} y={62} />
          <Flower x={96} y={64} flip />
          <rect x="3" y="70" width="8" height="6" rx="0.6" fill="color-mix(in srgb, var(--theme-surface) 80%, white)" />
          <path d="M3 73 H11" stroke="var(--theme-primary)" strokeWidth="0.45" />
          <rect x="89" y="71" width="8" height="6" rx="0.6" fill="var(--theme-primary)" opacity="0.85" />
          <path d="M89 74 H97" stroke="color-mix(in srgb, var(--theme-accent) 70%, white)" strokeWidth="0.45" />
        </g>
        <ellipse cx="18" cy="96" rx="1.1" ry="0.45" fill="var(--theme-primary)" opacity="0.7" />
        <ellipse cx="80" cy="95" rx="0.9" ry="0.4" fill="var(--theme-secondary)" opacity="0.7" />
        <ellipse cx="50" cy="97" rx="1" ry="0.4" fill="var(--theme-accent)" opacity="0.55" />
      </svg>
      <div
        className="absolute inset-x-0 bottom-0 h-[34%]"
        style={{
          background:
            "linear-gradient(180deg, transparent, color-mix(in srgb, var(--theme-surface) 55%, var(--theme-bg)) 28%, color-mix(in srgb, var(--theme-bg) 62%, black) 100%)",
        }}
      />
      <div className="absolute bottom-[18%] left-1/2 h-8 w-[46%] -translate-x-1/2 rounded-[100%] bg-black/20 blur-md" />
    </div>
  );
}

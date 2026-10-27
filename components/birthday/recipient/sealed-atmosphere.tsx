const hearts = [
  { x: 7, y: 18, s: 4.2, fill: "#EE4F91", opacity: 0.34, rotate: -18, float: "9s", delay: "0s", dense: false },
  { x: 14, y: 72, s: 3.2, fill: "#C9B7FF", opacity: 0.36, rotate: 12, float: "11s", delay: "1.4s", dense: false },
  { x: 90, y: 16, s: 3.8, fill: "#E7A0C4", opacity: 0.34, rotate: 16, float: "8s", delay: "0.6s", dense: false },
  { x: 93, y: 62, s: 4.6, fill: "#EE4F91", opacity: 0.28, rotate: -8, float: "12s", delay: "2s", dense: false },
  { x: 6, y: 46, s: 2.8, fill: "#A78BFA", opacity: 0.32, rotate: 22, float: "", delay: "0s", dense: true },
  { x: 96, y: 38, s: 3, fill: "#E7A0C4", opacity: 0.3, rotate: -24, float: "10s", delay: "3s", dense: true },
  { x: 22, y: 88, s: 3.4, fill: "#EE4F91", opacity: 0.26, rotate: 8, float: "", delay: "0s", dense: true },
  { x: 78, y: 86, s: 3.1, fill: "#C9B7FF", opacity: 0.28, rotate: -14, float: "7.5s", delay: "1s", dense: true },
];

const stars = [
  { x: 11, y: 28, s: 1.5, fill: "#E7B84D", delay: "0s", duration: "5.6s", dense: false },
  { x: 18, y: 12, s: 1.1, fill: "#F3D7E6", delay: "1.2s", duration: "7s", dense: false },
  { x: 28, y: 22, s: 0.9, fill: "#A78BFA", delay: "2.4s", duration: "6.2s", dense: true },
  { x: 84, y: 20, s: 1.4, fill: "#E7B84D", delay: "0.4s", duration: "8s", dense: false },
  { x: 76, y: 12, s: 0.9, fill: "#F3D7E6", delay: "1.8s", duration: "5.2s", dense: true },
  { x: 8, y: 62, s: 1.1, fill: "#E7B84D", delay: "3s", duration: "6.8s", dense: false },
  { x: 16, y: 84, s: 0.9, fill: "#C9B7FF", delay: "0.8s", duration: "7.4s", dense: true },
  { x: 88, y: 74, s: 1.3, fill: "#E7B84D", delay: "2s", duration: "6s", dense: false },
  { x: 94, y: 48, s: 0.9, fill: "#F3D7E6", delay: "1s", duration: "8.4s", dense: true },
  { x: 72, y: 90, s: 1.1, fill: "#A78BFA", delay: "3.4s", duration: "5.8s", dense: true },
  { x: 46, y: 8, s: 0.9, fill: "#E7B84D", delay: "2.2s", duration: "9s", dense: false },
  { x: 58, y: 92, s: 0.8, fill: "#F3D7E6", delay: "1.6s", duration: "7.6s", dense: true },
  { x: 34, y: 78, s: 1, fill: "#E7B84D", delay: "0.2s", duration: "6.4s", dense: true },
  { x: 64, y: 70, s: 0.8, fill: "#C9B7FF", delay: "2.8s", duration: "8.8s", dense: true },
];

const petals = [
  { x: 10, y: 92, rotate: -28, drift: "11s", delay: "0s", dense: false },
  { x: 24, y: 96, rotate: 16, drift: "", delay: "0s", dense: true },
  { x: 80, y: 94, rotate: 24, drift: "9s", delay: "1.5s", dense: false },
  { x: 90, y: 90, rotate: -12, drift: "", delay: "0s", dense: true },
  { x: 4, y: 78, rotate: 32, drift: "12s", delay: "2.2s", dense: true },
];

function Heart({ x, y, s, fill, opacity, rotate }: { x: number; y: number; s: number; fill: string; opacity: number; rotate: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path
        d="M0 3.2C0 1.2 1.5 0 3.1 0c1 0 1.8.5 2.3 1.3C5.9.5 6.7 0 7.7 0 9.3 0 10.8 1.2 10.8 3.2 10.8 6.2 5.4 9.4 5.4 9.4S0 6.2 0 3.2z"
        fill={fill}
        opacity={opacity}
        transform={`scale(${s / 11})`}
      />
    </g>
  );
}

function Star({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return (
    <path
      d={`M${x} ${y - s} L${x + s * 0.28} ${y - s * 0.28} L${x + s} ${y} L${x + s * 0.28} ${y + s * 0.28} L${x} ${y + s} L${x - s * 0.28} ${y + s * 0.28} L${x - s} ${y} L${x - s * 0.28} ${y - s * 0.28} Z`}
      fill={fill}
      opacity="0.55"
    />
  );
}

export function SealedAtmosphere({ reduced }: { reduced: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
      <div className={`absolute inset-0 sealed-scene ${reduced ? "" : "sealed-glow"}`} />
      <div className="absolute left-1/2 top-[58%] h-56 w-[min(36rem,80%)] -translate-x-1/2 rounded-full bg-[#EE4F91]/20 blur-3xl" />
      <div className="absolute bottom-[18%] left-1/2 h-16 w-[min(28rem,70%)] -translate-x-1/2 rounded-[100%] bg-[#E7B84D]/10 blur-2xl" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-y-0 left-0 hidden h-full w-16 sm:block">
        <path d="M18 8 C 8 24, 28 36, 10 52 C 22 66, 6 78, 16 96" fill="none" stroke="#A78BFA" strokeWidth="0.35" opacity="0.35" />
        <path d="M8 30 C 16 38, 4 48, 12 58" fill="none" stroke="#E7A0C4" strokeWidth="0.25" opacity="0.28" />
      </svg>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-y-0 right-0 hidden h-full w-16 sm:block">
        <path d="M82 6 C 94 22, 72 38, 90 54 C 76 68, 96 80, 84 98" fill="none" stroke="#A78BFA" strokeWidth="0.35" opacity="0.35" />
        <path d="M92 28 C 82 40, 98 50, 86 62" fill="none" stroke="#E7A0C4" strokeWidth="0.25" opacity="0.28" />
      </svg>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        {hearts
          .filter((heart) => !heart.dense)
          .map((heart) => (
            <g key={`${heart.x}-${heart.y}`} className={reduced || !heart.float ? "" : "sealed-float"} style={{ animationDuration: heart.float, animationDelay: heart.delay }}>
              <Heart {...heart} />
            </g>
          ))}
        {stars
          .filter((star) => !star.dense)
          .map((star) => (
            <g key={`${star.x}-${star.y}`} className={reduced ? "" : "sealed-twinkle"} style={{ animationDuration: star.duration, animationDelay: star.delay }}>
              <Star {...star} />
            </g>
          ))}
        {petals
          .filter((petal) => !petal.dense)
          .map((petal) => (
            <g
              key={`${petal.x}-${petal.y}`}
              className={reduced || !petal.drift ? "" : "sealed-drift"}
              style={{ animationDuration: petal.drift, animationDelay: petal.delay }}
            >
              <ellipse cx={petal.x} cy={petal.y} rx="1.1" ry="0.55" fill="#EE4F91" opacity="0.28" transform={`rotate(${petal.rotate} ${petal.x} ${petal.y})`} />
            </g>
          ))}
      </svg>
      <svg viewBox="0 0 100 100" className="absolute inset-0 hidden h-full w-full sm:block">
        {hearts
          .filter((heart) => heart.dense)
          .map((heart) => (
            <g key={`${heart.x}-${heart.y}`} className={reduced || !heart.float ? "" : "sealed-float"} style={{ animationDuration: heart.float, animationDelay: heart.delay }}>
              <Heart {...heart} />
            </g>
          ))}
        {stars
          .filter((star) => star.dense)
          .map((star) => (
            <g key={`${star.x}-${star.y}`} className={reduced ? "" : "sealed-twinkle"} style={{ animationDuration: star.duration, animationDelay: star.delay }}>
              <Star {...star} />
            </g>
          ))}
        {petals
          .filter((petal) => petal.dense)
          .map((petal) => (
            <ellipse key={`${petal.x}-${petal.y}`} cx={petal.x} cy={petal.y} rx="1" ry="0.5" fill="#E7A0C4" opacity="0.22" transform={`rotate(${petal.rotate} ${petal.x} ${petal.y})`} />
          ))}
      </svg>
    </div>
  );
}

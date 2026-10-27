"use client";

import { useId } from "react";

const SEAL_EDGE = scallop(46, 20);

export function EnvelopeArt({
  open,
  breaking,
  reduced,
}: {
  open: boolean;
  breaking: boolean;
  reduced: boolean;
  variant?: "hero" | "letter";
}) {
  const raw = useId().replace(/:/g, "");
  const sealed = !open && !breaking;
  const flap = breaking && !reduced ? "letter-flap-open" : !sealed && !breaking ? "letter-flap-still" : "";
  const seal = breaking && !reduced ? "letter-seal-break" : reduced || !sealed ? "" : "letter-seal-shine";

  return (
    <div className={`relative mx-auto aspect-[800/360] w-full max-w-3xl [@media(max-height:560px)]:!max-w-[22rem] ${reduced ? "" : "letter-float"}`} style={{ perspective: "1200px" }}>
      <CreamEnvelope id={raw} flap={flap} seal={seal} live={!reduced} />
    </div>
  );
}

function CreamEnvelope({ id, flap, seal, live }: { id: string; flap: string; seal: string; live: boolean }) {
  const gold = `url(#${id}-gold)`;
  const wax = `url(#${id}-wax)`;
  return (
    <svg viewBox="40 64 800 352" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff6d2" />
          <stop offset="28%" stopColor="#f2cb62" />
          <stop offset="62%" stopColor="#c8922a" />
          <stop offset="100%" stopColor="#fff1c0" />
        </linearGradient>
        <linearGradient id={`${id}-gold-edge`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff9e4" />
          <stop offset="45%" stopColor="#e8b84a" />
          <stop offset="100%" stopColor="#a8741c" />
        </linearGradient>
        <linearGradient id={`${id}-flap`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffdf8" />
          <stop offset="42%" stopColor="#fff6e8" />
          <stop offset="100%" stopColor="#f4e3c6" />
        </linearGradient>
        <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffaf1" />
          <stop offset="100%" stopColor="#f3e4c8" />
        </linearGradient>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffef9" />
          <stop offset="100%" stopColor="#fffef9" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-wax`} cx="32%" cy="28%" r="75%">
          <stop offset="0%" stopColor="#fff8dc" />
          <stop offset="36%" stopColor="#f0c453" />
          <stop offset="70%" stopColor="#d4a017" />
          <stop offset="100%" stopColor="#8a6112" />
        </radialGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor="#f6d98a" />
          <stop offset="70%" stopColor="#e8b84a" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#e8b84a" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-shadow`} x="-20%" y="-25%" width="140%" height="160%">
          <feDropShadow dx="0" dy="16" stdDeviation="10" floodColor="#1a0c28" floodOpacity="0.38" />
        </filter>
        <filter id={`${id}-rim`} x="-8%" y="-12%" width="116%" height="130%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id={`${id}-flap-clip`}>
          <path d="M90 96 L790 96 L440 240 Z" />
        </clipPath>
        <clipPath id={`${id}-lower-clip`}>
          <path d="M90 240 L90 384 L790 384 L790 240 L440 240 Z" />
        </clipPath>
        <clipPath id={`${id}-card`}>
          <rect x="90" y="96" width="700" height="288" rx="8" />
        </clipPath>
      </defs>

      <ellipse cx="440" cy="250" rx="340" ry="150" fill={`url(#${id}-glow)`} className={live ? "still-glow" : undefined} />
      <ellipse cx="440" cy="404" rx="250" ry="16" fill="#120818" opacity="0.38" />

      <g filter={`url(#${id}-shadow)`}>
        <path d="M118 118 L762 118 L440 228 Z" fill="#f6e2b6" />
        <path d="M90 96 L90 384 L440 240 Z" fill="#fbf6ea" />
        <path d="M790 96 L790 384 L440 240 Z" fill="#f0e0c4" />
        <path d="M90 384 L790 384 L440 240 Z" fill={`url(#${id}-paper)`} />
        <path d="M90 300 L440 240 L90 384 Z" fill="#e7d3ae" opacity="0.45" />
        <path d="M790 300 L440 240 L790 384 Z" fill="#e4c99a" opacity="0.55" />
        <g clipPath={`url(#${id}-lower-clip)`}>
          <VineCluster paint={gold} transform="translate(112 372) scale(1 -1)" />
          <VineCluster paint={gold} transform="translate(768 372) scale(-1 -1)" />
        </g>
        <path d="M90 96 L440 240 L90 384" fill="none" stroke={gold} strokeWidth="1.7" opacity="0.9" />
        <path d="M790 96 L440 240 L790 384" fill="none" stroke={gold} strokeWidth="1.7" opacity="0.9" />
        <path d="M90 384 L440 240 L790 384" fill="none" stroke="#fff6d8" strokeWidth="0.8" opacity="0.55" />
      </g>

      <g className={flap} style={{ transformBox: "fill-box", transformOrigin: "center top" }}>
        <path d="M90 96 L790 96 L440 240 Z" fill={`url(#${id}-flap)`} />
        <path d="M150 108 L560 104 L430 176 L168 150 Z" fill="#fffef9" opacity="0.28" />
        <g clipPath={`url(#${id}-flap-clip)`}>
          <VineCluster paint={gold} transform="translate(112 108)" />
          <VineCluster paint={gold} transform="translate(768 108) scale(-1 1)" />
        </g>
        <path d="M90 96 L440 240 L790 96" fill="none" stroke={gold} strokeWidth="1.8" />
        <path d="M150 108 L440 214 L730 108" fill="none" stroke="#fffaf0" strokeWidth="1" opacity="0.45" />
        <g className={seal} transform="translate(440 240)">
          <ellipse cx="0" cy="8" rx="42" ry="12" fill="#6a4a10" opacity="0.28" />
          <path d={SEAL_EDGE} fill={wax} />
          <path d={SEAL_EDGE} fill="none" stroke="#fff6d4" strokeWidth="2.2" />
          <path d={SEAL_EDGE} fill="none" stroke="#7a5410" strokeWidth="1.1" opacity="0.4" transform="scale(0.92)" />
          <circle r="27" fill="#e8b84a" />
          <circle r="27" fill={wax} />
          <circle r="27" fill="none" stroke="#fff1c2" strokeWidth="1.2" opacity="0.7" />
          <path d="M0 16 C0 16 -18 -1 -18 -10 C-18 -17.5 -10 -21 -2.2 -15.2 C-0.8 -14 0 -12.6 0 -12.6 C0 -12.6 0.8 -14 2.2 -15.2 C10 -21 18 -17.5 18 -10 C18 -1 0 16 0 16 Z" fill="#fff3c4" />
          <path d="M0 12 C0 12 -12 -0.4 -12 -6.6 C-12 -11.4 -6.6 -13.6 -1.6 -10 C-0.6 -9.2 0 -8.2 0 -8.2 C0 -8.2 0.6 -9.2 1.6 -10 C6.6 -13.6 12 -11.4 12 -6.6 C12 -0.4 0 12 0 12 Z" fill="#fffef6" />
          <ellipse cx="-14" cy="-16" rx="14" ry="7" fill="#fffef8" opacity="0.55" transform="rotate(-32)" />
        </g>
      </g>

      <rect x="90" y="96" width="700" height="288" rx="8" fill="none" stroke={`url(#${id}-gold-edge)`} strokeWidth="7" filter={`url(#${id}-rim)`} />
      <rect x="98" y="102" width="684" height="274" rx="5" fill="none" stroke="#fff8e2" strokeWidth="1.2" opacity="0.8" />
      <rect x="104" y="100" width="672" height="18" rx="6" fill={`url(#${id}-sheen)`} clipPath={`url(#${id}-card)`} />

      <Sparkles live={live} />
    </svg>
  );
}

function VineCluster({ paint, transform }: { paint: string; transform: string }) {
  return (
    <g transform={transform}>
      <path d="M2 86 C 28 58, 18 32, 52 26 C 86 20, 80 56, 118 44 C 150 34, 156 60, 190 48" fill="none" stroke={paint} strokeWidth="2.1" strokeLinecap="round" />
      <path d="M52 26 C 72 4, 94 18, 78 36" fill="none" stroke={paint} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M118 44 C 138 24, 158 36, 144 52" fill="none" stroke={paint} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M18 70 C 36 78, 34 92, 52 84" fill="none" stroke={paint} strokeWidth="1.2" strokeLinecap="round" />
      <GoldLeaf x={24} y={54} rotate={-58} scale={1.15} paint={paint} />
      <GoldLeaf x={38} y={28} rotate={18} scale={0.9} paint={paint} />
      <GoldLeaf x={64} y={18} rotate={-24} scale={1.15} paint={paint} />
      <GoldLeaf x={78} y={40} rotate={48} scale={0.75} paint={paint} />
      <GoldLeaf x={96} y={22} rotate={-40} scale={1.05} paint={paint} />
      <GoldLeaf x={108} y={56} rotate={62} scale={0.8} paint={paint} />
      <GoldLeaf x={132} y={32} rotate={-18} scale={1.1} paint={paint} />
      <GoldLeaf x={148} y={58} rotate={36} scale={0.78} paint={paint} />
      <GoldLeaf x={170} y={40} rotate={-8} scale={0.95} paint={paint} />
      <GoldLeaf x={46} y={78} rotate={70} scale={0.7} paint={paint} />
      <GoldLeaf x={70} y={8} rotate={-75} scale={0.62} paint={paint} />
      <circle cx="20" cy="72" r="2.1" fill={paint} />
      <circle cx="74" cy="50" r="1.8" fill={paint} />
      <circle cx="112" cy="64" r="1.7" fill={paint} />
      <circle cx="156" cy="52" r="1.9" fill={paint} />
      <circle cx="40" cy="40" r="1.5" fill={paint} />
    </g>
  );
}

function GoldLeaf({ x, y, rotate, scale, paint }: { x: number; y: number; rotate: number; scale: number; paint: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 C 14 -22 28 -12 10 8 C 5 4 2 2 0 0 Z" fill={paint} />
      <path d="M3 -1 C 10 -12 16 -10 8 4" fill="none" stroke="#fff8df" strokeWidth="0.7" opacity="0.75" />
    </g>
  );
}

function Sparkles({ live }: { live: boolean }) {
  const bits = [
    [46, 78, 7, "0s"],
    [828, 92, 6, "0.6s"],
    [64, 392, 5, "1.1s"],
    [820, 360, 7, "0.3s"],
    [180, 52, 4, "1.4s"],
    [700, 58, 5, "0.8s"],
    [150, 430, 4, "1.7s"],
    [730, 424, 5, "0.2s"],
  ] as const;
  return (
    <g>
      {bits.map(([x, y, size, delay]) => (
        <path
          key={`${x}-${y}`}
          transform={`translate(${x} ${y})`}
          d={`M0 ${-size} L${size * 0.22} ${-size * 0.22} L${size} 0 L${size * 0.22} ${size * 0.22} L0 ${size} L${-size * 0.22} ${size * 0.22} L${-size} 0 L${-size * 0.22} ${-size * 0.22} Z`}
          fill="#fff4c8"
          className={live ? "still-twinkle" : undefined}
          style={live ? { animationDelay: delay } : undefined}
        />
      ))}
      {[
        [120, 70],
        [760, 74],
        [90, 340],
        [800, 300],
        [300, 48],
        [560, 440],
      ].map(([x, y]) => (
        <circle key={`d-${x}`} cx={x} cy={y} r="1.6" fill="#ffe7a4" opacity="0.9" />
      ))}
    </g>
  );
}

function scallop(radius: number, teeth: number) {
  let path = "";
  for (let index = 0; index < teeth; index += 1) {
    const start = (index / teeth) * Math.PI * 2 - Math.PI / 2;
    const mid = ((index + 0.5) / teeth) * Math.PI * 2 - Math.PI / 2;
    const end = ((index + 1) / teeth) * Math.PI * 2 - Math.PI / 2;
    const point = (angle: number, distance: number) => `${(Math.cos(angle) * distance).toFixed(2)} ${(Math.sin(angle) * distance).toFixed(2)}`;
    path += index === 0 ? `M${point(start, radius)} ` : "";
    path += `Q${point(mid, radius * 1.16)} ${point(end, radius)} `;
  }
  return `${path}Z`;
}

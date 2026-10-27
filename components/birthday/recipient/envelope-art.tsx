"use client";

import { useId } from "react";

const SEAL_EDGE = scallop(46, 20);

export function EnvelopeArt({
  open,
  breaking,
  reduced,
  variant = "hero",
}: {
  open: boolean;
  breaking: boolean;
  reduced: boolean;
  variant?: "hero" | "letter";
}) {
  const raw = useId().replace(/:/g, "");
  const sealed = !open && !breaking;

  if (variant === "letter") {
    const flap = breaking && !reduced ? "letter-flap-open" : !sealed && !breaking ? "letter-flap-still" : "";
    const seal = breaking && !reduced ? "letter-seal-break" : reduced || !sealed ? "" : "letter-seal-shine";
    return (
      <div className={`relative mx-auto aspect-[800/360] w-full max-w-[26rem] [@media(max-height:560px)]:!max-w-[18rem] ${reduced ? "" : "letter-float"}`} style={{ perspective: "1200px" }}>
        <CreamEnvelope id={raw} flap={flap} seal={seal} live={!reduced} />
      </div>
    );
  }

  return (
    <div className={`relative mx-auto aspect-[760/520] w-full ${reduced ? "" : "letter-float"}`} style={{ perspective: "900px" }}>
      <HeroStillLife id={raw} breaking={breaking && !reduced} reduced={reduced} />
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

function HeroStillLife({ id, breaking, reduced }: { id: string; breaking: boolean; reduced: boolean }) {
  return (
    <svg viewBox="0 0 760 520" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-rose`} cx="40%" cy="34%" r="68%">
          <stop offset="0%" stopColor="#fffaf6" />
          <stop offset="42%" stopColor="color-mix(in srgb, var(--theme-primary, #E8558C) 55%, white)" />
          <stop offset="100%" stopColor="var(--theme-primary, #E8558C)" />
        </radialGradient>
        <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff9ef" />
          <stop offset="48%" stopColor="#f4e0be" />
          <stop offset="100%" stopColor="#e4c896" />
        </linearGradient>
        <linearGradient id={`${id}-ribbon`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="color-mix(in srgb, var(--theme-primary, #E8558C) 45%, white)" />
          <stop offset="100%" stopColor="var(--theme-primary, #E8558C)" />
        </linearGradient>
        <linearGradient id={`${id}-fur`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d39a64" />
          <stop offset="100%" stopColor="#a86b3c" />
        </linearGradient>
        <radialGradient id={`${id}-wax`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff6d4" />
          <stop offset="48%" stopColor="var(--theme-accent, #D7A23B)" />
          <stop offset="100%" stopColor="color-mix(in srgb, var(--theme-accent, #D7A23B) 55%, #5a3d12)" />
        </radialGradient>
        <filter id={`${id}-soft`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="12" stdDeviation="7" floodColor="#51324f" floodOpacity="0.18" />
        </filter>
        <clipPath id={`${id}-pocket`}>
          <path d="M188 228 L188 412 Q188 446 222 446 L464 446 Q498 446 498 412 L498 228 L343 330 Z" />
        </clipPath>
      </defs>

      <ellipse cx="390" cy="280" rx="250" ry="150" fill="var(--theme-primary, #E8558C)" opacity="0.18" className={reduced ? undefined : "still-glow"} />
      <ellipse cx="390" cy="470" rx="280" ry="24" fill="#51324f" opacity="0.1" />
      <Sprig live={!reduced} />
      <Bear fur={`url(#${id}-fur)`} live={!reduced} />
      <StillSparkles live={!reduced} />

      <g filter={`url(#${id}-soft)`} style={{ perspective: "900px" }}>
        <g className={breaking ? "gift-flap gift-flap-open" : "gift-flap"}>
          <path d="M188 196 L498 196 L343 78 Z" fill="#f8edd8" stroke="#e3cfaa" strokeWidth="2" />
          <path d="M250 120 C 300 96, 360 150, 343 188" fill="none" stroke="#f3e2c0" strokeWidth="1.4" opacity="0.8" />
        </g>
        <path d="M206 208 L480 208 L343 318 Z" fill="#f6d0df" />
        <path d="M250 214 L343 292 L436 214" fill="none" stroke="#fff6f8" strokeWidth="1.2" opacity="0.7" />
        <g className={breaking && !reduced ? "gift-letter-rise" : undefined}>
          <rect x="262" y="214" width="162" height="118" rx="6" fill="#fffdf8" stroke="#e6d2ae" strokeWidth="1.2" />
          <rect x="270" y="222" width="146" height="102" rx="3" fill="none" stroke="#f0e0c4" strokeWidth="0.8" />
          <path d="M332 246c0-7 5-11 9-5 4-6 9-2 9 5 0 8-9 14-9 14s-9-6-9-14z" fill="none" stroke="var(--theme-primary, #E8558C)" strokeWidth="1.3" />
          <text x="343" y="278" textAnchor="middle" fill="var(--theme-accent, #D7A23B)" fontFamily="Fraunces, Palatino, serif" fontSize="13" letterSpacing="1.5">
            for you
          </text>
          <path d="M308 290 H378" stroke="var(--theme-accent, #D7A23B)" strokeWidth="0.8" />
        </g>
        <path d="M188 228 L188 412 Q188 446 222 446 L464 446 Q498 446 498 412 L498 228 L343 330 Z" fill={`url(#${id}-paper)`} />
        <path d="M188 246 L343 338 L188 390 Z" fill="#f6e2c2" />
        <path d="M498 246 L343 338 L498 390 Z" fill="#e6cb9c" opacity="0.72" />
        <path d="M214 250 C 270 280, 300 240, 343 310" fill="none" stroke="#fffaf3" strokeWidth="1.6" opacity="0.55" />
        <path d="M360 260 C 410 300, 450 250, 486 320" fill="none" stroke="#e7cfa4" strokeWidth="1.3" opacity="0.65" />
        <path d="M220 424 H466" fill="none" stroke="#e7c98a" strokeWidth="1.2" strokeDasharray="3 5" opacity="0.7" />
        <path d="M230 446 L343 368 L456 446" fill="none" stroke="#edd7ae" strokeWidth="2" />
        <g clipPath={`url(#${id}-pocket)`}>
          <rect x="160" y="240" width="46" height="190" fill="#fffaf3" opacity="0.55" className={reduced ? undefined : "still-sheen"} />
        </g>
      </g>

      <Rose transform="translate(118 400) scale(1.35)" fill={`url(#${id}-rose)`} live={!reduced} />

      <g filter={`url(#${id}-soft)`}>
        <rect x="468" y="292" width="196" height="148" rx="12" fill="#efd3a0" />
        <path d="M468 292 H664 V322 H468 Z" fill="#e4c07e" />
        <rect x="552" y="292" width="28" height="148" fill={`url(#${id}-ribbon)`} />
        <rect x="468" y="348" width="196" height="26" fill={`url(#${id}-ribbon)`} />
        <g>
          <path d="M566 274 C 512 236, 500 292, 546 306 C 514 318, 530 268, 566 280 Z" fill="color-mix(in srgb, var(--theme-primary, #E8558C) 62%, white)" />
          <path d="M566 274 C 620 236, 632 292, 586 306 C 618 318, 602 268, 566 280 Z" fill="var(--theme-primary, #E8558C)" />
          <path d="M552 304 C 536 346, 520 360, 508 378" fill="none" stroke="color-mix(in srgb, var(--theme-primary, #E8558C) 70%, white)" strokeWidth="10" strokeLinecap="round" />
          <path d="M580 304 C 600 348, 618 356, 634 372" fill="none" stroke="var(--theme-primary, #E8558C)" strokeWidth="10" strokeLinecap="round" />
          <ellipse cx="566" cy="292" rx="11" ry="9" fill="#fff6fa" />
        </g>
        <path d="M488 318 H644" stroke="#fff6e4" strokeWidth="1.4" opacity="0.45" />
        <path d="M500 410 H650" stroke="#e7c07a" strokeWidth="1.2" opacity="0.5" />
      </g>

      <g className={reduced ? undefined : "still-balloon"}>
        <path d="M676 134 C 698 168, 710 198, 656 228" fill="none" stroke="var(--theme-primary, #E8558C)" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M652 78c0-22 14-34 30-18 16-16 30 4 30 18 0 24-30 42-30 42s-30-18-30-42z" fill="var(--theme-primary, #E8558C)" />
        <path d="M668 70c0-10 6-16 12-8 8-8 14 2 14 10 0 12-14 20-14 20s-12-8-12-22z" fill="#fff7fb" opacity="0.7" />
        <path d="M676 122 L688 134 L664 134 Z" fill="color-mix(in srgb, var(--theme-primary, #E8558C) 70%, black)" />
      </g>

      {breaking ? (
        <g className="gift-burst">
          <path d="M300 340 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 z" fill="#f2d48a" />
          <path d="M390 348 l1.6 5 5 1.6 -5 1.6 -1.6 5 -1.6 -5 -5 -1.6 5 -1.6 z" fill="#f8b8ce" />
          <path d="M343 332 l1.4 4 4 1.4 -4 1.4 -1.4 4 -1.4 -4 -4 -1.4 4 -1.4 z" fill="#fff6d4" />
        </g>
      ) : null}

      <g className={breaking ? "letter-seal-break" : reduced ? "" : "letter-seal-shine"}>
        <circle cx="343" cy="378" r="24" fill={`url(#${id}-wax)`} />
        <circle cx="343" cy="378" r="17" fill="none" stroke="#fff6d4" strokeWidth="1.2" opacity="0.85" />
        <path d="M343 389s-7-4.4-7-8.6c0-2.2 1.8-3.8 3.6-3.8 1.2 0 2.2.6 3.4 1.7 1.2-1.1 2.2-1.7 3.4-1.7 1.8 0 3.6 1.6 3.6 3.8 0 4.2-7 8.6-7 8.6z" fill="#fff8e8" />
      </g>
    </svg>
  );
}

function Sprig({ live }: { live: boolean }) {
  const sway = live ? "still-sway" : undefined;
  return (
    <g>
      <g className={sway}>
        <path d="M86 310 C 64 250, 96 170, 140 112" fill="none" stroke="#8d6a96" strokeWidth="3.2" strokeLinecap="round" />
        <Leaf x={70} y={286} rotate={-58} fill="#c9b4e4" />
        <Leaf x={92} y={248} rotate={24} fill="#d7c4ee" />
        <Leaf x={78} y={214} rotate={-18} fill="#b7a0d4" />
        <Leaf x={112} y={188} rotate={-40} fill="#e4d8f6" />
        <Leaf x={126} y={148} rotate={18} fill="#cbb8ea" />
        <Leaf x={146} y={124} rotate={-12} fill="#efe6fb" />
        <circle cx="148" cy="108" r="6" fill="#f4b4c8" />
        <circle cx="148" cy="108" r="3" fill="#fff4f6" />
      </g>
      <g className={sway} style={live ? { animationDelay: "0.8s", transformOrigin: "80% 80%" } : undefined}>
        <path d="M620 230 C 668 176, 706 198, 736 146" fill="none" stroke="#7f8fbe" strokeWidth="3" strokeLinecap="round" />
        <Leaf x={652} y={214} rotate={36} fill="#c5c8ee" />
        <Leaf x={688} y={186} rotate={-28} fill="#d9d6f4" />
        <Leaf x={720} y={160} rotate={18} fill="#ece9fb" />
        <Leaf x={646} y={176} rotate={-50} fill="#b7b4e4" />
      </g>
    </g>
  );
}

function StillSparkles({ live }: { live: boolean }) {
  const bits = [
    { x: 168, y: 92, delay: "0s", fill: "#e8b85a" },
    { x: 430, y: 64, delay: "0.7s", fill: "#f4b4c8" },
    { x: 520, y: 150, delay: "1.3s", fill: "#e8b85a" },
    { x: 250, y: 150, delay: "0.4s", fill: "#d7c4ee" },
    { x: 700, y: 250, delay: "1.1s", fill: "#f8d7a6" },
  ];
  return (
    <g>
      {bits.map((bit) => (
        <g key={`${bit.x}-${bit.y}`} transform={`translate(${bit.x} ${bit.y})`}>
          <path
            d="M0 -8 L1.6 -1.6 L8 0 L1.6 1.6 L0 8 L-1.6 1.6 L-8 0 L-1.6 -1.6 Z"
            fill={bit.fill}
            className={live ? "still-twinkle" : undefined}
            style={live ? { animationDelay: bit.delay } : undefined}
          />
        </g>
      ))}
      {[
        { x: 200, y: 360, delay: "0s" },
        { x: 460, y: 120, delay: "1.4s" },
        { x: 680, y: 340, delay: "0.6s" },
      ].map((heart) => (
        <g key={`h-${heart.x}`} transform={`translate(${heart.x} ${heart.y}) scale(0.7)`}>
          <path
            d="M0 7C0 7-9-1-9-6-9-10-5-12 0-8 5-12 9-10 9-6 9-1 0 7 0 7Z"
            fill="var(--theme-primary, #E8558C)"
            opacity="0.75"
            className={live ? "still-drift" : undefined}
            style={live ? { animationDelay: heart.delay } : undefined}
          />
        </g>
      ))}
    </g>
  );
}

function Leaf({ x, y, rotate, fill }: { x: number; y: number; rotate: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d="M0 0 C 22 -34 48 -18 18 16 C 6 10 -6 6 0 0 Z" fill={fill} />
      <path d="M6 -2 C 14 -16 24 -14 16 6" fill="none" stroke="#fffaf6" strokeWidth="1.2" opacity="0.7" />
    </g>
  );
}

function Rose({ transform, fill, live = false }: { transform: string; fill: string; live?: boolean }) {
  return (
    <g transform={transform}>
      <g className={live ? "still-sway" : undefined} style={live ? { animationDuration: "7.2s", animationDelay: "0.4s" } : undefined}>
        <ellipse cx="-18" cy="22" rx="28" ry="10" fill="#7f9a62" transform="rotate(-36 -18 22)" />
        <ellipse cx="22" cy="24" rx="26" ry="9" fill="#a3b87e" transform="rotate(28 22 24)" />
        <ellipse cx="0" cy="8" rx="42" ry="18" fill={fill} transform="rotate(-34)" opacity="0.85" />
        <ellipse cx="2" cy="8" rx="40" ry="17" fill={fill} transform="rotate(24)" />
        <ellipse cx="0" cy="4" rx="34" ry="15" fill="#fff6f8" transform="rotate(86)" opacity="0.72" />
        <ellipse cx="0" cy="2" rx="28" ry="13" fill={fill} transform="rotate(150)" opacity="0.8" />
        <ellipse cx="-6" cy="0" rx="16" ry="10" fill="#fff6f8" transform="rotate(-20)" opacity="0.8" />
        <ellipse cx="7" cy="1" rx="15" ry="9" fill={fill} transform="rotate(30)" opacity="0.75" />
        <ellipse cx="0" cy="0" rx="12" ry="10" fill="#fff3f5" />
        <ellipse cx="-4" cy="-3" rx="7" ry="4.5" fill="#ffffff" opacity="0.7" />
      </g>
    </g>
  );
}

function Bear({ fur, live }: { fur: string; live: boolean }) {
  return (
    <g className={live ? "still-bob" : undefined}>
      <ellipse cx="612" cy="292" rx="78" ry="86" fill={fur} />
      <ellipse cx="612" cy="310" rx="46" ry="52" fill="#f6d8c4" />
      <ellipse cx="566" cy="360" rx="30" ry="18" fill="#b87a46" />
      <ellipse cx="658" cy="358" rx="30" ry="18" fill="#a86b3c" />
      <ellipse cx="548" cy="168" rx="24" ry="22" fill="#a86b3c" />
      <ellipse cx="548" cy="170" rx="13" ry="12" fill="#f4cbb4" />
      <ellipse cx="676" cy="164" rx="24" ry="22" fill="#a86b3c" />
      <ellipse cx="676" cy="166" rx="13" ry="12" fill="#f4cbb4" />
      <ellipse cx="612" cy="188" rx="64" ry="58" fill="#c88a56" />
      <ellipse cx="612" cy="210" rx="38" ry="28" fill="#f7dcc8" />
      <g className={live ? "still-eye" : undefined}>
        <ellipse cx="588" cy="184" rx="5.5" ry="6.5" fill="#3a2a24" />
        <circle cx="590" cy="182" r="1.6" fill="#fffaf3" />
      </g>
      <g className={live ? "still-eye" : undefined}>
        <ellipse cx="636" cy="184" rx="5.5" ry="6.5" fill="#3a2a24" />
        <circle cx="638" cy="182" r="1.6" fill="#fffaf3" />
      </g>
      <path d="M580 184 Q588 188 596 184" fill="none" stroke="#c88a56" strokeWidth="3.4" strokeLinecap="round" className={live ? "still-lid" : undefined} opacity={live ? undefined : 0} />
      <path d="M628 184 Q636 188 644 184" fill="none" stroke="#c88a56" strokeWidth="3.4" strokeLinecap="round" className={live ? "still-lid" : undefined} opacity={live ? undefined : 0} />
      <ellipse cx="612" cy="206" rx="7" ry="5" fill="#5c3a32" />
      <path d="M594 216 Q612 230 630 216" fill="none" stroke="#5c3a32" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="572" cy="204" rx="10" ry="5" fill="#e89aaa" opacity="0.5" />
      <ellipse cx="652" cy="204" rx="10" ry="5" fill="#e89aaa" opacity="0.5" />
      <path d="M548 286 Q520 330 548 352" fill="none" stroke="#c88a56" strokeWidth="22" strokeLinecap="round" />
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

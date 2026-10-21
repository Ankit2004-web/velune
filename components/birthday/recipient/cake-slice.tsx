const bands = [
  [0, 0.08, "#f4a8c4"],
  [0.08, 0.26, "#fff6ee"],
  [0.26, 0.4, "#e25586"],
  [0.4, 0.56, "#f6e9fb"],
  [0.56, 0.72, "#f7b7cf"],
  [0.72, 0.88, "#ffe4c4"],
  [0.88, 1, "#f3d0ae"],
] as const;

function sliceBand(t0: number, t1: number) {
  const left = (t: number) => [38 + 8 * t, 58 + 128 * t] as const;
  const right = (t: number) => [118 + 12 * t, 66 + 112 * t] as const;
  const [x1, y1] = left(t0);
  const [x2, y2] = right(t0);
  const [x3, y3] = right(t1);
  const [x4, y4] = left(t1);
  return `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4} Z`;
}

export function CakeSlice({ reduced }: { reduced: boolean }) {
  return (
    <svg
      viewBox="0 0 170 220"
      className={`pointer-events-none absolute left-[50%] top-[32%] z-20 w-[5.2rem] drop-shadow-[0_16px_14px_rgba(12,4,24,0.45)] sm:left-[60%] sm:top-[33%] sm:w-[8rem] ${reduced ? "cake-slice-still" : "cake-slice"}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="velune-slice-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe4ef" />
          <stop offset="55%" stopColor="#f3a0c2" />
          <stop offset="100%" stopColor="#c96b94" />
        </linearGradient>
        <radialGradient id="velune-slice-top" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fff8fc" />
          <stop offset="70%" stopColor="#f7b7cf" />
          <stop offset="100%" stopColor="#e25586" />
        </radialGradient>
      </defs>
      <ellipse cx="86" cy="198" rx="48" ry="8" fill="#14081f" opacity="0.35" />
      <path d="M34 52 C 30 96, 36 150, 48 176 L 136 162 C 128 92, 116 50, 78 42 Z" fill="url(#velune-slice-side)" />
      <path d="M48 70 C 52 120, 58 150, 64 168" fill="none" stroke="white" strokeWidth="3" opacity="0.35" strokeLinecap="round" />
      <ellipse cx="78" cy="52" rx="46" ry="16" fill="url(#velune-slice-top)" />
      <ellipse cx="64" cy="48" rx="16" ry="5" fill="white" opacity="0.4" />
      {bands.map(([start, end, color]) => (
        <path key={color} d={sliceBand(start, end)} fill={color} />
      ))}
      <path d="M38 58 L46 186" stroke="#e7b4c8" strokeWidth="1.4" />
      <circle cx="70" cy="46" r="5" fill="#E8558C" />
      <circle cx="70" cy="46" r="2" fill="#fff7fb" />
      <circle cx="92" cy="50" r="1.6" fill="#D7A23B" />
    </svg>
  );
}

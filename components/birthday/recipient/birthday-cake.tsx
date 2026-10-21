function Rose({ x, y, color, size = 1 }: { x: number; y: number; color: string; size?: number }) {
  const petals = [
    [0, -9],
    [8, -4],
    [7, 6],
    [0, 9],
    [-7, 6],
    [-8, -4],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {petals.map(([px, py]) => (
        <circle key={`${px}-${py}`} cx={px} cy={py} r="6.2" fill={color} />
      ))}
      <circle r="4.2" fill="#fff7fb" />
      <circle r="1.7" fill={color} />
    </g>
  );
}

function cutBand(t0: number, t1: number) {
  const left = (t: number) => [228 + 18 * t, 170 + 182 * t] as const;
  const right = (t: number) => [268 + 10 * t, 160 + 180 * t] as const;
  const [x1, y1] = left(t0);
  const [x2, y2] = right(t0);
  const [x3, y3] = right(t1);
  const [x4, y4] = left(t1);
  return `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4} Z`;
}

const layers = [
  [0, 0.08, "#f4a8c4"],
  [0.08, 0.26, "#fff6ee"],
  [0.26, 0.4, "#e25586"],
  [0.4, 0.56, "#f6e9fb"],
  [0.56, 0.72, "#f7b7cf"],
  [0.72, 0.88, "#ffe4c4"],
  [0.88, 1, "#f3d0ae"],
] as const;

const drips = [
  [108, 186, 20],
  [142, 198, 36],
  [176, 206, 18],
  [214, 208, 42],
  [250, 202, 24],
  [286, 190, 16],
] as const;

export function BirthdayCake({ cut, cutting }: { cut: boolean; cutting: boolean }) {
  return (
    <svg viewBox="0 0 420 500" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="velune-cut-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffe4ef" />
          <stop offset="28%" stopColor="#f7b7cf" />
          <stop offset="70%" stopColor="#e48ab0" />
          <stop offset="100%" stopColor="#b86b96" />
        </linearGradient>
        <radialGradient id="velune-cut-top" cx="36%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#fff8fc" />
          <stop offset="38%" stopColor="#ffd0e2" />
          <stop offset="100%" stopColor="#e25586" />
        </radialGradient>
        <linearGradient id="velune-cut-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff4cc" />
          <stop offset="42%" stopColor="#e2b34e" />
          <stop offset="100%" stopColor="#8a5a12" />
        </linearGradient>
        <linearGradient id="velune-cut-gold-flat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff6d4" />
          <stop offset="50%" stopColor="#d7a23b" />
          <stop offset="100%" stopColor="#9a6820" />
        </linearGradient>
        <clipPath id="velune-cake-hole">
          <path
            clipRule="evenodd"
            fillRule="evenodd"
            d="M0 0 H420 V500 H0 Z M272 154 L368 136 L376 392 L284 400 Z"
          />
        </clipPath>
      </defs>

      <ellipse cx="200" cy="446" rx="132" ry="14" fill="#14081f" opacity="0.45" />
      <ellipse cx="200" cy="430" rx="78" ry="12" fill="#5a3c12" />
      <ellipse cx="200" cy="424" rx="74" ry="10" fill="url(#velune-cut-gold)" />
      <path d="M184 396 L192 422 L208 422 L216 396 Z" fill="url(#velune-cut-gold)" />
      <ellipse cx="200" cy="396" rx="28" ry="6" fill="#f3d48a" />
      <ellipse cx="200" cy="388" rx="148" ry="18" fill="#6d4a16" />
      <ellipse cx="200" cy="380" rx="144" ry="16" fill="url(#velune-cut-gold-flat)" />
      <ellipse cx="158" cy="376" rx="42" ry="5" fill="white" opacity="0.38" />

      <ellipse cx="200" cy="368" rx="112" ry="12" fill="#4a2140" opacity="0.28" />
      <g clipPath={cut ? "url(#velune-cake-hole)" : undefined}>
      <path
        d="M74 156 L74 348 C74 378 326 378 326 348 L326 156 C326 186 74 186 74 156 Z"
        fill="url(#velune-cut-side)"
      />
      <ellipse cx="118" cy="270" rx="16" ry="78" fill="white" opacity="0.16" />
      <path d="M286 170 C 318 210, 324 320, 312 368 L 326 356 L 326 164 Z" fill="#7a3d62" opacity="0.2" />

      <path d="M74 292 C74 306 326 306 326 292 C326 304 74 304 74 292 Z" fill="#efe4fb" />
      <path d="M74 292 C74 298 326 298 326 292 C326 286 74 286 74 292 Z" fill="#f8f3fc" />
      <path d="M86 292 H314" stroke="#D7A23B" strokeWidth="1.4" opacity="0.85" />

      <path
        d="M96 248 Q 132 278 168 246 Q 204 214 240 248 Q 272 276 300 246"
        fill="none"
        stroke="#fff7fb"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      {[132, 204, 272].map((x) => (
        <circle key={x} cx={x} cy={x === 204 ? 214 : 276} r="3.2" fill="#D7A23B" />
      ))}

      {drips
        .filter((drip) => !cut || drip[0] < 278)
        .map(([x, y, length]) => (
          <path
            key={`${x}-${y}`}
            d={`M ${x - 7} ${y} Q ${x} ${y + length} ${x + 8} ${y} Q ${x} ${y + length - 8} ${x - 7} ${y} Z`}
            fill="#ffd6e6"
          />
        ))}

      {[28, 52, 78, 104, 128, 152].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const cx = 200 + Math.cos(rad) * 118;
        const cy = 352 + Math.sin(rad) * 18;
        if (cut && cx > 292) return null;
        return <circle key={deg} cx={cx} cy={cy} r="5.5" fill="#fff6fb" stroke="#f3c6da" strokeWidth="1" />;
      })}

      <ellipse cx="200" cy="156" rx="126" ry="34" fill="url(#velune-cut-top)" />
      <ellipse cx="200" cy="156" rx="126" ry="34" fill="none" stroke="white" strokeWidth="2" opacity="0.35" />
      <ellipse cx="162" cy="146" rx="46" ry="12" fill="white" opacity="0.42" />
      <ellipse cx="200" cy="148" rx="92" ry="18" fill="none" stroke="#fff6fb" strokeWidth="2.2" opacity="0.55" />

      {[210, 250, 160, 120].map((deg, index) => {
        const rad = (deg * Math.PI) / 180;
        const cx = 200 + Math.cos(rad) * 108;
        const cy = 156 + Math.sin(rad) * 26;
        return <circle key={deg} cx={cx} cy={cy} r={index % 2 ? 4.5 : 3.5} fill="#fff7fb" opacity="0.9" />;
      })}

      <Rose x={132} y={150} color="#E8558C" size={1.05} />
      <Rose x={176} y={138} color="#fff4f8" size={0.92} />
      <Rose x={214} y={154} color="#c9a0e4" size={0.84} />
      <Rose x={158} y={166} color="#f7b7cf" size={0.62} />
      <path d="M188 132 C 198 122, 210 126, 206 136 C 198 130, 190 132, 188 132 Z" fill="#D7A23B" />
      <path d="M236 146 C 248 138, 258 146, 248 154 C 242 146, 236 148, 236 146 Z" fill="#e2b34e" />
      <circle cx="196" cy="128" r="2.4" fill="#D7A23B" />
      <circle cx="228" cy="136" r="1.8" fill="#fff6d4" />
      <circle cx="146" cy="138" r="1.8" fill="#D7A23B" />
      <circle cx="118" cy="160" r="2" fill="#fff6d4" />
      </g>

      {cut ? (
        <g clipPath="url(#velune-cake-hole)">
          <path d="M206 152 L262 138 L274 172 L220 180 Z" fill="#fff3ea" />
          <path d="M224 158 L256 148 L264 166 L232 172 Z" fill="#ffe8d4" />
          <circle cx="242" cy="158" r="1.2" fill="#e7c3a2" />
          <circle cx="252" cy="152" r="1" fill="#d7a23b" />
          {layers.map(([start, end, color]) => (
            <path key={color} d={cutBand(start, end)} fill={color} />
          ))}
          <path d="M228 170 L246 352" stroke="#c984a4" strokeWidth="2" />
          <path d="M268 160 L278 340" stroke="#fff8f4" strokeWidth="1.5" opacity="0.8" />
        </g>
      ) : null}

      {cutting ? (
        <path
          className="cake-cut-line"
          d="M206 150 C 244 136, 286 148, 324 174"
          fill="none"
          stroke="#fff8f4"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ) : null}

      <ellipse cx="92" cy="402" rx="9" ry="4" fill="#f7b7cf" transform="rotate(-24 92 402)" />
      <ellipse cx="118" cy="412" rx="7" ry="3.2" fill="#fff0f6" transform="rotate(18 118 412)" />
      <ellipse cx="312" cy="408" rx="8" ry="3.4" fill="#E8558C" transform="rotate(16 312 408)" />
      <ellipse cx="338" cy="396" rx="6" ry="3" fill="#f3a0c2" transform="rotate(-18 338 396)" />
    </svg>
  );
}

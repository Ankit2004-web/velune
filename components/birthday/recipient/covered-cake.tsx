export function CoveredCake({ reduced, className = "" }: { reduced: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 520 340" className={className} role="img" aria-label="A cake covered in pink silk with a gold bow">
      <defs>
        <linearGradient id="reveal-cloth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe4f0" />
          <stop offset="38%" stopColor="#f7a3c4" />
          <stop offset="100%" stopColor="#e25586" />
        </linearGradient>
        <linearGradient id="reveal-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff1c9" />
          <stop offset="42%" stopColor="#d7a23b" />
          <stop offset="100%" stopColor="#8d6418" />
        </linearGradient>
        <radialGradient id="reveal-cake-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd0e4" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#e8558c" stopOpacity="0" />
        </radialGradient>
        <filter id="reveal-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <ellipse cx="260" cy="188" rx="150" ry="72" fill="url(#reveal-cake-glow)" filter="url(#reveal-soft)" />
      <ellipse cx="260" cy="292" rx="108" ry="12" fill="rgba(8,4,20,0.45)" />

      <path d="M232 248 L244 286 L276 286 L288 248 Z" fill="url(#reveal-gold)" />
      <ellipse cx="260" cy="292" rx="52" ry="11" fill="#8d6418" />
      <ellipse cx="260" cy="286" rx="48" ry="8" fill="url(#reveal-gold)" />
      <ellipse cx="260" cy="246" rx="156" ry="16" fill="#6a4814" />
      <ellipse cx="260" cy="238" rx="150" ry="13" fill="url(#reveal-gold)" />
      <ellipse cx="210" cy="234" rx="28" ry="4" fill="rgba(255,255,255,0.35)" />

      <path
        d="M92 214 C 118 132, 176 108, 230 96 C 248 118, 272 118, 290 96 C 344 108, 402 132, 428 214 C 418 232, 382 222, 352 236 C 324 214, 292 246, 260 228 C 228 246, 196 214, 168 236 C 138 222, 102 232, 92 214 Z"
        fill="#6e2148"
      />
      <path
        d="M92 206 C 120 124, 178 96, 232 84 C 250 108, 270 108, 288 84 C 342 96, 400 124, 428 206 C 416 228, 378 214, 346 230 C 318 206, 290 242, 260 222 C 230 242, 202 206, 174 230 C 142 214, 104 228, 92 206 Z"
        fill="url(#reveal-cloth)"
      />
      <path
        className={reduced ? "" : "reveal-sheen"}
        d="M150 168 C 176 132, 214 118, 236 128 C 214 156, 188 176, 156 188 C 140 178, 138 172, 150 168 Z"
        fill="rgba(255,255,255,0.38)"
      />
      <path
        d="M168 214 C 190 198, 214 214, 236 204 C 214 220, 190 226, 168 214 Z"
        fill="rgba(255,255,255,0.16)"
      />

      <g transform="translate(260 96)">
        <path d="M-1 6 C -30 34, -8 70, -46 96 L -28 102 C -2 74, -12 42, 6 14 Z" fill="url(#reveal-gold)" />
        <path d="M1 6 C 34 36, 10 74, 50 98 L 32 104 C 4 76, 14 44, -4 14 Z" fill="url(#reveal-gold)" />
        <path d="M-4 2 C -34 -34, -86 -24, -74 6 C -88 28, -34 34, -2 8 Z" fill="url(#reveal-gold)" />
        <path d="M4 2 C 34 -34, 86 -24, 74 6 C 88 28, 34 34, 2 8 Z" fill="url(#reveal-gold)" />
        <path d="M-10 0 C -28 -16, -52 -8, -44 6 C -30 12, -16 8, -8 4 Z" fill="#fff3cc" opacity="0.55" />
        <path d="M12 -2 C 30 -18, 54 -6, 42 8 C 28 12, 16 6, 8 2 Z" fill="#fff8e6" opacity="0.28" />
        <ellipse cx="0" cy="5" rx="10" ry="8" fill="#f6e2a2" />
        <ellipse cx="0" cy="5" rx="4.5" ry="3.5" fill="#a56d16" />
      </g>

      <circle className={reduced ? "" : "reveal-spark"} cx="214" cy="70" r="2" fill="#fff6d8" />
      <circle className={reduced ? "" : "reveal-spark"} cx="318" cy="96" r="1.6" fill="#fff" style={{ animationDelay: "0.8s" }} />
      <circle className={reduced ? "" : "reveal-spark"} cx="186" cy="132" r="1.4" fill="#ffd6e8" style={{ animationDelay: "1.4s" }} />
    </svg>
  );
}

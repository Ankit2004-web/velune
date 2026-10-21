export function MagicLamp({ reduced, className = "" }: { reduced: boolean; className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 220 150" className="w-full overflow-visible">
        <defs>
          <linearGradient id="wish-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff1c2" />
            <stop offset="45%" stopColor="#d7a23b" />
            <stop offset="100%" stopColor="#8a5a12" />
          </linearGradient>
          <radialGradient id="wish-lamp-glow" cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#ffe08a" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#d7a23b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="118" cy="78" rx="54" ry="28" fill="url(#wish-lamp-glow)" className={reduced ? "" : "wish-glow"} />
        <path
          d="M78 86 C 70 70, 86 58, 104 64 C 112 52, 132 50, 142 62 C 164 56, 184 72, 176 90 C 196 96, 188 118, 164 114 L 92 114 C 68 118, 60 100, 78 86 Z"
          fill="url(#wish-gold)"
        />
        <path d="M142 70 C 168 62, 196 74, 188 96" fill="none" stroke="#f6e2a2" strokeWidth="6" strokeLinecap="round" />
        <path d="M86 96 C 70 110, 58 108, 52 96" fill="none" stroke="url(#wish-gold)" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="128" cy="112" rx="46" ry="8" fill="#8a5a12" />
        <ellipse cx="128" cy="108" rx="40" ry="6" fill="#f3d48a" />
        <path d="M118 64 C 122 48, 134 40, 132 28" fill="none" stroke="#e7c56a" strokeWidth="4" strokeLinecap="round" />
        <circle cx="132" cy="24" r="5" fill="#f8e7b0" />
        <path
          className={reduced ? "" : "wish-smoke"}
          d="M132 20 C 120 0, 150 -16, 138 -36 C 126 -54, 156 -70, 140 -92"
          fill="none"
          stroke="rgba(214,140,230,0.75)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          className={reduced ? "" : "wish-smoke"}
          d="M132 18 C 146 -4, 112 -22, 136 -42"
          fill="none"
          stroke="rgba(241,196,255,0.45)"
          strokeWidth="4"
          strokeLinecap="round"
          style={{ animationDelay: "0.6s" }}
        />
      </svg>
    </div>
  );
}

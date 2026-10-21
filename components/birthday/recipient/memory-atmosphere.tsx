function Lantern({ id, className }: { id: string; className: string }) {
  return (
    <svg viewBox="0 0 48 78" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6d4" />
          <stop offset="100%" stopColor="#d7a23b" />
        </linearGradient>
      </defs>
      <ellipse cx="24" cy="70" rx="12" ry="3" fill="#d7a23b" opacity="0.35" />
      <rect x="20" y="4" width="8" height="6" rx="1.5" fill="#8a5a12" />
      <path d="M12 16 H36 L32 58 H16 Z" fill={`url(#${id})`} />
      <rect x="16" y="24" width="16" height="20" rx="2" fill="#fff8e4" opacity="0.9" />
    </svg>
  );
}

function RoseSpray({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 140 100" className={className} aria-hidden="true">
      <path d="M16 88 C 46 48, 78 58, 118 16" fill="none" stroke="#3f6d48" strokeWidth="2.2" />
      <ellipse cx="42" cy="62" rx="14" ry="6" fill="#6ea36a" transform="rotate(-28 42 62)" />
      <ellipse cx="78" cy="42" rx="12" ry="5" fill="#7fb57a" transform="rotate(18 78 42)" />
      <g transform="translate(36 70)">
        <circle cx="-7" cy="0" r="8" fill="#E8558C" />
        <circle cx="7" cy="2" r="8" fill="#f3a0c2" />
        <circle r="3.2" fill="#fff6fb" />
      </g>
      <g transform="translate(72 38)">
        <circle cx="-8" cy="0" r="9" fill="#f7b7cf" />
        <circle cx="8" cy="1" r="9" fill="#E8558C" />
        <circle r="3.4" fill="#fff7fb" />
      </g>
      <g transform="translate(110 18)">
        <circle cx="-6" cy="0" r="7" fill="#fff0f6" />
        <circle cx="6" cy="1" r="7" fill="#f3a0c2" />
        <circle r="2.8" fill="#fff" />
      </g>
    </svg>
  );
}

const stars = [
  { left: "8%", top: "10%", delay: "0s" },
  { left: "16%", top: "18%", delay: "1.2s" },
  { left: "24%", top: "8%", delay: "0.4s" },
  { left: "74%", top: "8%", delay: "1.6s" },
  { left: "86%", top: "14%", delay: "0.7s" },
  { left: "93%", top: "22%", delay: "1.4s" },
];

const petals = [
  { left: "6%", top: "42%", delay: "0s" },
  { left: "14%", top: "68%", delay: "1.1s" },
  { left: "84%", top: "46%", delay: "0.5s" },
  { left: "91%", top: "66%", delay: "1.6s" },
  { left: "4%", top: "78%", delay: "0.8s" },
];

export function MemoryAtmosphere({ reduced }: { reduced: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(232,85,140,0.28),transparent_42%),radial-gradient(ellipse_at_80%_0%,rgba(215,162,59,0.16),transparent_32%),linear-gradient(180deg,#3a1868_0%,#1a0b36_46%,#120818_100%)]" />
      <div className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,85,140,0.12),transparent_55%)] ${reduced ? "" : "memory-haze"}`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_46%,rgba(8,4,18,0.55)_100%)]" />

      <svg viewBox="0 0 80 80" className="absolute right-[4%] top-[6%] hidden h-14 w-14 sm:block lg:h-16 lg:w-16">
        <defs>
          <mask id="memory-moon">
            <rect width="80" height="80" fill="black" />
            <circle cx="34" cy="40" r="20" fill="white" />
            <circle cx="46" cy="34" r="16" fill="black" />
          </mask>
        </defs>
        <circle cx="34" cy="40" r="28" fill="#f8e7b0" opacity="0.25" />
        <circle cx="34" cy="40" r="20" fill="#f8e7b0" mask="url(#memory-moon)" />
      </svg>

      {stars.map((star) => (
        <span
          key={`${star.left}-${star.top}`}
          className={`absolute h-1 w-1 rounded-full bg-[#fff6d8] ${reduced ? "" : "reveal-spark"}`}
          style={{ left: star.left, top: star.top, animationDelay: star.delay }}
        />
      ))}

      <svg viewBox="0 0 800 180" className="absolute bottom-[14%] left-0 h-28 w-full sm:h-36" preserveAspectRatio="none">
        <path d="M0 120 C 80 90, 140 130, 220 100 C 300 70, 360 120, 460 96 C 560 72, 640 120, 800 88 L800 180 L0 180 Z" fill="#140826" opacity="0.72" />
        <path d="M0 132 C 120 118, 220 150, 340 128 C 480 104, 620 146, 800 120 L800 180 L0 180 Z" fill="#241043" />
      </svg>
      <div className="absolute inset-x-[12%] bottom-[12%] h-10 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(232,85,140,0.28),rgba(43,21,89,0.05)_55%,transparent_74%)]" />

      <span className={`absolute left-[5%] top-[30%] hidden h-14 w-14 rounded-full bg-[#ffe08a]/40 blur-md md:block ${reduced ? "" : "cake-lantern"}`} />
      <Lantern id="memory-lantern-a" className={`absolute left-[5%] top-[28%] hidden h-16 w-10 md:block ${reduced ? "" : "cake-lantern"}`} />
      <span className={`absolute right-[5%] top-[26%] hidden h-14 w-14 rounded-full bg-[#ffe08a]/35 blur-md lg:block ${reduced ? "" : "cake-lantern"}`} />
      <Lantern id="memory-lantern-b" className={`absolute right-[5%] top-[24%] hidden h-20 w-12 lg:block ${reduced ? "" : "cake-lantern"}`} />

      <span className="absolute bottom-[16%] left-[8%] hidden h-7 w-4 rounded-sm bg-gradient-to-b from-[#fff6e4] to-[#f0d29a] md:block">
        <span className={`absolute -top-3 left-1/2 h-3 w-2 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#D7A23B] to-[#fff6d0] ${reduced ? "" : "reveal-flame"}`} />
      </span>
      <span className="absolute bottom-[15%] right-[10%] hidden h-7 w-4 rounded-sm bg-gradient-to-b from-[#fff6e4] to-[#f0d29a] lg:block">
        <span className={`absolute -top-3 left-1/2 h-3 w-2 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#D7A23B] to-[#fff6d0] ${reduced ? "" : "reveal-flame"}`} />
      </span>

      <RoseSpray className="absolute bottom-[14%] left-0 hidden h-24 w-36 opacity-90 lg:block" />
      <RoseSpray className="absolute bottom-[16%] right-0 hidden h-24 w-36 -scale-x-100 opacity-90 lg:block" />

      {petals.map((petal) => (
        <span
          key={petal.left + petal.top}
          className={`absolute hidden h-2.5 w-4 rounded-[50%] bg-gradient-to-br from-[#ffd6e6] to-[#E8558C] md:block ${reduced ? "" : "cake-petal"}`}
          style={{ left: petal.left, top: petal.top, animationDelay: petal.delay }}
        />
      ))}
      {[
        ["7%", "30%"],
        ["92%", "34%"],
        ["10%", "56%"],
      ].map(([left, top], index) => (
        <span
          key={left}
          className={`absolute h-1.5 w-1.5 rounded-full bg-[#f8e7b0] ${reduced ? "" : "cake-mote"}`}
          style={{ left, top, animationDelay: `${index * 0.6}s` }}
        />
      ))}
    </div>
  );
}

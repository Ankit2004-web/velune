function Lantern({ id, className }: { id: string; className: string }) {
  return (
    <svg viewBox="0 0 48 78" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6d4" />
          <stop offset="100%" stopColor="#d7a23b" />
        </linearGradient>
      </defs>
      <ellipse cx="24" cy="70" rx="10" ry="3" fill="#d7a23b" opacity="0.35" />
      <rect x="20" y="4" width="8" height="5" rx="1" fill="#8a5a12" />
      <path d="M14 14 H34 L31 56 H17 Z" fill={`url(#${id})`} />
      <rect x="18" y="24" width="12" height="16" rx="2" fill="#fff8e4" opacity="0.85" />
    </svg>
  );
}

function RoseCluster({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 160" className={className} aria-hidden="true">
      <path d="M30 150 C 40 90, 20 70, 36 30" fill="none" stroke="#3f6b45" strokeWidth="2" />
      <circle cx="34" cy="36" r="12" fill="#E8558C" />
      <circle cx="48" cy="30" r="10" fill="#f7b7cf" />
      <circle cx="40" cy="24" r="6" fill="#fff4f8" />
      <circle cx="70" cy="78" r="11" fill="#c43d6e" />
      <circle cx="84" cy="70" r="9" fill="#f3a0c2" />
      <ellipse cx="22" cy="70" rx="12" ry="5" fill="#6ea36a" transform="rotate(-20 22 70)" />
    </svg>
  );
}

const petals = [
  { left: "8%", top: "30%", delay: "0s" },
  { left: "14%", top: "62%", delay: "1.1s" },
  { left: "84%", top: "28%", delay: "0.4s" },
  { left: "90%", top: "66%", delay: "1.5s" },
];

export function FinaleAtmosphere({ reduced }: { reduced: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,85,140,0.28),transparent_40%),radial-gradient(ellipse_at_top,rgba(91,50,196,0.35),transparent_46%),linear-gradient(180deg,#3a1868_0%,#1a0b36_55%,#100719_100%)]" />
      <div className={`absolute inset-0 bg-[radial-gradient(ellipse_at_50%_28%,rgba(243,77,145,0.2),transparent_36%)] ${reduced ? "" : "finale-haze"}`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(8,4,18,0.55)_100%)]" />
      <svg viewBox="0 0 80 80" className="absolute right-[8%] top-[8%] hidden h-12 w-12 sm:block">
        <defs>
          <mask id="finale-moon">
            <rect width="80" height="80" fill="black" />
            <circle cx="34" cy="40" r="18" fill="white" />
            <circle cx="46" cy="34" r="15" fill="black" />
          </mask>
        </defs>
        <circle cx="34" cy="40" r="18" fill="#f8e7b0" mask="url(#finale-moon)" />
      </svg>
      <svg viewBox="0 0 800 140" className="absolute bottom-[18%] left-0 h-24 w-full opacity-80" preserveAspectRatio="none">
        <path d="M0 90 L40 90 L48 40 L70 90 L120 90 L150 20 C170 0 200 0 220 30 L240 90 L300 90 L330 50 L338 90 L420 90 L460 24 C490 0 540 8 560 40 L580 90 L660 90 L700 60 L800 90 L800 140 L0 140 Z" fill="#140826" />
        <circle cx="190" cy="36" r="2" fill="#f6d98a" />
        <circle cx="470" cy="48" r="2" fill="#ffe08a" />
      </svg>
      <span className={`absolute left-[4%] top-[24%] hidden h-14 w-14 rounded-full bg-[#ffe08a]/40 blur-md md:block ${reduced ? "" : "cake-lantern"}`} />
      <Lantern id="finale-lantern-a" className={`absolute left-[4%] top-[22%] hidden h-16 w-10 md:block ${reduced ? "" : "cake-lantern"}`} />
      <span className={`absolute right-[4%] top-[26%] hidden h-14 w-14 rounded-full bg-[#ffe08a]/35 blur-md lg:block ${reduced ? "" : "cake-lantern"}`} />
      <Lantern id="finale-lantern-b" className={`absolute right-[4%] top-[24%] hidden h-20 w-12 lg:block ${reduced ? "" : "cake-lantern"}`} />
      <RoseCluster className="absolute bottom-[12%] left-0 hidden h-40 w-32 lg:block" />
      <RoseCluster className="absolute bottom-[14%] right-0 hidden h-40 w-32 -scale-x-100 lg:block" />
      {petals.map((petal) => (
        <span
          key={petal.left + petal.top}
          className={`absolute hidden h-2.5 w-4 rounded-[50%] bg-gradient-to-br from-[#ffd6e6] to-[#E8558C] md:block ${reduced ? "" : "cake-petal"}`}
          style={{ left: petal.left, top: petal.top, animationDelay: petal.delay }}
        />
      ))}
      {[
        ["18%", "18%"],
        ["76%", "16%"],
        ["12%", "48%"],
      ].map(([left, top], index) => (
        <span key={left} className={`absolute h-1.5 w-1.5 rounded-full bg-[#f8e7b0] ${reduced ? "" : "cake-mote"}`} style={{ left, top, animationDelay: `${index * 0.5}s` }} />
      ))}
      <div className="absolute inset-x-[14%] bottom-[8%] h-8 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(232,85,140,0.28),transparent_72%)]" />
    </div>
  );
}

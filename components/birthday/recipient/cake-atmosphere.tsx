function RoseCluster({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden="true">
      <path d="M20 78 C 40 40, 70 46, 96 18" fill="none" stroke="#3d6b45" strokeWidth="2.4" />
      <ellipse cx="34" cy="58" rx="12" ry="6" fill="#6ea36a" transform="rotate(-30 34 58)" />
      <ellipse cx="62" cy="40" rx="11" ry="5" fill="#7fb57a" transform="rotate(20 62 40)" />
      <g transform="translate(28 62)">
        <ellipse cx="-6" cy="0" rx="8" ry="4" fill="#E8558C" transform="rotate(-20)" />
        <ellipse cx="6" cy="0" rx="8" ry="4" fill="#f08ab0" transform="rotate(18)" />
        <circle r="3" fill="#fff4f8" />
      </g>
      <g transform="translate(58 36)">
        <ellipse cx="-7" cy="0" rx="9" ry="4.5" fill="#f7b7cf" transform="rotate(-16)" />
        <ellipse cx="7" cy="0" rx="9" ry="4.5" fill="#E8558C" transform="rotate(24)" />
        <circle r="3.2" fill="#fff7fb" />
      </g>
      <g transform="translate(90 20)">
        <ellipse cx="-6" cy="0" rx="8" ry="4" fill="#fff0f6" transform="rotate(-24)" />
        <ellipse cx="6" cy="0" rx="8" ry="4" fill="#f3a0c2" transform="rotate(16)" />
        <circle r="2.8" fill="#fff" />
      </g>
    </svg>
  );
}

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
      <path d="M18 16 H30" stroke="#8a5a12" strokeWidth="1.4" />
    </svg>
  );
}

const petals = [
  { left: "12%", top: "22%", delay: "0s", duration: "7s" },
  { left: "22%", top: "64%", delay: "1.2s", duration: "8s" },
  { left: "78%", top: "18%", delay: "0.4s", duration: "6.5s" },
  { left: "86%", top: "58%", delay: "1.8s", duration: "7.5s" },
  { left: "48%", top: "14%", delay: "0.8s", duration: "9s" },
  { left: "70%", top: "72%", delay: "1.4s", duration: "8.4s" },
];

const motes = [
  { left: "18%", top: "30%", delay: "0s" },
  { left: "30%", top: "18%", delay: "1s" },
  { left: "74%", top: "26%", delay: "0.6s" },
  { left: "84%", top: "42%", delay: "1.6s" },
  { left: "16%", top: "48%", delay: "0.3s" },
  { left: "62%", top: "16%", delay: "1.1s" },
];

export function CakeAtmosphere({ reduced, celebrate }: { reduced: boolean; celebrate: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,85,140,0.28),transparent_46%),radial-gradient(ellipse_at_top,rgba(91,50,196,0.4),transparent_52%),linear-gradient(180deg,#2a1460,#140826_72%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(8,4,18,0.55)_100%)]" />
      <span className="absolute left-[8%] top-[28%] h-24 w-24 rounded-full bg-[#E8558C]/25 blur-2xl" />
      <span className="absolute right-[10%] top-[22%] h-20 w-20 rounded-full bg-[#d7a23b]/20 blur-2xl" />
      <span className="absolute bottom-[18%] left-[6%] h-16 w-16 rounded-full bg-[#E8558C]/40 blur-md" />
      <span className="absolute bottom-[16%] right-[7%] h-14 w-14 rounded-full bg-[#f3a0c2]/35 blur-md" />
      <span className={`absolute left-[4%] top-[36%] hidden h-16 w-16 rounded-full bg-[#ffe08a]/50 blur-md md:block ${reduced ? "" : "cake-lantern"}`} />
      <Lantern id="velune-lantern-a" className={`absolute left-[4%] top-[34%] hidden h-16 w-10 md:block ${reduced ? "" : "cake-lantern"}`} />
      <span className={`absolute right-[4%] top-[30%] hidden h-16 w-16 rounded-full bg-[#ffe08a]/45 blur-md lg:block ${reduced ? "" : "cake-lantern"}`} />
      <Lantern id="velune-lantern-b" className={`absolute right-[5%] top-[28%] hidden h-20 w-12 lg:block ${reduced ? "" : "cake-lantern"}`} />
      <RoseCluster className="absolute bottom-[18%] left-[2%] hidden h-24 w-32 opacity-90 lg:block" />
      <RoseCluster className="absolute right-[2%] top-[14%] hidden h-20 w-28 -scale-x-100 opacity-80 lg:block" />
      {petals.map((petal) => (
        <span
          key={petal.left + petal.top}
          className={`absolute h-2.5 w-4 rounded-[50%] bg-gradient-to-br from-[#ffd6e6] to-[#E8558C] ${reduced ? "" : "cake-petal"}`}
          style={{ left: petal.left, top: petal.top, animationDelay: petal.delay, animationDuration: petal.duration }}
        />
      ))}
      {motes.map((mote) => (
        <span
          key={mote.left + mote.top}
          className={`absolute h-1.5 w-1.5 rounded-full bg-[#f8e7b0] ${reduced ? "" : "cake-mote"}`}
          style={{ left: mote.left, top: mote.top, animationDelay: mote.delay }}
        />
      ))}
      {celebrate
        ?             [
            ["54%", "38%"],
            ["63%", "34%"],
            ["67%", "46%"],
            ["48%", "44%"],
          ].map(([left, top], index) => (
            <svg
              key={left}
              viewBox="0 0 24 24"
              className="cake-twinkle absolute h-4 w-4 text-[#f8e7b0]"
              style={{ left, top, animationDelay: `${index * 0.12}s` }}
            >
              <path d="M12 1 L13.6 9.2 L22 12 L13.6 14.8 L12 23 L10.4 14.8 L2 12 L10.4 9.2 Z" fill="currentColor" />
            </svg>
          ))
        : null}
    </div>
  );
}

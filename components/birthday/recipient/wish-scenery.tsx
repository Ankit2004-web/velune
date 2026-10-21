const stars = [
  { left: "12%", top: "14%", delay: "0s" },
  { left: "22%", top: "28%", delay: "1.1s" },
  { left: "38%", top: "12%", delay: "0.4s" },
  { left: "62%", top: "18%", delay: "1.6s" },
  { left: "74%", top: "10%", delay: "0.8s" },
  { left: "84%", top: "26%", delay: "1.3s" },
  { left: "48%", top: "8%", delay: "0.2s" },
  { left: "30%", top: "18%", delay: "1.8s" },
  { left: "68%", top: "32%", delay: "0.6s" },
  { left: "90%", top: "16%", delay: "1.4s" },
];

const lanterns = [
  { left: "8%", top: "22%", delay: "0s", size: "h-7 w-4" },
  { left: "18%", top: "48%", delay: "1.2s", size: "h-6 w-3.5" },
  { right: "10%", top: "20%", delay: "0.5s", size: "h-9 w-5" },
  { right: "22%", top: "42%", delay: "1.5s", size: "h-6 w-3.5" },
  { left: "70%", top: "58%", delay: "0.8s", size: "h-5 w-3" },
];

export function WishScenery({ reduced }: { reduced: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(91,50,196,0.38),transparent_42%),radial-gradient(ellipse_at_80%_20%,rgba(232,85,140,0.16),transparent_36%),linear-gradient(180deg,#24105a_0%,#14082e_58%,#2a1030_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(8,4,18,0.55)_100%)]" />

      <svg viewBox="0 0 80 80" className={`absolute right-[12%] top-[10%] h-16 w-16 sm:h-24 sm:w-24 ${reduced ? "" : "wish-glow"}`}>
        <defs>
          <mask id="wish-moon">
            <rect width="80" height="80" fill="black" />
            <circle cx="36" cy="40" r="22" fill="white" />
            <circle cx="48" cy="34" r="18" fill="black" />
          </mask>
        </defs>
        <circle cx="36" cy="40" r="22" fill="#f8e7b0" mask="url(#wish-moon)" />
      </svg>

      {stars.map((star) => (
        <span
          key={`${star.left}-${star.top}`}
          className={`absolute h-1 w-1 rounded-full bg-[#fff6d8] ${reduced ? "" : "reveal-spark"}`}
          style={{ left: star.left, top: star.top, animationDelay: star.delay }}
        />
      ))}

      <svg viewBox="0 0 800 220" className="absolute bottom-[18%] left-0 w-full text-[#1a0a3a]" preserveAspectRatio="none">
        <path
          d="M0 160 L0 120 L40 120 L48 70 L56 120 L90 120 L110 90 C130 50 170 50 190 96 L210 120 L250 120 L270 40 L278 120 L320 120 L360 80 C390 40 450 40 480 88 L500 120 L540 120 L560 60 L568 120 L620 120 L660 96 C690 60 740 70 760 120 L800 120 L800 220 L0 220 Z"
          fill="currentColor"
          opacity="0.85"
        />
        <circle cx="190" cy="108" r="3" fill="#f6d98a" />
        <circle cx="360" cy="100" r="2.5" fill="#f6d98a" />
        <circle cx="470" cy="112" r="2.5" fill="#ffe08a" />
        <circle cx="640" cy="116" r="2" fill="#f6d98a" />
      </svg>
      <div className="absolute inset-x-0 bottom-[12%] h-16 bg-gradient-to-t from-[#120818] via-[#3a1848]/50 to-transparent" />

      {lanterns.map((lantern) => (
        <span
          key={`${lantern.left ?? lantern.right}-${lantern.top}`}
          className={`absolute rounded-md bg-gradient-to-b from-[#fff1c4] to-[#d7a23b] shadow-[0_0_16px_rgba(255,214,120,0.75)] ${lantern.size} ${reduced ? "" : "wish-lantern"}`}
          style={{ left: lantern.left, right: lantern.right, top: lantern.top, animationDelay: lantern.delay }}
        />
      ))}

      <div className="absolute inset-x-[8%] bottom-[7%] h-16 rounded-[100%] bg-[radial-gradient(ellipse_at_center,#5b2d86_0%,#3a1848_45%,transparent_72%)] opacity-90" />
      <div className="absolute bottom-[9%] left-[6%] h-10 w-24 rotate-[-8deg] rounded-[40%] bg-gradient-to-br from-[#7a3d86] to-[#3a1848] sm:w-36" />
      <div className="absolute bottom-[8%] right-[8%] h-12 w-28 rotate-[8deg] rounded-[36%] bg-gradient-to-br from-[#a84d78] to-[#4a2058] sm:w-40" />

      <span className={`absolute bottom-[11%] left-[14%] h-8 w-5 rounded-sm bg-gradient-to-b from-[#fff6e4] to-[#f0d29a] ${reduced ? "" : ""}`}>
        <span className={`absolute -top-3 left-1/2 h-3 w-2 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#D7A23B] to-[#fff6d0] ${reduced ? "" : "reveal-flame"}`} />
      </span>
      <span className="absolute bottom-[10%] right-[18%] hidden h-8 w-5 rounded-sm bg-gradient-to-b from-[#fff6e4] to-[#f0d29a] sm:block">
        <span className={`absolute -top-3 left-1/2 h-3 w-2 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#D7A23B] to-[#fff6d0] ${reduced ? "" : "reveal-flame"}`} />
      </span>

      {["22%", "34%", "58%", "72%", "80%"].map((left, index) => (
        <span
          key={left}
          className="absolute bottom-[8%] h-2 w-3.5 rounded-[50%] bg-gradient-to-br from-[#ffd0e2] to-[#E8558C]"
          style={{ left, transform: `rotate(${index % 2 ? 18 : -14}deg)` }}
        />
      ))}
    </div>
  );
}

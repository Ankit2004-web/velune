function Branch({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 160 280" className={className} aria-hidden="true">
      <path d="M80 270 C 70 190, 40 160, 30 90" fill="none" stroke="#6d4a78" strokeWidth="2" />
      <path d="M48 150 C 90 140, 110 100, 130 70" fill="none" stroke="#7a5678" strokeWidth="1.6" />
      <ellipse cx="36" cy="88" rx="16" ry="7" fill="#c46b8a" transform="rotate(-30 36 88)" />
      <ellipse cx="58" cy="120" rx="14" ry="6" fill="#e7a0be" transform="rotate(20 58 120)" />
      <circle cx="28" cy="78" r="8" fill="#E8558C" />
      <circle cx="40" cy="70" r="6" fill="#f7b7cf" />
      <circle cx="124" cy="64" r="7" fill="#f3a0c2" />
      <circle cx="136" cy="58" r="5" fill="#fff0f6" />
    </svg>
  );
}

const petals = [
  { left: "6%", top: "38%", delay: "0s", duration: "8s" },
  { left: "12%", top: "72%", delay: "1.2s", duration: "9s" },
  { left: "86%", top: "34%", delay: "0.4s", duration: "7.5s" },
  { left: "90%", top: "68%", delay: "1.6s", duration: "8.4s" },
];

export function LetterAtmosphere({ reduced }: { reduced: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,85,140,0.28),transparent_42%),radial-gradient(ellipse_at_top,rgba(91,50,196,0.35),transparent_48%),linear-gradient(180deg,#35165f_0%,#1a0b36_58%,#100719_100%)]" />
      <div className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(243,77,145,0.16),transparent_46%)] ${reduced ? "" : "letter-haze"}`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(8,4,18,0.5)_100%)]" />
      <span className={`absolute left-[18%] top-[22%] h-16 w-16 rounded-full bg-[#ffe08a]/25 blur-2xl ${reduced ? "" : "letter-haze"}`} />
      <span className="absolute right-[16%] top-[28%] h-20 w-20 rounded-full bg-[#E8558C]/20 blur-2xl" />
      <Branch className="absolute -left-2 top-[18%] hidden h-56 w-32 opacity-80 lg:block" />
      <Branch className="absolute -right-2 top-[16%] hidden h-56 w-32 -scale-x-100 opacity-80 lg:block" />
      <span className="absolute bottom-[18%] left-[7%] hidden h-8 w-5 rounded-sm bg-gradient-to-b from-[#fff6e4] to-[#e7c98a] md:block">
        <span className={`absolute -top-3 left-1/2 h-3 w-2 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#D7A23B] to-[#fff6d0] ${reduced ? "" : "reveal-flame"}`} />
      </span>
      <span className="absolute bottom-[16%] right-[8%] hidden h-8 w-5 rounded-sm bg-gradient-to-b from-[#fff6e4] to-[#e7c98a] md:block">
        <span className={`absolute -top-3 left-1/2 h-3 w-2 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#D7A23B] to-[#fff6d0] ${reduced ? "" : "reveal-flame"}`} />
      </span>
      {petals.map((petal) => (
        <span
          key={petal.left + petal.top}
          className={`absolute hidden h-2.5 w-4 rounded-[50%] bg-gradient-to-br from-[#ffd6e6] to-[#E8558C] md:block ${reduced ? "" : "cake-petal"}`}
          style={{ left: petal.left, top: petal.top, animationDelay: petal.delay, animationDuration: petal.duration }}
        />
      ))}
      {[
        ["22%", "26%"],
        ["78%", "24%"],
        ["14%", "48%"],
        ["84%", "52%"],
      ].map(([left, top], index) => (
        <span
          key={left}
          className={`absolute h-1.5 w-1.5 rounded-full bg-[#f8e7b0] ${reduced ? "" : "cake-mote"}`}
          style={{ left, top, animationDelay: `${index * 0.5}s` }}
        />
      ))}
      <svg viewBox="0 0 24 24" className="absolute left-[20%] top-[40%] hidden h-4 w-4 text-[#f3a0c2]/70 lg:block">
        <path d="M12 20s-7-4.4-7-9.2C5 8 6.8 6.4 8.7 6.4c1.2 0 2.2.6 3.3 1.8 1.1-1.2 2.1-1.8 3.3-1.8 1.9 0 3.7 1.6 3.7 4.4C19 15.6 12 20 12 20z" fill="currentColor" />
      </svg>
      <div className="absolute inset-x-[18%] bottom-[9%] h-8 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(232,85,140,0.28),transparent_70%)]" />
    </div>
  );
}

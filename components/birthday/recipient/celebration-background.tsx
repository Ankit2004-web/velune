const motes = [
  { left: "7%", top: "18%", size: 3, delay: "0.4s", duration: "16s", tone: "gold", dense: false },
  { left: "14%", top: "72%", size: 2, delay: "3.2s", duration: "13s", tone: "lavender", dense: false },
  { left: "22%", top: "12%", size: 2, delay: "1.6s", duration: "18s", tone: "pink", dense: true },
  { left: "86%", top: "16%", size: 3, delay: "2.1s", duration: "14s", tone: "gold", dense: false },
  { left: "92%", top: "64%", size: 2, delay: "4.4s", duration: "17s", tone: "rose", dense: false },
  { left: "78%", top: "82%", size: 2, delay: "0.8s", duration: "12s", tone: "lavender", dense: true },
  { left: "6%", top: "46%", size: 2, delay: "5.5s", duration: "15s", tone: "pink", dense: true },
  { left: "94%", top: "38%", size: 2, delay: "6.2s", duration: "19s", tone: "gold", dense: true },
  { left: "28%", top: "8%", size: 2, delay: "2.6s", duration: "15s", tone: "lavender", dense: true },
  { left: "72%", top: "10%", size: 2, delay: "7.1s", duration: "16s", tone: "gold", dense: true },
  { left: "11%", top: "88%", size: 3, delay: "1.1s", duration: "18s", tone: "rose", dense: false },
  { left: "84%", top: "90%", size: 2, delay: "4.8s", duration: "13s", tone: "pink", dense: false },
];

const stars = [
  { left: "11%", top: "28%", delay: "0s", duration: "4.8s" },
  { left: "18%", top: "84%", delay: "1.7s", duration: "6.2s" },
  { left: "84%", top: "24%", delay: "0.6s", duration: "5.4s" },
  { left: "90%", top: "78%", delay: "2.4s", duration: "7.1s" },
  { left: "4%", top: "58%", delay: "3.1s", duration: "5.8s", dense: true },
  { left: "96%", top: "48%", delay: "1.2s", duration: "6.6s", dense: true },
];

const glints = [
  { left: "9%", top: "36%", delay: "1s" },
  { left: "88%", top: "32%", delay: "2.8s" },
  { left: "16%", top: "90%", delay: "0.3s", dense: true },
  { left: "82%", top: "88%", delay: "3.6s", dense: true },
];

const tones: Record<string, string> = {
  gold: "#D7A23B",
  lavender: "#C9B7FF",
  pink: "#FF8EA8",
  rose: "#E8558C",
};

function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 1.5 13.1 10.9 22.5 12 13.1 13.1 12 22.5 10.9 13.1 1.5 12 10.9 10.9Z" fill="currentColor" />
    </svg>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 90" className={`absolute h-16 w-24 text-[#C9B7FF] opacity-40 sm:h-20 sm:w-28 ${className}`} aria-hidden="true">
      <path d="M8 70C28 62 36 40 34 16" fill="none" stroke="currentColor" strokeWidth="0.6" />
      <path d="M18 78C46 66 58 42 70 18" fill="none" stroke="currentColor" strokeWidth="0.45" opacity="0.7" />
      <path d="M22 22l1.2 4.2L27.4 27l-4.2 1.2L22 32.4l-1.2-4.2L16.6 27l4.2-1.2Z" fill="currentColor" />
      <circle cx="48" cy="34" r="1.1" fill="#D7A23B" />
      <circle cx="62" cy="22" r="0.7" fill="#FF8EA8" />
    </svg>
  );
}

export function CelebrationBackground({ reduced, done }: { reduced: boolean; done: boolean }) {
  const drift = reduced ? "" : "celebrate-drift";
  const twinkle = reduced ? "" : "celebrate-twinkle";
  const shimmer = reduced ? "" : "celebrate-shimmer";
  const bokeh = reduced ? "" : "celebrate-bokeh";
  const glow = reduced ? "" : "celebrate-glow";
  const wash = reduced ? "" : "celebrate-wash";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-transparent" />
      <div className={`absolute inset-0 ${glow}`} style={{ background: "radial-gradient(ellipse at 50% 16%, rgba(155,123,255,0.2), rgba(155,123,255,0) 58%)" }} />
      <div className={`absolute inset-0 ${glow}`} style={{ background: done ? "radial-gradient(ellipse at 50% 62%, rgba(215,162,59,0.16), rgba(215,162,59,0) 62%)" : "radial-gradient(ellipse at 50% 62%, rgba(255,107,189,0.16), rgba(255,107,189,0) 64%)", animationDelay: "1.4s" }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_0%_100%,rgba(53,22,83,0.55),rgba(53,22,83,0)_58%),radial-gradient(ellipse_at_100%_100%,rgba(43,18,72,0.5),rgba(43,18,72,0)_56%)]" />
      <div className={`absolute left-1/2 top-[46%] h-56 w-56 sm:h-72 sm:w-[28rem] ${wash}`} style={{ background: done ? "radial-gradient(circle, rgba(215,162,59,0.2), rgba(215,162,59,0) 70%)" : "radial-gradient(circle, rgba(255,107,189,0.2), rgba(255,107,189,0) 70%)", animationDelay: "0.6s" }} />
      <div className={`absolute -left-8 top-8 h-40 w-16 rotate-[18deg] bg-[linear-gradient(180deg,rgba(155,123,255,0),rgba(155,123,255,0.14),rgba(155,123,255,0))] ${glow}`} />
      <div className={`absolute -right-6 top-16 hidden h-44 w-14 -rotate-[16deg] bg-[linear-gradient(180deg,rgba(255,142,168,0),rgba(255,142,168,0.12),rgba(255,142,168,0))] sm:block ${glow}`} />
      <span className={`absolute -left-6 top-1/3 h-28 w-28 rounded-full bg-[#9B7BFF]/10 ${bokeh}`} />
      <span className={`absolute right-[8%] top-[22%] hidden h-20 w-20 rounded-full bg-[#C9B7FF]/10 sm:block ${bokeh}`} style={{ animationDelay: "4s", animationDuration: "18s" }} />
      <span className={`absolute -right-4 bottom-16 h-24 w-24 rounded-full bg-[#FF6BBD]/10 ${bokeh}`} style={{ animationDelay: "2.4s", animationDuration: "16s" }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,7,25,0)_0%,rgba(16,7,25,0.12)_62%,rgba(16,7,25,0.38)_100%)]" />

      <Corner className="left-2 top-3 sm:left-4 sm:top-5" />
      <Corner className="right-2 top-3 -scale-x-100 sm:right-4 sm:top-5" />
      <Corner className="bottom-3 left-2 -scale-y-100 sm:bottom-5 sm:left-4" />
      <Corner className="bottom-3 right-2 -scale-x-100 -scale-y-100 sm:bottom-5 sm:right-4" />

      {stars.map((star) => (
        <span
          key={`${star.left}-${star.top}`}
          className={`absolute text-[#E7D9FF] ${star.dense ? "hidden sm:block" : ""} ${twinkle}`}
          style={{ left: star.left, top: star.top, animationDelay: star.delay, animationDuration: star.duration }}
        >
          <Star className="h-2.5 w-2.5" />
        </span>
      ))}

      {glints.map((glint) => (
        <span
          key={`${glint.left}-${glint.top}`}
          className={`absolute h-1.5 w-1.5 rotate-45 bg-[#F2C65D]/80 ${glint.dense ? "hidden sm:block" : ""} ${shimmer}`}
          style={{ left: glint.left, top: glint.top, animationDelay: glint.delay }}
        />
      ))}

      {motes.map((mote) => (
        <span
          key={`${mote.left}-${mote.top}`}
          className={`absolute rounded-full ${mote.dense ? "hidden sm:block" : ""} ${drift}`}
          style={{
            left: mote.left,
            top: mote.top,
            width: mote.size,
            height: mote.size,
            background: tones[mote.tone],
            animationDelay: mote.delay,
            animationDuration: mote.duration,
          }}
        />
      ))}
    </div>
  );
}

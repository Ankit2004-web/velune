import type { CSSProperties } from "react";

const hearts = [
  { left: "22%", top: "8%", size: 14, delay: "0s", color: "#E8558C" },
  { left: "30%", top: "28%", size: 10, delay: "1.1s", color: "#f3a0c2" },
  { left: "68%", top: "16%", size: 16, delay: "0.4s", color: "#E8558C" },
  { left: "76%", top: "38%", size: 11, delay: "1.6s", color: "#f7c4d8" },
  { left: "46%", top: "6%", size: 8, delay: "0.7s", color: "#f3a0c2" },
  { left: "58%", top: "22%", size: 9, delay: "1.9s", color: "#E8558C" },
];

const sparks = [
  { left: "18%", top: "42%", delay: "0.2s" },
  { left: "40%", top: "18%", delay: "1.3s" },
  { left: "62%", top: "48%", delay: "0.6s" },
  { left: "82%", top: "30%", delay: "1.7s" },
  { left: "34%", top: "52%", delay: "0.9s" },
  { left: "72%", top: "58%", delay: "1.2s" },
];

const petals = [
  { left: "8%", rotate: "-18deg" },
  { left: "16%", rotate: "24deg" },
  { left: "27%", rotate: "-8deg" },
  { left: "63%", rotate: "16deg" },
  { left: "74%", rotate: "-22deg" },
  { left: "86%", rotate: "12deg" },
  { left: "92%", rotate: "-14deg" },
];

function RoundBalloon({
  id,
  className,
  reduced,
  delay,
  heart = false,
}: {
  id: string;
  className: string;
  reduced: boolean;
  delay: string;
  heart?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 170"
      className={`absolute overflow-visible ${className} ${reduced ? "" : "balloon-float"}`}
      style={{ "--drift": "5px", "--lift": "-8px", "--tilt": "2deg", "--float-duration": "7.2s", "--float-delay": delay } as CSSProperties}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={id} cx="32%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#fff4f8" />
          <stop offset="22%" stopColor={heart ? "#f7b7d4" : "#f8c3da"} />
          <stop offset="70%" stopColor={heart ? "#d23b86" : "#E8558C"} />
          <stop offset="100%" stopColor="#8d2458" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="150" rx="16" ry="3" fill="rgba(8,4,20,0.28)" />
      {heart ? (
        <path
          d="M60 108 C 60 108, 22 74, 22 48 C 22 28, 38 18, 54 32 C 62 20, 98 26, 98 50 C 98 76, 60 108, 60 108 Z"
          fill={`url(#${id})`}
        />
      ) : (
        <ellipse cx="60" cy="62" rx="46" ry="54" fill={`url(#${id})`} />
      )}
      <ellipse cx="42" cy="42" rx="12" ry="16" fill="rgba(255,255,255,0.45)" />
      <path d="M60 112 C 56 122, 64 122, 60 130" fill="none" stroke="rgba(241,236,252,0.55)" strokeWidth="1.2" />
      <path d="M60 130 C 54 146, 70 154, 58 166" fill="none" stroke="rgba(241,236,252,0.5)" strokeWidth="1.1" />
    </svg>
  );
}

function GiftBox({ className, lilac = false }: { className: string; lilac?: boolean }) {
  return (
    <div className={`absolute ${className}`} aria-hidden="true">
      <div className="relative mx-auto h-4 w-12">
        <span className="absolute left-1 top-1 h-3.5 w-5 -rotate-12 rounded-[50%] border-[2.5px] border-[#e2b65a]" />
        <span className="absolute right-1 top-1 h-3.5 w-5 rotate-12 rounded-[50%] border-[2.5px] border-[#e2b65a]" />
      </div>
      <div
        className={`relative h-14 w-[4.5rem] rounded-md shadow-[0_16px_24px_-18px_rgba(0,0,0,0.8)] ${
          lilac ? "bg-gradient-to-br from-[#efe8ff] to-[#6d52b8]" : "bg-gradient-to-br from-[#ffd6e6] to-[#b84578]"
        }`}
      >
        <span className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-gradient-to-b from-[#f8e7b0] to-[#d7a23b]" />
        <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 bg-gradient-to-r from-[#f8e7b0] to-[#d7a23b]" />
      </div>
    </div>
  );
}

function Bloom({ className, color }: { className: string; color: string }) {
  return (
    <span className={`absolute h-9 w-9 ${className}`} aria-hidden="true">
      <span className="absolute left-3 top-0 h-4 w-3 rounded-full" style={{ background: color }} />
      <span className="absolute right-0 top-3 h-3 w-4 rounded-full" style={{ background: color }} />
      <span className="absolute bottom-0 left-3 h-4 w-3 rounded-full" style={{ background: color }} />
      <span className="absolute left-0 top-3 h-3 w-4 rounded-full" style={{ background: color }} />
      <span className="absolute left-2.5 top-2.5 h-4 w-4 rounded-full bg-[#ffe4ef]" />
    </span>
  );
}

function Flowers({ className }: { className: string }) {
  return (
    <div className={`absolute h-24 w-28 blur-[0.3px] ${className}`} aria-hidden="true">
      <Bloom className="left-0 top-6" color="#c43b78" />
      <Bloom className="left-8 top-0 scale-110" color="#E8558C" />
      <Bloom className="left-14 top-8 scale-90" color="#8d4ea8" />
    </div>
  );
}

function Candle({ className, reduced, delay }: { className: string; reduced: boolean; delay: string }) {
  return (
    <span className={`absolute ${className}`} aria-hidden="true">
      <span className="absolute -top-4 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-[#ffe08a]/40 blur-md" />
      <span
        className={`absolute -top-3.5 left-1/2 h-4 w-2.5 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#D7A23B] via-[#ffe08a] to-[#fff8e4] shadow-[0_0_10px_rgba(255,214,120,0.9)] ${reduced ? "" : "reveal-flame"}`}
        style={{ animationDelay: delay }}
      />
      <span className="block h-8 w-6 rounded-[4px] bg-gradient-to-b from-[#fff8ec] to-[#f0d29a] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.65),0_8px_16px_-10px_rgba(215,162,59,0.9)]" />
    </span>
  );
}

export function RevealAtmosphere({ reduced }: { reduced: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <RoundBalloon id="reveal-balloon-left" className="left-[-4%] top-[18%] w-28 opacity-95 sm:w-40" reduced={reduced} delay="0.2s" />
      <RoundBalloon id="reveal-balloon-left-small" className="left-[8%] top-[34%] w-16 sm:w-24" reduced={reduced} delay="1.1s" />
      <RoundBalloon id="reveal-balloon-right-heart" className="right-[-6%] top-[8%] w-24 sm:w-36" reduced={reduced} delay="0.5s" heart />
      <RoundBalloon id="reveal-balloon-right" className="right-[2%] top-[30%] w-20 opacity-90 sm:w-28" reduced={reduced} delay="1.4s" />

      <Flowers className="bottom-[18%] left-[1%] sm:left-[5%]" />
      <Flowers className="bottom-[16%] right-[2%] sm:right-[8%]" />

      <GiftBox className="bottom-[12%] left-[4%] scale-75 sm:scale-100" lilac />
      <GiftBox className="bottom-[10%] right-[6%] scale-75 sm:right-[8%] sm:scale-100" />

      <Candle className="bottom-[14%] left-[18%] sm:left-[22%]" reduced={reduced} delay="0.1s" />
      <Candle className="bottom-[12%] right-[20%] sm:right-[24%]" reduced={reduced} delay="0.6s" />
      <Candle className="bottom-[11%] left-[30%] hidden sm:block" reduced={reduced} delay="1.1s" />

      {hearts.map((heart) => (
        <svg
          key={`${heart.left}-${heart.top}`}
          viewBox="0 0 24 24"
          className={`absolute ${reduced ? "" : "reveal-heart"}`}
          style={{ left: heart.left, top: heart.top, width: heart.size, height: heart.size, animationDelay: heart.delay, color: heart.color }}
        >
          <path
            d="M12 20s-7-4.4-7-9.2C5 8 6.8 6.4 8.7 6.4c1.2 0 2.2.6 3.3 1.8 1.1-1.2 2.1-1.8 3.3-1.8 1.9 0 3.7 1.6 3.7 4.4C19 15.6 12 20 12 20z"
            fill="currentColor"
          />
        </svg>
      ))}

      {sparks.map((spark) => (
        <span
          key={`${spark.left}-${spark.top}`}
          className={`absolute h-1 w-1 rounded-full bg-[#fff6d8] ${reduced ? "" : "reveal-spark"}`}
          style={{ left: spark.left, top: spark.top, animationDelay: spark.delay }}
        />
      ))}

      <div className="absolute inset-x-[8%] bottom-3 h-10 rounded-[100%] bg-gradient-to-t from-white/10 to-transparent blur-sm" />
      <div className="absolute bottom-4 left-1/2 h-6 w-56 -translate-x-1/2 rounded-full bg-[#E8558C]/30 blur-md sm:w-80" />
      {petals.map((petal) => (
        <span
          key={petal.left}
          className="absolute bottom-6 h-2.5 w-4 rounded-[50%] bg-gradient-to-br from-[#ffd0e2] to-[#E8558C]"
          style={{ left: petal.left, transform: `rotate(${petal.rotate})` }}
        />
      ))}
    </div>
  );
}

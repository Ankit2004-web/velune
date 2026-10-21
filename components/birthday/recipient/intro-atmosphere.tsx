import type { CSSProperties } from "react";

const hearts = [
  { left: "8%", top: "16%", size: 18, delay: "0.2s" },
  { left: "16%", top: "34%", size: 12, delay: "1.2s" },
  { left: "82%", top: "30%", size: 14, delay: "0.6s" },
  { left: "74%", top: "14%", size: 16, delay: "1.6s" },
  { left: "24%", top: "12%", size: 10, delay: "0.9s" },
];

function Rose({ className, color = "#E8558C" }: { className: string; color?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`absolute h-14 w-14 ${className}`} aria-hidden="true">
      <ellipse cx="32" cy="34" rx="16" ry="10" fill="#a83268" transform="rotate(-28 32 34)" />
      <ellipse cx="32" cy="34" rx="16" ry="10" fill={color} transform="rotate(32 32 34)" />
      <ellipse cx="32" cy="34" rx="15" ry="9" fill="#ffd0e2" transform="rotate(96 32 34)" />
      <ellipse cx="32" cy="34" rx="14" ry="8" fill={color} transform="rotate(150 32 34)" />
      <circle cx="32" cy="34" r="6" fill="#fff4f8" />
    </svg>
  );
}

function Bouquet({ className }: { className: string }) {
  return (
    <div className={`absolute ${className}`} aria-hidden="true">
      <Rose className="left-2 top-10 scale-110" color="#d94680" />
      <Rose className="left-10 top-0 scale-125" />
      <Rose className="left-20 top-8" color="#f3a0c2" />
      <Rose className="left-6 top-16 scale-90" color="#a84d86" />
      <Rose className="left-16 top-16 scale-75" color="#E8558C" />
      <span className="absolute bottom-0 left-8 h-10 w-16 rounded-full bg-[#5B32C4]/50 blur-md" />
    </div>
  );
}

function Present({ className, violet = false }: { className: string; violet?: boolean }) {
  return (
    <div className={`absolute ${className}`} aria-hidden="true">
      <svg viewBox="0 0 80 36" className="absolute -top-5 left-1/2 w-16 -translate-x-1/2">
        <path d="M40 28 C 28 8, 8 10, 14 22 C 4 18, 16 32, 40 28 Z" fill="#e2b65a" />
        <path d="M40 28 C 52 8, 72 10, 66 22 C 76 18, 64 32, 40 28 Z" fill="#f3d48a" />
        <circle cx="40" cy="28" r="5" fill="#d7a23b" />
      </svg>
      <div
        className={`relative h-20 w-24 rounded-lg shadow-[0_18px_30px_-18px_rgba(0,0,0,0.85)] ${
          violet ? "bg-gradient-to-br from-[#efe8ff] to-[#6a4caf]" : "bg-gradient-to-br from-[#fff0f6] to-[#e7d7f5]"
        }`}
      >
        <span className="absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 bg-gradient-to-b from-[#f8e7b0] to-[#b8862d]" />
        <span className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-gradient-to-r from-[#f8e7b0] to-[#d7a23b]" />
      </div>
    </div>
  );
}

function JarCandle({ className, reduced }: { className: string; reduced: boolean }) {
  return (
    <span className={`absolute ${className}`} aria-hidden="true">
      <span className="absolute -top-5 left-1/2 h-7 w-7 -translate-x-1/2 rounded-full bg-[#ffe08a]/50 blur-md" />
      <span className={`absolute -top-4 left-1/2 h-5 w-3 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#D7A23B] to-[#fff6d0] shadow-[0_0_12px_rgba(255,214,120,0.95)] ${reduced ? "" : "reveal-flame"}`} />
      <span className="relative block h-14 w-11 overflow-hidden rounded-xl bg-gradient-to-b from-[#fff8ec] to-[#f0d29a] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.7),0_0_18px_rgba(215,162,59,0.45)]">
        <span className="absolute left-2 top-2 h-1 w-1 rounded-full bg-[#fff6d8]" />
        <span className="absolute left-5 top-4 h-1 w-1 rounded-full bg-[#ffe08a]" />
        <span className="absolute left-3 top-7 h-1 w-1 rounded-full bg-white" />
      </span>
    </span>
  );
}

function GlossBalloon({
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
      viewBox="0 0 120 160"
      className={`absolute overflow-visible ${className} ${reduced ? "" : "balloon-float"}`}
      style={{ "--drift": "6px", "--lift": "-9px", "--tilt": "2.4deg", "--float-duration": "7.4s", "--float-delay": delay } as CSSProperties}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={id} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#fff7fb" />
          <stop offset="28%" stopColor={heart ? "#f7b4d0" : "#f8c6dc"} />
          <stop offset="72%" stopColor="#E8558C" />
          <stop offset="100%" stopColor="#8d2458" />
        </radialGradient>
      </defs>
      {heart ? (
        <path d="M60 112 C 60 112, 16 72, 16 44 C 16 22, 36 12, 54 30 C 64 14, 104 22, 104 48 C 104 76, 60 112, 60 112 Z" fill={`url(#${id})`} />
      ) : (
        <ellipse cx="60" cy="62" rx="46" ry="54" fill={`url(#${id})`} />
      )}
      <ellipse cx="40" cy="40" rx="12" ry="16" fill="rgba(255,255,255,0.5)" />
    </svg>
  );
}

export function IntroAtmosphere({ reduced }: { reduced: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <span className="absolute left-[8%] top-[18%] h-56 w-56 rounded-full bg-[#E8558C]/20 blur-3xl" />
      <span className="absolute right-[6%] top-[10%] h-64 w-64 rounded-full bg-[#5B32C4]/25 blur-3xl" />

      <div className="absolute bottom-3 left-[-1.25rem] h-44 w-40 sm:bottom-6 sm:left-0 sm:h-64 sm:w-60">
        <Bouquet className="bottom-10 left-0 h-40 w-40 sm:h-52 sm:w-52" />
        <Present className="bottom-0 left-2 scale-90 sm:scale-110" />
        <JarCandle className="bottom-8 left-24 scale-75 sm:bottom-6 sm:left-44 sm:scale-100" reduced={reduced} />
      </div>

      <div className="absolute right-[-1.5rem] top-[-0.5rem] h-44 w-36 sm:right-0 sm:top-0 sm:h-64 sm:w-60">
        <GlossBalloon id="intro-heart-back" className="right-0 top-0 w-24 sm:w-36" reduced={reduced} delay="0.3s" heart />
        <GlossBalloon id="intro-heart-front" className="right-10 top-2 w-16 sm:w-24" reduced={reduced} delay="1s" heart />
        <GlossBalloon id="intro-round" className="right-2 top-16 w-20 sm:top-24 sm:w-28" reduced={reduced} delay="0.7s" />
      </div>
      <div className="absolute bottom-3 right-[-1rem] h-40 w-36 sm:bottom-6 sm:right-2 sm:h-52 sm:w-56">
        <Bouquet className="bottom-12 right-0 h-32 w-32 sm:h-40 sm:w-40" />
        <Present className="bottom-0 right-1 scale-90 sm:scale-110" violet />
      </div>

      <svg viewBox="0 0 80 72" className="absolute bottom-8 right-12 w-10 sm:bottom-14 sm:right-24 sm:w-16">
        <defs>
          <radialGradient id="intro-glitter" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fff" />
            <stop offset="40%" stopColor="#e7b6ff" />
            <stop offset="100%" stopColor="#8a3cae" />
          </radialGradient>
        </defs>
        <path d="M40 66 C 40 66, 8 42, 8 24 C 8 12, 20 6, 32 16 C 38 8, 64 10, 70 24 C 74 42, 40 66, 40 66 Z" fill="url(#intro-glitter)" />
        <circle cx="28" cy="24" r="1.4" fill="white" />
        <circle cx="46" cy="30" r="1" fill="white" />
        <circle cx="34" cy="40" r="1.2" fill="#fff6d8" />
      </svg>

      {hearts.map((heart) => (
        <svg
          key={`${heart.left}-${heart.top}`}
          viewBox="0 0 24 24"
          className={`absolute text-[#E8558C] ${reduced ? "" : "reveal-heart"}`}
          style={{ left: heart.left, top: heart.top, width: heart.size, height: heart.size, animationDelay: heart.delay }}
        >
          <path d="M12 20s-7-4.4-7-9.2C5 8 6.8 6.4 8.7 6.4c1.2 0 2.2.6 3.3 1.8 1.1-1.2 2.1-1.8 3.3-1.8 1.9 0 3.7 1.6 3.7 4.4C19 15.6 12 20 12 20z" fill="currentColor" />
        </svg>
      ))}

      {["12%", "22%", "70%", "84%", "48%"].map((left, index) => (
        <span
          key={left}
          className={`absolute bottom-[14%] h-2.5 w-4 rounded-[50%] bg-gradient-to-br from-[#ffd6e6] to-[#E8558C] ${reduced ? "" : "reveal-heart"}`}
          style={{ left, animationDelay: `${index * 0.35}s`, transform: `rotate(${index % 2 === 0 ? -16 : 18}deg)` }}
        />
      ))}

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#120818]/80 via-[#2a1248]/30 to-transparent" />
      <div className="absolute bottom-6 left-1/2 h-8 w-2/3 -translate-x-1/2 rounded-full bg-[#E8558C]/15 blur-xl" />
    </div>
  );
}

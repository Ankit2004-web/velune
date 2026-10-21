import { useEffect, useRef, useState, type CSSProperties } from "react";

const fragments = [
  { dx: "-32px", dy: "-20px", spin: "46deg", size: "h-3 w-2.5", color: "#E8558C", round: "rounded-[45%]" },
  { dx: "28px", dy: "-24px", spin: "-34deg", size: "h-2.5 w-3", color: "#f3a0c2", round: "rounded-[40%]" },
  { dx: "-18px", dy: "6px", spin: "72deg", size: "h-2 w-2", color: "#c4336e", round: "rounded-full" },
  { dx: "18px", dy: "12px", spin: "-58deg", size: "h-2.5 w-2", color: "#E8558C", round: "rounded-[50%]" },
  { dx: "2px", dy: "-34px", spin: "16deg", size: "h-1.5 w-1.5", color: "#D7A23B", round: "rounded-full" },
  { dx: "-36px", dy: "-2px", spin: "96deg", size: "h-2 w-3", color: "#f7c4d8", round: "rounded-[42%]" },
  { dx: "34px", dy: "0px", spin: "-84deg", size: "h-2 w-2", color: "#E8558C", round: "rounded-full" },
  { dx: "-6px", dy: "18px", spin: "28deg", size: "h-1.5 w-1.5", color: "#F1ECFC", round: "rounded-full" },
  { dx: "12px", dy: "-12px", spin: "-18deg", size: "h-1 w-1", color: "#D7A23B", round: "rounded-full" },
];

export function AnimatedBalloon({
  index,
  popped,
  wave,
  nearby,
  reduced,
  onPop,
}: {
  index: number;
  popped: boolean;
  wave: number;
  nearby: boolean;
  reduced: boolean;
  onPop: (index: number) => void;
}) {
  const duration = 5.1 + (index % 5) * 0.72;
  const delay = (index * 0.47) % 3.2;
  const drift = index % 2 === 0 ? 7 + (index % 3) : -(6 + (index % 4));
  const lift = -7 - (index % 4) * 3;
  const tilt = index % 2 === 0 ? -2.4 : 2.1;
  const width = 86 + (index % 3) * 6;
  const [phase, setPhase] = useState<"alive" | "snapping" | "burst">(popped && reduced ? "burst" : "alive");
  const gradientId = `balloon-fill-${index}`;
  const swayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = swayRef.current;
    if (!node) return;
    node.classList.remove("balloon-wobble");
    if (!nearby || reduced || wave === 0 || popped) return;
    void node.getBoundingClientRect();
    node.classList.add("balloon-wobble");
  }, [wave, nearby, reduced, popped]);

  useEffect(() => {
    if (!popped) return undefined;
    if (reduced) {
      setPhase("burst");
      return undefined;
    }
    setPhase("snapping");
    const timer = window.setTimeout(() => setPhase("burst"), 180);
    return () => window.clearTimeout(timer);
  }, [popped, reduced]);

  return (
    <button
      type="button"
      data-testid={`balloon-${index}`}
      aria-label={popped ? `Balloon ${index + 1}, popped` : `Pop balloon ${index + 1}`}
      disabled={popped}
      onClick={() => onPop(index)}
      className="balloon-hit relative flex h-40 w-full items-start justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] disabled:cursor-default sm:h-52"
    >
      <span ref={swayRef} className="relative block origin-top">
        <span
          className="relative block"
          style={
            {
              width,
              "--drift": `${drift}px`,
              "--lift": `${lift}px`,
              "--tilt": `${tilt}deg`,
              "--float-duration": `${duration}s`,
              "--float-delay": `${delay}s`,
            } as CSSProperties
          }
        >
          {phase === "burst" && !reduced ? (
            <span className="relative block h-40 w-full sm:h-52">
              {fragments.map((piece) => (
                <span
                  key={`${piece.dx}-${piece.dy}-${piece.color}`}
                  className={`balloon-fragment absolute left-1/2 top-10 ${piece.size} ${piece.round} shadow-[0_0_8px_rgba(232,85,140,0.75)]`}
                  style={{ "--dx": piece.dx, "--dy": piece.dy, "--spin": piece.spin, background: piece.color } as CSSProperties}
                />
              ))}
              <svg viewBox="0 0 100 190" className="absolute inset-x-0 top-0 h-full w-full overflow-visible" aria-hidden="true">
                <path
                  className="balloon-string-recoil"
                  d="M50 118 C 50 138, 40 150, 50 166 C 60 182, 44 186, 50 190"
                  fill="none"
                  stroke="rgba(241,236,252,0.55)"
                  strokeWidth="1.1"
                />
              </svg>
            </span>
          ) : phase === "burst" ? (
            <span className="block h-40 w-full sm:h-52" />
          ) : (
            <span
              className="balloon-float relative block h-40 w-full sm:h-52"
              style={{ animationDelay: `${delay}s` }}
            >
              <svg viewBox="0 0 100 190" className="h-full w-full overflow-visible" aria-hidden="true">
                <defs>
                  <radialGradient id={gradientId} cx="34%" cy="30%" r="72%">
                    <stop offset="0%" stopColor="#fff8fb" />
                    <stop offset="16%" stopColor="#f8c2d6" />
                    <stop offset="48%" stopColor="#E8558C" />
                    <stop offset="82%" stopColor="#9d2458" />
                  </radialGradient>
                </defs>
                <ellipse cx="50" cy="168" rx="16" ry="3.2" fill="rgba(12,7,24,0.28)" />
                <g className={phase === "snapping" && !reduced ? "balloon-snap balloon-body" : "balloon-body"} style={{ transformOrigin: "50px 70px" }}>
                  <path
                    d={`M50 10 C ${74 + (index % 3)} 8, 90 38, ${84 - (index % 2)} 66 C 80 96, 66 112, 54 116 C 52 122, 48 122, 46 116 C 30 110, ${12 + (index % 3)} 88, 16 58 C 18 32, 28 12, 50 10 Z`}
                    fill={`url(#${gradientId})`}
                  />
                  <ellipse cx="36" cy="40" rx="10" ry="14" fill="rgba(255,255,255,0.55)" />
                  <ellipse cx="66" cy="78" rx="5" ry="4" fill="rgba(255,255,255,0.18)" />
                  <path d="M46 116 C 48 124, 52 124, 54 116 C 53 121, 47 121, 46 116 Z" fill="#8d1d4c" />
                </g>
                <g
                  className="balloon-string"
                  style={
                    {
                      transformOrigin: "50px 122px",
                      "--string-duration": `${3.4 + (index % 4) * 0.5}s`,
                      "--string-delay": `${0.28 + (index % 3) * 0.22}s`,
                    } as CSSProperties
                  }
                >
                  <path
                    d="M50 122 C 50 140, 40 152, 50 168 C 60 184, 44 188, 50 190"
                    fill="none"
                    stroke="rgba(241,236,252,0.6)"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
            </span>
          )}
        </span>
      </span>
    </button>
  );
}

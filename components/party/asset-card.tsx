import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { PartyAsset } from "@/lib/validation/party";

const lines: Record<string, string> = {
  "round-balloons": "They float, then pop when tapped.",
  "paper-confetti": "Paper drifts through the room.",
  "name-banner": "Their name arrives on a banner.",
  "gift-box": "A box they open when they are ready.",
  "fairy-lights": "A quiet glow. It stays still if motion is reduced.",
};

function Balloons() {
  return (
    <svg viewBox="0 0 240 112" className="h-full w-full" aria-hidden="true">
      <ellipse cx="78" cy="46" rx="22" ry="28" fill="#F58AB8" />
      <ellipse cx="70" cy="38" rx="7" ry="10" fill="#FFF1D4" opacity="0.45" />
      <path d="M78 74 C 76 86, 84 92, 90 100" fill="none" stroke="#F2C65D" strokeWidth="1.2" />
      <ellipse cx="120" cy="38" rx="24" ry="30" fill="#F64F91" />
      <ellipse cx="112" cy="28" rx="7" ry="10" fill="#FFF1D4" opacity="0.4" />
      <path d="M120 68 C 118 82, 126 90, 120 104" fill="none" stroke="#F2C65D" strokeWidth="1.2" />
      <ellipse cx="164" cy="50" rx="20" ry="26" fill="#F2C65D" />
      <ellipse cx="157" cy="42" rx="6" ry="8" fill="#FFF1D4" opacity="0.5" />
      <path d="M164 76 C 160 88, 170 94, 158 104" fill="none" stroke="#F2C65D" strokeWidth="1.2" />
    </svg>
  );
}

function Paper() {
  return (
    <svg viewBox="0 0 240 112" className="h-full w-full" aria-hidden="true">
      <rect x="46" y="22" width="14" height="8" rx="1" fill="#F64F91" transform="rotate(-28 53 26)" />
      <rect x="78" y="48" width="16" height="7" rx="1" fill="#F2C65D" transform="rotate(18 86 51)" />
      <rect x="112" y="18" width="12" height="7" rx="1" fill="#FFF1D4" transform="rotate(32 118 21)" />
      <rect x="148" y="40" width="18" height="8" rx="1" fill="#F58AB8" transform="rotate(-16 157 44)" />
      <rect x="176" y="68" width="14" height="7" rx="1" fill="#F2C65D" transform="rotate(24 183 71)" />
      <circle cx="96" cy="28" r="4" fill="#F64F91" />
      <circle cx="132" cy="72" r="3.5" fill="#FFF1D4" />
      <circle cx="64" cy="70" r="3" fill="#F2C65D" />
      <path d="M168 24 l6 4 l-6 4 l-2-4 z" fill="#F58AB8" />
    </svg>
  );
}

function Banner() {
  return (
    <svg viewBox="0 0 240 112" className="h-full w-full" aria-hidden="true">
      <path d="M28 36 H212" stroke="#F2C65D" strokeWidth="1.4" />
      <path d="M48 36 L64 36 L56 58 Z" fill="#F64F91" />
      <path d="M72 36 L88 36 L80 58 Z" fill="#FFF1D4" />
      <path d="M96 36 L112 36 L104 58 Z" fill="#F58AB8" />
      <path d="M120 36 L136 36 L128 58 Z" fill="#F2C65D" />
      <path d="M144 36 L160 36 L152 58 Z" fill="#F64F91" />
      <path d="M168 36 L184 36 L176 58 Z" fill="#FFF1D4" />
      <rect x="62" y="68" width="116" height="22" rx="11" fill="#432078" />
      <rect x="62" y="68" width="116" height="22" rx="11" fill="none" stroke="#F2C65D" strokeWidth="1.2" />
      <path d="M86 79 H154" stroke="#FFF1D4" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Gift() {
  return (
    <svg viewBox="0 0 240 112" className="h-full w-full" aria-hidden="true">
      <rect x="78" y="48" width="84" height="48" rx="6" fill="#F64F91" />
      <rect x="114" y="48" width="12" height="48" fill="#F2C65D" />
      <rect x="72" y="42" width="96" height="14" rx="4" fill="#F58AB8" />
      <rect x="114" y="42" width="12" height="14" fill="#F2C65D" />
      <path d="M120 42 C 104 42, 100 24, 112 22 C 122 20, 124 34, 120 42 Z" fill="#F2C65D" />
      <path d="M120 42 C 136 42, 140 24, 128 22 C 118 20, 116 34, 120 42 Z" fill="#FFF1D4" />
    </svg>
  );
}

function Lights() {
  return (
    <svg viewBox="0 0 240 112" className="h-full w-full" aria-hidden="true">
      <path d="M24 28 C 70 58, 170 8, 216 36" fill="none" stroke="#8B63C7" strokeWidth="1.6" />
      {[
        [52, 44],
        [92, 40],
        [128, 28],
        [164, 30],
        [196, 36],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y + 10} r="10" fill="#F2C65D" opacity="0.28" />
          <rect x={x - 5} y={y} width="10" height="14" rx="5" fill="#FFF1D4" />
          <rect x={x - 3} y={y - 3} width="6" height="4" rx="1" fill="#F2C65D" />
        </g>
      ))}
    </svg>
  );
}

const scenes: Record<string, () => ReactNode> = {
  "round-balloons": Balloons,
  "paper-confetti": Paper,
  "name-banner": Banner,
  "gift-box": Gift,
  "fairy-lights": Lights,
};

export function AssetCard({ asset, selected = false }: { asset: PartyAsset; selected?: boolean }) {
  const Scene = scenes[asset.id];
  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-[24px] border bg-white text-left transition duration-500 motion-safe:hover:-translate-y-0.5",
        selected ? "border-[#F64F91] shadow-[0_16px_30px_-24px_rgba(246,79,145,0.9)]" : "border-[#E4D8F2]",
      )}
    >
      <div className="relative h-28 bg-[radial-gradient(circle_at_50%_120%,rgba(246,79,145,0.45),transparent_46%),linear-gradient(180deg,#432078,#10091F)]">
        {Scene ? <Scene /> : null}
      </div>
      <div className="flex flex-1 items-start justify-between gap-3 p-4">
        <div>
          <p className="text-xs tracking-[0.16em] text-[#8B63C7]">{asset.group}</p>
          <h3 className="mt-1 font-display text-2xl leading-tight text-[#10091F]">{asset.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#6B6280]">{lines[asset.id] ?? asset.interaction}</p>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-full px-3 py-1 text-xs font-medium",
            selected ? "bg-[#F64F91] text-white" : "bg-[#F1ECFC] text-[#432078]",
          )}
        >
          {selected ? "In the scene" : "Add"}
        </span>
      </div>
    </article>
  );
}

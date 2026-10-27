"use client";

import { useEffect, useState } from "react";

const bits = [
  { dx: "-36px", dy: "-48px", color: "#F58AB8", delay: "0.15s" },
  { dx: "28px", dy: "-56px", color: "#E7C56A", delay: "0.28s" },
  { dx: "-18px", dy: "-72px", color: "#FFF1D4", delay: "0.08s" },
  { dx: "42px", dy: "-34px", color: "#F64F91", delay: "0.36s" },
  { dx: "-48px", dy: "-22px", color: "#F7D5E2", delay: "0.22s" },
  { dx: "8px", dy: "-64px", color: "#E7C56A", delay: "0.44s" },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

function Bow() {
  return (
    <svg viewBox="0 0 132 90" className="gift3d-bow" aria-hidden="true">
      <path d="M64 46 C46 48 16 36 12 20 C9 8 28 2 44 16 C52 24 60 36 64 46Z" fill="#c43268" />
      <path d="M64 46 C50 40 30 28 26 16 C24 10 36 8 46 18 C52 24 58 34 64 44Z" fill="#9d2454" />
      <path d="M64 46 C48 40 28 26 30 16" fill="none" stroke="#fff4f7" strokeWidth="2" opacity="0.7" />
      <path d="M68 46 C86 48 116 36 120 20 C123 8 104 2 88 16 C80 24 72 36 68 46Z" fill="#f3b4c8" />
      <path d="M68 46 C82 40 102 28 106 16 C108 10 96 8 86 18 C80 24 74 34 68 44Z" fill="#fff0f5" opacity="0.55" />
      <path d="M68 46 C84 40 104 26 102 16" fill="none" stroke="#fff8fb" strokeWidth="2" opacity="0.85" />
      <path d="M62 48 C52 60 40 74 28 82" fill="none" stroke="#c43268" strokeWidth="6" strokeLinecap="round" />
      <path d="M58 50 C50 62 42 74 36 80" fill="none" stroke="#9d2454" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M70 48 C80 60 92 74 106 82" fill="none" stroke="#f3b4c8" strokeWidth="6" strokeLinecap="round" />
      <path d="M74 50 C82 62 92 74 98 80" fill="none" stroke="#fff6f8" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="66" cy="46" rx="11" ry="8" fill="#9a2452" />
      <circle cx="66" cy="46" r="6.2" fill="var(--seal, #e7c56a)" />
      <circle cx="66" cy="46" r="4.4" fill="none" stroke="#fff6d4" strokeWidth="0.8" />
      <path d="M66 43.2c.8-1.3 2.4-1.6 3.2-.4.7.9.2 2-.9 2.8L66 47.4l-2.3-1.8c-1.1-.8-1.6-1.9-.9-2.8.8-1.2 2.4-.9 3.2.4Z" fill="#fff8e4" />
    </svg>
  );
}

export type GiftWrap = "rose" | "galaxy" | "pastel";

export function giftWrapForTheme(slug?: string | null): GiftWrap {
  if (slug === "galaxy-wish") return "galaxy";
  if (slug === "pastel-dream") return "pastel";
  return "rose";
}

export function GiftBox3D({
  open = false,
  reduced,
  hero = false,
  compact = false,
  wrap = "rose",
  onPointerTilt = true,
}: {
  open?: boolean;
  reduced?: boolean;
  hero?: boolean;
  compact?: boolean;
  wrap?: GiftWrap;
  onPointerTilt?: boolean;
}) {
  const systemReduced = useReducedMotion();
  const calm = reduced ?? systemReduced;

  function tilt(event: React.PointerEvent<HTMLDivElement>) {
    if (!onPointerTilt || calm || open || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-y", `${-38 + x * 10}deg`);
    event.currentTarget.style.setProperty("--tilt-x", `${-28 - y * 6}deg`);
  }

  function reset(event: React.PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--tilt-y");
    event.currentTarget.style.removeProperty("--tilt-x");
  }

  return (
    <div
      className={`gift3d-root ${hero ? "gift3d-hero" : ""} ${compact ? "gift3d-compact" : ""}`}
      data-open={open ? "true" : "false"}
      data-reduced={calm ? "true" : "false"}
      data-wrap={wrap}
      onPointerMove={tilt}
      onPointerLeave={reset}
    >
      <span className="gift3d-ambient" />
      <span className="gift3d-shadow" />
      <div className="gift3d-tilt">
        <div className="gift3d-box">
          <div className="gift3d-well" />
          <div className="gift3d-right">
            <span className="gift3d-ribbon-h" />
          </div>
          <div className="gift3d-front">
            <span className="gift3d-sheen" />
            <span className="gift3d-ribbon-v" />
            <span className="gift3d-ribbon-h" />
          </div>
          <div className="gift3d-glow" />
          <div className="gift3d-lid">
            <div className="gift3d-lid-under" />
            <div className="gift3d-lid-top">
              <span className="gift3d-ribbon-v" />
              <span className="gift3d-ribbon-h" />
              <Bow />
            </div>
            <div className="gift3d-lid-side" />
            <div className="gift3d-lid-front">
              <span className="gift3d-ribbon-v" />
            </div>
          </div>
        </div>
      </div>
      {bits.map((bit) => (
        <span
          key={bit.dx + bit.delay}
          className="gift3d-bit"
          style={{ ["--dx" as string]: bit.dx, ["--dy" as string]: bit.dy, ["--bit" as string]: bit.color, animationDelay: bit.delay }}
        />
      ))}
    </div>
  );
}

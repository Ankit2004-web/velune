"use client";

import { useEffect, useRef } from "react";
import { PlantedCandles } from "@/components/birthday/recipient/candles/planted-candles";
import { liftCake } from "@/lib/cakes/lift-cake";

function BareCake({ src }: { src: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancel = false;
    const photo = new Image();
    photo.onload = () => {
      if (cancel || !ref.current) return;
      const lifted = liftCake(photo, { crop: false });
      const canvas = ref.current;
      canvas.width = lifted.width;
      canvas.height = lifted.height;
      const context = canvas.getContext("2d");
      context?.clearRect(0, 0, canvas.width, canvas.height);
      context?.drawImage(lifted, 0, 0);
    };
    photo.src = src;
    return () => {
      cancel = true;
    };
  }, [src]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full object-contain" />;
}

const sparks = [
  { left: "16%", bottom: "48%", delay: "0s", color: "#F2C65D", size: "h-2 w-2" },
  { left: "28%", bottom: "52%", delay: "0.08s", color: "#F64F91", size: "h-1.5 w-1.5" },
  { left: "40%", bottom: "46%", delay: "0.16s", color: "#FFF1D4", size: "h-2 w-2" },
  { left: "52%", bottom: "54%", delay: "0.04s", color: "#F2C65D", size: "h-2.5 w-2.5" },
  { left: "64%", bottom: "48%", delay: "0.2s", color: "#F58AB8", size: "h-1.5 w-1.5" },
  { left: "74%", bottom: "44%", delay: "0.12s", color: "#FFF1D4", size: "h-2 w-2" },
  { left: "34%", bottom: "58%", delay: "0.28s", color: "#F64F91", size: "h-1.5 w-1.5" },
  { left: "58%", bottom: "60%", delay: "0.22s", color: "#F2C65D", size: "h-2 w-2" },
];

export function CakeStage({
  out,
  dying,
  leaning,
  reduced,
  dark,
  celebrate,
  image,
  cakeId,
  candleLook,
  grounded = false,
}: {
  out: boolean[];
  dying: boolean[];
  leaning: boolean;
  reduced: boolean;
  dark: boolean;
  celebrate: boolean;
  image?: string;
  cakeId?: string;
  candleLook?: string;
  grounded?: boolean;
}) {
  const glow = out.filter(Boolean).length / out.length;
  return (
    <div className={grounded ? "relative h-full w-full" : `relative mt-1 min-h-0 w-full flex-1 ${reduced ? "" : "candle-stage"}`} style={grounded ? undefined : { containerType: "size" }}>
      <div className={grounded ? "absolute inset-0" : "absolute inset-0 flex items-center justify-center sm:items-end"}>
        <div className={grounded ? "relative h-full w-full" : image ? "relative aspect-square h-[min(100cqh,100cqw)]" : "relative aspect-[520/500] h-[min(100cqh,calc(100cqw*500/520))]"}>
          {image ? <BareCake src={image} /> : (
          <svg viewBox="0 0 520 500" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="wish-cake-side" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ffe4ef" />
                <stop offset="32%" stopColor="#f7b7cf" />
                <stop offset="78%" stopColor="#e48ab0" />
                <stop offset="100%" stopColor="#c46b96" />
              </linearGradient>
              <radialGradient id="wish-cake-top" cx="38%" cy="34%" r="72%">
                <stop offset="0%" stopColor="#fff8fc" />
                <stop offset="42%" stopColor="#ffd0e2" />
                <stop offset="100%" stopColor="#e25586" />
              </radialGradient>
              <linearGradient id="candle-plate-gold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff4cc" />
                <stop offset="42%" stopColor="#e2b34e" />
                <stop offset="100%" stopColor="#8a5a12" />
              </linearGradient>
              <radialGradient id="candle-plate-well" cx="42%" cy="38%" r="70%">
                <stop offset="0%" stopColor="#fff8fc" />
                <stop offset="46%" stopColor="#f6d5e6" />
                <stop offset="100%" stopColor="#d7b4ea" />
              </radialGradient>
              <linearGradient id="candle-plate-rim" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff7fb" />
                <stop offset="38%" stopColor="#f3c6da" />
                <stop offset="100%" stopColor="#b989c8" />
              </linearGradient>
            </defs>
            <ellipse cx="260" cy="488" rx="170" ry="10" fill="#0c0618" opacity="0.5" />
            <path d="M226 430 L244 468 L276 468 L294 430 Z" fill="url(#candle-plate-gold)" />
            <ellipse cx="260" cy="468" rx="42" ry="8" fill="#6d4a16" />
            <ellipse cx="260" cy="464" rx="36" ry="6" fill="url(#candle-plate-gold)" />
            <ellipse cx="260" cy="432" rx="230" ry="28" fill="#5c3a6c" />
            <ellipse cx="260" cy="416" rx="246" ry="34" fill="url(#candle-plate-rim)" />
            <ellipse cx="260" cy="416" rx="246" ry="34" fill="none" stroke="#F2C65D" strokeWidth="3" />
            <ellipse cx="260" cy="400" rx="168" ry="15" fill="url(#candle-plate-well)" />
            <path d="M86 280 L86 384 C86 412 434 412 434 384 L434 280 C434 308 86 308 86 280 Z" fill="url(#wish-cake-side)" />
            <ellipse cx="124" cy="340" rx="22" ry="58" fill="white" opacity="0.2" />
            <path d="M108 292 Q132 372 158 292 Q184 360 210 292" fill="#fff7fb" />
            <path d="M214 296 Q246 392 278 296 Q310 378 342 296" fill="#fff7fb" />
            <path d="M330 292 Q358 368 386 292 Q412 352 430 292" fill="#fff7fb" />
            <path d="M86 348 C86 366 434 366 434 348 C434 332 86 332 86 348 Z" fill="#f8f3fc" />
            <path d="M108 348 H412" stroke="#F2C65D" strokeWidth="3" />
            <circle cx="140" cy="348" r="5" fill="#fff4cc" />
            <circle cx="188" cy="348" r="5" fill="#e2b34e" />
            <circle cx="236" cy="348" r="5" fill="#fff4cc" />
            <circle cx="284" cy="348" r="5" fill="#e2b34e" />
            <circle cx="332" cy="348" r="5" fill="#fff4cc" />
            <circle cx="380" cy="348" r="5" fill="#e2b34e" />
            <g>
              <circle cx="124" cy="318" r="16" fill="#F64F91" />
              <circle cx="112" cy="330" r="12" fill="#ffd0e2" />
              <circle cx="136" cy="332" r="11" fill="#c43b6e" />
              <circle cx="124" cy="326" r="6" fill="#fff4cc" />
            </g>
            <path d="M96 392 Q260 458 424 392 Q260 422 96 392 Z" fill="url(#candle-plate-rim)" />
            <path d="M96 392 Q260 458 424 392" fill="none" stroke="#F2C65D" strokeWidth="3" />
            <ellipse cx="260" cy="280" rx="198" ry="36" fill="url(#wish-cake-top)" />
            <ellipse cx="260" cy="280" rx="198" ry="36" fill="none" stroke="white" strokeWidth="1.8" opacity="0.55" />
            <ellipse cx="214" cy="268" rx="78" ry="14" fill="white" opacity="0.38" />
            <ellipse cx="260" cy="282" rx="92" ry="16" fill="#F2C65D" opacity={dark ? 0.08 : 0.28 - glow * 0.18} />
            <g fill="#fff7fb" stroke="#f3b6cc" strokeWidth="1.4">
              <circle cx="118" cy="300" r="13" />
              <circle cx="186" cy="314" r="14" />
              <circle cx="260" cy="320" r="15" />
              <circle cx="334" cy="314" r="14" />
              <circle cx="402" cy="300" r="13" />
            </g>
            <circle cx="118" cy="300" r="4.5" fill="#F64F91" />
            <circle cx="186" cy="314" r="5" fill="#F64F91" />
            <circle cx="260" cy="320" r="5.5" fill="#c43b6e" />
            <circle cx="334" cy="314" r="5" fill="#F64F91" />
            <circle cx="402" cy="300" r="4.5" fill="#F64F91" />
            <circle cx="168" cy="286" r="11" fill="#9a2454" />
            <circle cx="180" cy="296" r="9" fill="#e25586" />
            <circle cx="168" cy="296" r="4" fill="#fff4f8" />
            <circle cx="352" cy="284" r="10" fill="#c43b6e" />
            <circle cx="364" cy="294" r="8" fill="#9a2454" />
            <circle cx="358" cy="292" r="3.2" fill="#fff4f8" />
          </svg>
          )}
          <PlantedCandles cakeId={image ? cakeId : "illustration"} lookId={candleLook} out={out} dying={dying} leaning={leaning} reduced={reduced} />
          {celebrate && !reduced ? (
            <>
              <span className="candle-wish pointer-events-none absolute left-1/2 top-[34%] h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(242,198,93,0.55),rgba(246,79,145,0.18)_42%,transparent_70%)]" />
              {sparks.map((spark) => (
                <span
                  key={`${spark.left}-${spark.delay}`}
                  className={`candle-particle pointer-events-none absolute rounded-full ${spark.size}`}
                  style={{ left: spark.left, bottom: spark.bottom, background: spark.color, animationDelay: spark.delay }}
                />
              ))}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

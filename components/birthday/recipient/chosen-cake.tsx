"use client";

import { useEffect, useRef, useState } from "react";
import { liftCake } from "@/lib/cakes/lift-cake";

const TOP = { cx: 0.5, cy: 0.3, rx: 0.42, ry: 0.13 };
const BASE = { cx: 0.5, cy: 0.86, rx: 0.46, ry: 0.08 };
const WEDGE_START = -0.45;
const WEDGE_END = 1.12;

function rim(ellipse: { cx: number; cy: number; rx: number; ry: number }, angle: number, scale = 1) {
  return [ellipse.cx + ellipse.rx * scale * Math.cos(angle), ellipse.cy + ellipse.ry * scale * Math.sin(angle)] as const;
}

function traceWedge(context: CanvasRenderingContext2D, width: number, height: number, scale = 1) {
  const steps = 18;
  const top = {
    cx: TOP.cx,
    cy: TOP.cy,
    rx: TOP.rx * scale,
    ry: TOP.ry * scale,
  };
  const base = {
    cx: BASE.cx,
    cy: TOP.cy + (BASE.cy - TOP.cy) * scale,
    rx: BASE.rx * scale,
    ry: BASE.ry * scale,
  };
  const [topX, topY] = rim(top, WEDGE_START);
  const [baseX, baseY] = rim(base, WEDGE_START);
  context.beginPath();
  context.moveTo(top.cx * width, top.cy * height);
  context.lineTo(topX * width, topY * height);
  context.lineTo(baseX * width, baseY * height);
  for (let step = 1; step <= steps; step += 1) {
    const angle = WEDGE_START + ((WEDGE_END - WEDGE_START) * step) / steps;
    const [x, y] = rim(base, angle);
    context.lineTo(x * width, y * height);
  }
  const [endX, endY] = rim(top, WEDGE_END);
  context.lineTo(endX * width, endY * height);
  context.closePath();
}

function traceFace(context: CanvasRenderingContext2D, width: number, height: number, angle: number, scale = 1) {
  const top = { cx: TOP.cx, cy: TOP.cy, rx: TOP.rx * scale, ry: TOP.ry * scale };
  const base = {
    cx: BASE.cx,
    cy: TOP.cy + (BASE.cy - TOP.cy) * scale,
    rx: BASE.rx * scale,
    ry: BASE.ry * scale,
  };
  const [topX, topY] = rim(top, angle);
  const [baseX, baseY] = rim(base, angle);
  context.beginPath();
  context.moveTo(top.cx * width, top.cy * height);
  context.lineTo(topX * width, topY * height);
  context.lineTo(baseX * width, baseY * height);
  context.lineTo(base.cx * width, base.cy * height);
  context.closePath();
}

function paintSponge(context: CanvasRenderingContext2D, width: number, height: number) {
  const crumb = context.createLinearGradient(width * TOP.cx, height * TOP.cy, width * 0.9, height * BASE.cy);
  crumb.addColorStop(0, "#6d4128");
  crumb.addColorStop(0.42, "#54301c");
  crumb.addColorStop(1, "#3c2216");
  context.fillStyle = crumb;
  context.fillRect(0, 0, width, height);
  let seed = 19;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let speck = 0; speck < 1600; speck += 1) {
    const tone = next();
    context.fillStyle = tone > 0.75 ? "#81543a" : tone > 0.4 ? "#3a2015" : "#24140e";
    context.globalAlpha = 0.62;
    context.fillRect(next() * width, next() * height, 1 + next() * 2.4, 1 + next() * 1.5);
  }
  context.globalAlpha = 1;
  const seam = TOP.cy + (BASE.cy - TOP.cy) * 0.48;
  context.strokeStyle = "#24140e";
  context.lineWidth = Math.max(3, height * 0.012);
  context.beginPath();
  context.moveTo(width * 0.5, height * seam);
  context.lineTo(width * 0.92, height * (seam + 0.03));
  context.stroke();
}

function seatInSquare(canvas: HTMLCanvasElement, source: HTMLCanvasElement) {
  const placed = source as HTMLCanvasElement & { placeX?: number; placeY?: number; placeW?: number; placeH?: number };
  if (!placed.placeW || !placed.placeH) return;
  const snapshot = document.createElement("canvas");
  snapshot.width = canvas.width;
  snapshot.height = canvas.height;
  snapshot.getContext("2d")?.drawImage(canvas, 0, 0);
  canvas.width = placed.placeW;
  canvas.height = placed.placeH;
  const context = canvas.getContext("2d");
  context?.clearRect(0, 0, canvas.width, canvas.height);
  context?.drawImage(snapshot, placed.placeX ?? 0, placed.placeY ?? 0);
}

function paintCake(source: HTMLCanvasElement, cake: HTMLCanvasElement, piece: HTMLCanvasElement | null, cut: boolean) {
  const width = source.width;
  const height = source.height;
  if (cake.width !== width || cake.height !== height) {
    cake.width = width;
    cake.height = height;
  }
  const context = cake.getContext("2d");
  if (!context) return;
  context.clearRect(0, 0, width, height);
  context.globalCompositeOperation = "source-over";
  context.drawImage(source, 0, 0);
  if (cut) {
    const mask = document.createElement("canvas");
    mask.width = width;
    mask.height = height;
    const maskContext = mask.getContext("2d");
    if (!maskContext) return;
    maskContext.drawImage(source, 0, 0);
    maskContext.globalCompositeOperation = "destination-in";
    traceWedge(maskContext, width, height);
    maskContext.fill();

    context.globalCompositeOperation = "destination-out";
    context.drawImage(mask, 0, 0);
    context.save();
    context.globalCompositeOperation = "destination-over";
    traceFace(context, width, height, WEDGE_END);
    context.clip();
    paintSponge(context, width, height);
    context.restore();
    context.save();
    context.globalCompositeOperation = "destination-over";
    traceFace(context, width, height, WEDGE_START);
    context.clip();
    paintSponge(context, width, height);
    context.restore();
    context.globalCompositeOperation = "source-over";
    context.save();
    traceWedge(context, width, height);
    context.strokeStyle = "rgba(28, 14, 8, 0.45)";
    context.lineWidth = Math.max(2, width * 0.006);
    context.stroke();
    context.restore();

    if (piece) {
      if (piece.width !== width || piece.height !== height) {
        piece.width = width;
        piece.height = height;
      }
      const pieceContext = piece.getContext("2d");
      if (!pieceContext) return;
      pieceContext.clearRect(0, 0, width, height);
      pieceContext.drawImage(mask, 0, 0);
      pieceContext.save();
      traceFace(pieceContext, width, height, WEDGE_END, 0.78);
      pieceContext.clip();
      paintSponge(pieceContext, width, height);
      pieceContext.restore();
      pieceContext.save();
      traceWedge(pieceContext, width, height);
      pieceContext.clip();
      pieceContext.globalCompositeOperation = "destination-over";
      pieceContext.fillStyle = "rgba(20, 10, 8, 0.28)";
      pieceContext.beginPath();
      pieceContext.ellipse(width * 0.78, height * 0.9, width * 0.16, height * 0.035, 0.2, 0, Math.PI * 2);
      pieceContext.fill();
      pieceContext.restore();
      pieceContext.globalCompositeOperation = "source-over";
    }
  }
}

export function ChosenCake({
  image,
  alt,
  cut,
  cutting,
  reduced,
  framed = false,
}: {
  image: string;
  alt: string;
  cut: boolean;
  cutting: boolean;
  reduced: boolean;
  framed?: boolean;
}) {
  const cakeRef = useRef<HTMLCanvasElement>(null);
  const pieceRef = useRef<HTMLCanvasElement>(null);
  const liftedRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(0);

  useEffect(() => {
    let cancel = false;
    const photo = new Image();
    photo.onload = () => {
      if (cancel) return;
      liftedRef.current = liftCake(photo);
      setReady((value) => value + 1);
    };
    photo.src = image;
    return () => {
      cancel = true;
    };
  }, [image]);

  useEffect(() => {
    const source = liftedRef.current;
    const cake = cakeRef.current;
    if (!source || !cake || ready === 0) return;
    paintCake(source, cake, pieceRef.current, cut);
    seatInSquare(cake, source);
    if (pieceRef.current) seatInSquare(pieceRef.current, source);
  }, [ready, cut]);

  const canvas = (
    <>
      {framed ? null : <div className="absolute bottom-[11%] left-1/2 h-4 w-[58%] -translate-x-1/2 rounded-[100%] bg-black/30 blur-md" />}
      <canvas ref={cakeRef} className={framed ? "absolute inset-0 h-full w-full object-contain" : "relative h-full w-full object-contain"} role="img" aria-label={alt} />
        {cut ? (
          <canvas
            ref={pieceRef}
            className={`pointer-events-none absolute inset-0 h-full w-full object-contain ${reduced ? "cake-piece-still" : "cake-piece"}`}
            aria-hidden="true"
          />
        ) : null}
    </>
  );

  if (framed) return <div className="relative h-full w-full">{canvas}</div>;

  return (
    <div className="absolute inset-x-[2%] top-0 bottom-[2%] flex items-center justify-center sm:inset-x-[10%]">
      <div className="relative aspect-square h-[min(100%,30rem)] w-[min(100%,30rem)]">{canvas}</div>
    </div>
  );
}

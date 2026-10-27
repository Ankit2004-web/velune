"use client";

import { useEffect, useRef } from "react";
import { createBlowListener } from "@/lib/candles/blow-listener";

export function useBlowDetection(
  active: boolean,
  onBlow: () => void,
  onUnavailable: () => void,
  onLevel?: (level: number) => void,
) {
  const blowRef = useRef(onBlow);
  const unavailableRef = useRef(onUnavailable);
  const levelRef = useRef(onLevel);
  blowRef.current = onBlow;
  unavailableRef.current = onUnavailable;
  levelRef.current = onLevel;

  useEffect(() => {
    if (!active) return undefined;
    const listener = createBlowListener({
      onBlow: () => blowRef.current(),
      onUnavailable: () => unavailableRef.current(),
      onLevel: (level) => levelRef.current?.(level),
    });
    void listener.start();

    function onHide() {
      if (document.hidden) {
        listener.stop();
        unavailableRef.current();
      }
    }
    document.addEventListener("visibilitychange", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      listener.stop();
    };
  }, [active]);
}

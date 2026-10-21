"use client";

import { useEffect } from "react";
import { isFeatureEnabled } from "@/config/feature-flags";

export function PwaRegister() {
  useEffect(() => {
    if (!isFeatureEnabled("pwa")) return;
    if (!("serviceWorker" in navigator)) return;
    void navigator.serviceWorker.register("/sw.js");
  }, []);
  return null;
}

"use client";

import { useEffect } from "react";

const names = new Set(["LCP", "CLS", "INP", "TTFB", "FCP"]);

function routePath() {
  const path = window.location.pathname;
  if (path.startsWith("/b/")) return "/b";
  return path.replace(/\/[a-z0-9_-]{8,}$/i, "/:id") || "/";
}

function report(name: string, value: number) {
  if (!names.has(name) || !Number.isFinite(value)) return;
  void fetch("/api/vitals", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, value: Number(value.toFixed(3)), route: routePath() }),
    keepalive: true,
  }).catch(() => undefined);
}

export function WebVitals() {
  useEffect(() => {
    if (typeof PerformanceObserver === "undefined") return;

    const sent = new Set<string>();
    let cls = 0;
    let inp = 0;
    let flushTimer = 0;

    const sendOnce = (name: string, value: number) => {
      if (sent.has(name)) return;
      sent.add(name);
      report(name, value);
    };

    const scheduleSummary = () => {
      window.clearTimeout(flushTimer);
      flushTimer = window.setTimeout(() => {
        if (cls > 0) sendOnce("CLS", cls);
        if (inp > 0) sendOnce("INP", inp);
      }, 1000);
    };

    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === "largest-contentful-paint") {
          sendOnce("LCP", entry.startTime);
        }
        if (entry.entryType === "layout-shift" && !("hadRecentInput" in entry && entry.hadRecentInput)) {
          cls += "value" in entry ? Number(entry.value) : 0;
          scheduleSummary();
        }
        if (entry.entryType === "event" && "interactionId" in entry && Number(entry.interactionId) > 0) {
          inp = Math.max(inp, Number(entry.duration));
          scheduleSummary();
        }
        if (entry.entryType === "navigation") {
          sendOnce("TTFB", (entry as PerformanceNavigationTiming).responseStart);
        }
        if (entry.entryType === "paint" && entry.name === "first-contentful-paint") {
          sendOnce("FCP", entry.startTime);
        }
      }
    });

    try {
      observer.observe({ type: "largest-contentful-paint", buffered: true });
      observer.observe({ type: "layout-shift", buffered: true });
      observer.observe({ type: "event", buffered: true, durationThreshold: 40 } as PerformanceObserverInit);
      observer.observe({ type: "navigation", buffered: true });
      observer.observe({ type: "paint", buffered: true });
    } catch {
      observer.disconnect();
    }

    return () => {
      window.clearTimeout(flushTimer);
      observer.disconnect();
    };
  }, []);

  return null;
}

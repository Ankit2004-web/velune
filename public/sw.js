const CACHE = "velune-shell-v2";

const SHELL = [
  "/",
  "/offline",
  "/themes",
  "/examples",
  "/pricing",
  "/login",
  "/icon.svg",
  "/brand/velune-mark.png",
  "/brand/velune-lockup.png",
  "/brand/velune-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  // Client-side navigations are fetches, not document loads. Never answer them
  // from the HTML shell cache, or Next.js link clicks stay on the current page.
  if (event.request.mode !== "navigate") return;
  if (
    url.pathname.startsWith("/_next/") ||
    url.pathname.startsWith("/b/") ||
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/invite/")
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request).catch(() => caches.match("/offline").then((cached) => cached || caches.match("/"))),
  );
});

export type SongHit = {
  id: string;
  title: string;
  artist: string;
  art?: string;
  preview?: string;
  source: "velune" | "song";
};

export function appleMediaUrl(value: unknown, kind: "art" | "preview") {
  if (typeof value !== "string") return undefined;
  try {
    const url = new URL(value);
    const host = url.hostname;
    if (url.protocol !== "https:") return undefined;
    const allowed = kind === "art" ? host.endsWith("mzstatic.com") : host.endsWith("apple.com") || host.endsWith("mzstatic.com");
    if (!allowed) return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
}

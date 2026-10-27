import { NextResponse } from "next/server";
import { musicCatalog } from "@/config/music/catalog";
import { consumeRateLimit } from "@/lib/rateLimit";
import { appleMediaUrl, type SongHit } from "@/lib/songs";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (query.length > 80) {
    return NextResponse.json({ error: "Keep the search shorter." }, { status: 400 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!consumeRateLimit(`music-search:${ip}`, 30).ok) {
    return NextResponse.json({ error: "Slow down a moment and search again." }, { status: 429 });
  }

  const needle = query.toLowerCase();
  const originals: SongHit[] = musicCatalog
    .filter((track) => !needle || `${track.title} ${track.artist}`.toLowerCase().includes(needle))
    .map((track) => ({
      id: track.id,
      title: track.title,
      artist: track.artist,
      source: "velune" as const,
    }));

  if (query.length < 2) {
    return NextResponse.json({ songs: originals });
  }

  try {
    const response = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song&limit=12`,
      { cache: "no-store", signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) {
      return NextResponse.json({ songs: originals });
    }
    const body = (await response.json()) as { results?: Array<Record<string, unknown>> };
    const songs: SongHit[] = (body.results ?? []).flatMap((item) => {
      const title = typeof item.trackName === "string" ? item.trackName : "";
      const artist = typeof item.artistName === "string" ? item.artistName : "";
      const id = typeof item.trackId === "number" ? `song-${item.trackId}` : "";
      if (!title || !artist || !id) return [];
      const art = appleMediaUrl(item.artworkUrl100, "art");
      const preview = appleMediaUrl(item.previewUrl, "preview");
      const song: SongHit = {
        id,
        title: title.slice(0, 160),
        artist: artist.slice(0, 160),
        source: "song",
      };
      if (art) song.art = art;
      if (preview) song.preview = preview;
      return [song];
    });
    return NextResponse.json({ songs: [...originals, ...songs] });
  } catch {
    return NextResponse.json({ songs: originals });
  }
}

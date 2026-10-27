"use client";

import { useEffect, useRef, useState } from "react";
import { musicCatalog } from "@/config/music/catalog";
import { cn } from "@/lib/cn";
import { appleMediaUrl, type SongHit } from "@/lib/songs";

const originals: SongHit[] = musicCatalog.map((track) => ({
  id: track.id,
  title: track.title,
  artist: track.artist,
  source: "velune",
}));

function Cover({ src, mark }: { src?: string; mark: string }) {
  const safe = appleMediaUrl(src, "art");
  const [failed, setFailed] = useState(false);
  if (!safe || failed) {
    return (
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#21102F] text-[10px] font-medium text-[#F2C65D]">
        {mark}
      </span>
    );
  }
  return (
    <img
      src={safe}
      alt=""
      onError={() => setFailed(true)}
      className="h-12 w-12 shrink-0 rounded-xl object-cover"
    />
  );
}

export function SongSearch({
  selected,
  onSelect,
}: {
  selected?: { id?: string; title?: string; artist?: string; art?: string; preview?: string };
  onSelect: (song: SongHit) => void;
}) {
  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState<SongHit[]>(originals);
  const [searching, setSearching] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => audio.current?.pause();
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSongs(originals);
      setSearching(false);
      return;
    }
    const handle = window.setTimeout(() => {
      setSearching(true);
      void fetch(`/api/music/search?q=${encodeURIComponent(trimmed)}`)
        .then((response) => response.json())
        .then((body: { songs?: SongHit[] }) => setSongs(body.songs ?? originals))
        .catch(() => setSongs(originals))
        .finally(() => setSearching(false));
    }, 280);
    return () => window.clearTimeout(handle);
  }, [query]);

  function togglePreview(song: SongHit) {
    const preview = appleMediaUrl(song.preview, "preview");
    if (!preview) return;
    if (playingId === song.id) {
      audio.current?.pause();
      setPlayingId(null);
      return;
    }
    audio.current?.pause();
    const next = new Audio(preview);
    audio.current = next;
    next.onended = () => setPlayingId(null);
    setPlayingId(song.id);
    void next.play().catch(() => setPlayingId(null));
  }

  return (
    <div>
      <label className="block" htmlFor="song-search">
        <span className="text-[13px] font-medium tracking-wide text-[#21102F]">Background music</span>
        <input
          id="song-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a song or artist"
          className="mt-2 h-12 w-full rounded-2xl border border-[#E4D8F2] bg-white px-4 text-[15px] text-[#10091F] outline-none placeholder:text-[#C9BDD7] focus:border-[#F64F91] focus:ring-2 focus:ring-[#F64F91]/25"
        />
      </label>
      <p className="mt-2 text-xs leading-relaxed text-[#6B6280]">
        {searching ? "Searching…" : "Search by song or artist. Press play to hear a short preview."}
      </p>
      {selected?.title && !songs.some((song) => song.id === selected.id) ? (
        <div className="mt-4 flex items-center gap-3 rounded-[20px] border border-[#F64F91] bg-[#FFF5F8] px-3 py-2">
          <Cover src={selected.art} mark="Velune" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-[#10091F]">{selected.title}</p>
            <p className="truncate text-xs text-[#6B6280]">{selected.artist}</p>
          </div>
          <span className="shrink-0 text-xs font-medium text-[#F64F91]">In the gift</span>
        </div>
      ) : null}
      <ul className="mt-4 max-h-80 space-y-2 overflow-auto pr-1">
        {songs.map((song) => {
          const chosen = song.id === selected?.id;
          return (
            <li key={song.id}>
              <div
                className={cn(
                  "flex items-center gap-3 rounded-[20px] border px-3 py-2",
                  chosen ? "border-[#F64F91] bg-[#FFF5F8]" : "border-[#E4D8F2] bg-white",
                )}
              >
                <Cover src={song.art} mark={song.source === "velune" ? "Velune" : "♪"} />
                <button type="button" className="min-w-0 flex-1 text-left" onClick={() => onSelect(song)}>
                  <span className="block truncate text-sm font-medium text-[#10091F]">{song.title}</span>
                  <span className="block truncate text-xs text-[#6B6280]">{song.artist}</span>
                </button>
                <span className="shrink-0 text-xs font-medium text-[#F64F91]">{chosen ? "In the gift" : ""}</span>
                {song.preview ? (
                  <button
                    type="button"
                    className="inline-flex h-9 shrink-0 items-center rounded-full border border-[#E4D8F2] bg-white px-3 text-xs font-medium text-[#21102F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F64F91]"
                    onClick={() => togglePreview(song)}
                  >
                    {playingId === song.id ? "Stop" : "Play"}
                  </button>
                ) : null}
              </div>
            </li>
          );
        })}
        {songs.length === 0 ? <li className="text-sm text-[#6B6280]">No songs under that name.</li> : null}
      </ul>
    </div>
  );
}

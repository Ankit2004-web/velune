type MemoryRef = {
  kind?: string;
  mediaId?: string;
  url?: string;
  posterUrl?: string;
};

function unique(values: Array<string | undefined>) {
  return values.filter((value, index, all): value is string => Boolean(value) && all.indexOf(value) === index);
}

export function memoryPhotoSources(memory: MemoryRef) {
  if (memory.kind === "video") {
    return unique([
      memory.mediaId ? `/api/media/file/${memory.mediaId}-poster` : undefined,
      memory.posterUrl,
    ]);
  }
  return unique([memory.mediaId ? `/api/media/file/${memory.mediaId}` : undefined, memory.url]);
}

export function memoryPlaybackSources(memory: MemoryRef) {
  return unique([memory.mediaId ? `/api/media/file/${memory.mediaId}` : undefined, memory.url]);
}

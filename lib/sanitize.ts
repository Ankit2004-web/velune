import type { BirthdayConfig } from "@/lib/validation/birthday-config";

export function sanitizePublicConfig(config: BirthdayConfig): BirthdayConfig {
  return {
    ...config,
    letter: {
      content: config.letter.content,
      signature: config.letter.signature,
    },
    memories: config.memories.map((memory) => ({
      id: memory.id,
      title: memory.title,
      caption: memory.caption,
      date: memory.date,
      mediaId: memory.mediaId,
      url: memory.mediaId ? `/api/media/file/${memory.mediaId}` : memory.url,
      kind: memory.kind,
      posterUrl:
        memory.kind === "video" && memory.mediaId
          ? `/api/media/file/${memory.mediaId}-poster`
          : memory.posterUrl,
    })),
    gifts: config.gifts.map((gift) => ({
      id: gift.id,
      title: gift.title,
      message: gift.message,
      url: gift.url,
    })),
    voiceNotes: config.voiceNotes.map((note) => ({
      id: note.id,
      title: note.title,
      url: note.url,
      transcript: note.transcript,
    })),
    games: config.games,
  };
}

export function publicOgDescription() {
  return "A private birthday experience.";
}

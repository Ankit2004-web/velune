import { appleMediaUrl } from "@/lib/songs";

let context: AudioContext | null = null;
let clip: HTMLAudioElement | null = null;
let phraseTimer: ReturnType<typeof setInterval> | null = null;

function getContext() {
  if (typeof window === "undefined") return null;
  context ??= new AudioContext();
  return context;
}

function stopCelebrationAudio() {
  if (clip) {
    clip.pause();
    clip.src = "";
    clip = null;
  }
  if (phraseTimer) {
    clearInterval(phraseTimer);
    phraseTimer = null;
  }
}

function playPhrase(audio: AudioContext, notes: number[], volume: number) {
  notes.forEach((frequency, index) => {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    const start = audio.currentTime + index * 0.46;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.9);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.92);
  });
}

export async function startCelebrationAudio(trackId: string, muted: boolean, volume = 0.08, previewUrl?: string) {
  if (muted) return;
  stopCelebrationAudio();
  const preview = appleMediaUrl(previewUrl, "preview");
  if (preview) {
    const next = new Audio(preview);
    next.loop = true;
    next.volume = 0.55;
    clip = next;
    try {
      await next.play();
    } catch {
      clip = null;
    }
    return;
  }
  const audio = getContext();
  if (!audio) return;
  void audio.resume();
  const notes =
    trackId === "cinematic-night"
      ? [196, 247, 294, 392]
      : trackId === "playful-ukulele"
        ? [262, 330, 392, 523]
        : [220, 277, 330, 440];
  const level = Math.min(0.14, Math.max(0.08, volume));
  playPhrase(audio, notes, level);
  phraseTimer = setInterval(() => playPhrase(audio, notes, level), 2800);
}

let context: AudioContext | null = null;

function getContext() {
  if (typeof window === "undefined") return null;
  context ??= new AudioContext();
  return context;
}

export async function startCelebrationAudio(trackId: string, muted: boolean, volume = 0.08) {
  if (muted) return;
  const audio = getContext();
  if (!audio) return;
  await audio.resume();
  const notes =
    trackId === "cinematic-night"
      ? [196, 247, 294, 392]
      : trackId === "playful-ukulele"
        ? [262, 330, 392, 523]
        : [220, 277, 330, 440];

  notes.forEach((frequency, index) => {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.value = volume;
    oscillator.connect(gain);
    gain.connect(audio.destination);
    const start = audio.currentTime + index * 0.22;
    oscillator.start(start);
    oscillator.stop(start + 0.2);
  });
}

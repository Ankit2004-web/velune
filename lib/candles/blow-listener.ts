import { BLOW, isSustainedBlow, rms, smoothLevel } from "@/lib/candles/experience";

export type BlowDeps = {
  getUserMedia: (constraints: MediaStreamConstraints) => Promise<MediaStream>;
  AudioContext: new () => AudioContext;
  requestAnimationFrame: (callback: FrameRequestCallback) => number;
  cancelAnimationFrame: (id: number) => void;
};

export function createBlowListener(
  handlers: {
    onBlow: () => void;
    onUnavailable: () => void;
    onLevel?: (level: number) => void;
  },
  deps?: Partial<BlowDeps>,
) {
  let stopped = false;
  let tripped = false;
  let stream: MediaStream | null = null;
  let context: AudioContext | null = null;
  let frame = 0;
  let smoothed = 0;
  let holding = false;
  let aboveSince = 0;

  const requestFrame = deps?.requestAnimationFrame ?? ((callback: FrameRequestCallback) => requestAnimationFrame(callback));
  const cancelFrame = deps?.cancelAnimationFrame ?? ((id: number) => cancelAnimationFrame(id));
  const AudioCtx = deps?.AudioContext ?? (typeof AudioContext === "undefined" ? undefined : AudioContext);
  const requestStream =
    deps?.getUserMedia ??
    (typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia
      ? (constraints: MediaStreamConstraints) => navigator.mediaDevices.getUserMedia(constraints)
      : undefined);

  function release() {
    if (frame) cancelFrame(frame);
    frame = 0;
    stream?.getTracks().forEach((track) => track.stop());
    stream = null;
    const closing = context;
    context = null;
    void closing?.close();
  }

  function stop() {
    stopped = true;
    release();
  }

  async function start() {
    if (!AudioCtx || !requestStream) {
      if (!stopped) handlers.onUnavailable();
      return;
    }
    try {
      stream = await requestStream({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
        video: false,
      });
      if (stopped) {
        release();
        return;
      }
      context = new AudioCtx();
      if (context.state === "suspended") await context.resume();
      if (stopped) {
        release();
        return;
      }
      const source = context.createMediaStreamSource(stream);
      const analyser = context.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);
      const samples = new Float32Array(analyser.fftSize);

      const loop = (time: number) => {
        if (stopped || tripped) return;
        analyser.getFloatTimeDomainData(samples);
        smoothed = smoothLevel(smoothed, rms(samples));
        handlers.onLevel?.(smoothed);
        if (smoothed >= BLOW.threshold) {
          if (!holding) {
            holding = true;
            aboveSince = time;
          } else if (isSustainedBlow(smoothed, time - aboveSince)) {
            tripped = true;
            release();
            handlers.onBlow();
            return;
          }
        } else {
          holding = false;
        }
        frame = requestFrame(loop);
      };
      frame = requestFrame(loop);
    } catch {
      if (!stopped) handlers.onUnavailable();
      release();
    }
  }

  return { start, stop };
}

"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { t } from "@/lib/i18n";
import type { BirthdayConfig } from "@/lib/validation/birthday-config";

export function MiniGameScene({
  config,
  reduced,
  onSkip,
}: {
  config: BirthdayConfig;
  reduced: boolean;
  onSkip: () => void;
}) {
  const games = useMemo(() => {
    const items: Array<"quiz" | "match" | "scratch" | "wheel"> = [];
    if (config.games.quiz.enabled || config.interactions.quiz) items.push("quiz");
    if (config.games.memoryMatch.enabled) items.push("match");
    if (config.games.scratchReveal.enabled || config.interactions.scratchReveal) items.push("scratch");
    if (config.games.spinWheel.enabled) items.push("wheel");
    return items;
  }, [config]);
  const [index, setIndex] = useState(0);
  const current = games[index];

  function nextGame() {
    if (index + 1 >= games.length) onSkip();
    else setIndex(index + 1);
  }

  if (!current) {
    return (
      <div>
        <h2 className="font-display text-4xl">A little game</h2>
        <Button className="mt-6" variant="rose" onClick={onSkip}>
          {t(config.locale, "continue")}
        </Button>
      </div>
    );
  }

  return (
    <div>
      {current === "quiz" ? <QuizGame config={config} onDone={nextGame} /> : null}
      {current === "match" ? <MatchGame config={config} reduced={reduced} onDone={nextGame} /> : null}
      {current === "scratch" ? <ScratchGame config={config} onDone={nextGame} /> : null}
      {current === "wheel" ? <WheelGame config={config} reduced={reduced} onDone={nextGame} /> : null}
      <Button className="mt-6" variant="ghost" onClick={onSkip}>
        {t(config.locale, "skip")}
      </Button>
    </div>
  );
}

function QuizGame({ config, onDone }: { config: BirthdayConfig; onDone: () => void }) {
  const questions = config.games.quiz.questions.length
    ? config.games.quiz.questions
    : [
        {
          id: "default",
          prompt: `What should we say to ${config.recipient.name}?`,
          options: ["Happy birthday", "Make a wish", "More cake", "Dance first"],
          answerIndex: 0,
        },
      ];
  const [q, setQ] = useState(0);
  const [score, setScore] = useState(0);
  const question = questions[q]!;

  return (
    <div>
      <h2 className="font-display text-4xl">Quiz</h2>
      <p className="mt-4">{question.prompt}</p>
      <div className="mx-auto mt-4 grid max-w-md gap-2">
        {question.options.map((option, optionIndex) => (
          <Button
            key={option}
            variant="secondary"
            onClick={() => {
              const nextScore = score + (optionIndex === question.answerIndex ? 1 : 0);
              setScore(nextScore);
              if (q + 1 >= questions.length) onDone();
              else setQ(q + 1);
            }}
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );
}

function MatchGame({
  config,
  reduced,
  onDone,
}: {
  config: BirthdayConfig;
  reduced: boolean;
  onDone: () => void;
}) {
  const tiles = useMemo(() => {
    const base = (config.games.memoryMatch.tiles.length ? config.games.memoryMatch.tiles : ["🎂", "🎈", "💌", "⭐"]).slice(0, 4);
    const deck = [...base, ...base].map((value, index) => ({ id: `${value}-${index}`, value }));
    return reduced ? deck : deck.sort(() => Math.random() - 0.5);
  }, [config.games.memoryMatch.tiles, reduced]);
  const [open, setOpen] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);

  return (
    <div>
      <h2 className="font-display text-4xl">Memory match</h2>
      <div className="mx-auto mt-6 grid max-w-sm grid-cols-4 gap-2">
        {tiles.map((tile) => {
          const shown = open.includes(tile.id) || matched.includes(tile.value);
          return (
            <button
              key={tile.id}
              type="button"
              className="aspect-square rounded-md bg-white/15 text-2xl"
              onClick={() => {
                if (shown || open.length === 2) return;
                const next = [...open, tile.id];
                setOpen(next);
                if (next.length === 2) {
                  const [first, second] = next.map((id) => tiles.find((item) => item.id === id)?.value);
                  window.setTimeout(() => {
                    if (first && first === second) {
                      const nextMatched = [...matched, first];
                      setMatched(nextMatched);
                      if (nextMatched.length >= tiles.length / 2) onDone();
                    }
                    setOpen([]);
                  }, reduced ? 80 : 500);
                }
              }}
            >
              {shown ? tile.value : "?"}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ScratchGame({ config, onDone }: { config: BirthdayConfig; onDone: () => void }) {
  const [revealed, setRevealed] = useState(0);
  const message = config.games.scratchReveal.message || `Happy birthday, ${config.recipient.name}`;
  return (
    <div>
      <h2 className="font-display text-4xl">Scratch reveal</h2>
      <button
        type="button"
        className="relative mx-auto mt-6 block h-40 w-full max-w-md overflow-hidden rounded-lg bg-white/10"
        onClick={() => {
          const next = Math.min(100, revealed + 34);
          setRevealed(next);
          if (next >= 100) onDone();
        }}
      >
        <span className="absolute inset-0 flex items-center justify-center p-4">{message}</span>
        <span
          className="absolute inset-0 bg-[#5B32C4]"
          style={{ opacity: 1 - revealed / 100 }}
          aria-hidden
        />
      </button>
      <p className="mt-3 text-sm opacity-80">Tap to scratch. Always skippable.</p>
    </div>
  );
}

function WheelGame({
  config,
  reduced,
  onDone,
}: {
  config: BirthdayConfig;
  reduced: boolean;
  onDone: () => void;
}) {
  const slices = config.games.spinWheel.slices.length ? config.games.spinWheel.slices : ["Hug", "Cake", "Dance", "Wish"];
  const [result, setResult] = useState<string | null>(null);
  return (
    <div>
      <h2 className="font-display text-4xl">Spin the wheel</h2>
      <p className="mt-4 font-display text-3xl">{result ?? (reduced ? "Tap to choose" : "Tap to spin")}</p>
      <Button
        className="mt-6"
        variant="rose"
        onClick={() => {
          const picked = slices[Math.floor(Math.random() * slices.length)] ?? slices[0]!;
          setResult(picked);
          window.setTimeout(onDone, reduced ? 150 : 700);
        }}
      >
        Spin
      </Button>
    </div>
  );
}

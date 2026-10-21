export const balloonMessages = [
  "A little reason to smile.",
  "You make ordinary days special.",
  "A memory worth keeping.",
  "Wishing you endless happiness.",
  "Here's a little extra love.",
  "You deserve all the beautiful things.",
  "Keep shining, always.",
  "The best is yet to come.",
];

export function messageForBalloon(index: number) {
  return balloonMessages[index % balloonMessages.length];
}

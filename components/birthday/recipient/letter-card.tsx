function CornerMark({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path d="M4 16 V6 H14" fill="none" stroke="var(--theme-accent, #D7A23B)" strokeWidth="1" />
      <path d="M8 16 V10 H14" fill="none" stroke="color-mix(in srgb, var(--theme-accent, #D7A23B) 55%, white)" strokeWidth="0.8" />
    </svg>
  );
}

export function LetterCard({
  content,
  signature,
  emerging,
  reduced,
}: {
  content: string;
  signature: string;
  emerging: boolean;
  reduced: boolean;
}) {
  const message = content.trim();
  return (
    <article
      className={`letter-paper relative z-20 mx-auto w-full max-w-xl rounded-[18px] border border-[#eadcc4] bg-[#fffdf8] px-6 py-7 text-left text-[#342638] shadow-[0_22px_40px_-28px_rgba(52,38,56,0.45)] sm:px-10 sm:py-9 ${emerging && !reduced ? "letter-rise" : ""}`}
    >
      <CornerMark className="absolute left-3 top-3 h-7 w-7" />
      <CornerMark className="absolute right-3 top-3 h-7 w-7 -scale-x-100" />
      <CornerMark className="absolute bottom-3 left-3 h-7 w-7 -scale-y-100" />
      <CornerMark className="absolute bottom-3 right-3 h-7 w-7 -scale-x-100 -scale-y-100" />
      <div className="mb-5 flex items-center justify-center gap-3 text-[var(--theme-accent,#D7A23B)]" aria-hidden="true">
        <span className="h-px w-12 bg-current opacity-70" />
        <span className="font-display text-[0.7rem] uppercase tracking-[0.28em]">For you</span>
        <span className="h-px w-12 bg-current opacity-70" />
      </div>
      <div className="font-display text-[1.05rem] leading-8 text-[#342638] sm:text-[1.35rem] sm:leading-9">
        {message ? (
          <p className="whitespace-pre-wrap">{message}</p>
        ) : (
          <p className="text-center text-base text-[#856C7D]">This letter has not been written yet.</p>
        )}
        {signature ? <p className="mt-6 text-right font-display text-lg italic text-[#856C7D]">{signature}</p> : null}
      </div>
    </article>
  );
}

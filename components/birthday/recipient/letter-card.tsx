function CornerBloom({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 84 64" className={className} aria-hidden="true">
      <path d="M8 56 C 28 40, 36 28, 70 10" fill="none" stroke="#D7A23B" strokeWidth="1.1" />
      <circle cx="24" cy="46" r="5" fill="#E8558C" opacity="0.85" />
      <circle cx="34" cy="40" r="4" fill="#f3a0c2" />
      <circle cx="58" cy="22" r="3.5" fill="#f7b7cf" />
      <path d="M48 30 C 56 24, 64 28, 60 36" fill="none" stroke="#c9a15a" strokeWidth="1" />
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
      className={`letter-paper relative z-20 mx-auto w-full max-w-xl rounded-[24px] border border-[#f3d7a2] bg-[#FFF0E6] px-5 py-6 text-left text-[#241F33] shadow-[0_24px_40px_-24px_rgba(40,10,20,0.65),0_0_24px_rgba(215,162,59,0.25)] sm:px-8 sm:py-8 ${emerging && !reduced ? "letter-rise" : ""} ${reduced ? "" : "letter-sheen"}`}
    >
      <CornerBloom className="absolute left-3 top-3 h-12 w-16 opacity-80" />
      <CornerBloom className="absolute bottom-3 right-3 h-12 w-16 rotate-180 opacity-80" />
      <div className="mb-4 flex items-center justify-center gap-3 text-[#D7A23B]" aria-hidden="true">
        <span className="h-px w-10 bg-[#D7A23B]/70" />
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
          <path d="M12 20s-7-4.4-7-9.2C5 8 6.8 6.4 8.7 6.4c1.2 0 2.2.6 3.3 1.8 1.1-1.2 2.1-1.8 3.3-1.8 1.9 0 3.7 1.6 3.7 4.4C19 15.6 12 20 12 20z" fill="currentColor" />
        </svg>
        <span className="h-px w-10 bg-[#D7A23B]/70" />
      </div>
      <div className="font-display text-lg leading-8 sm:text-2xl sm:leading-9">
        {message ? (
          <p className="whitespace-pre-wrap">{message}</p>
        ) : (
          <p className="text-center text-base text-[#6B6280]">This letter has not been written yet.</p>
        )}
        {signature ? <p className="mt-5 font-semibold">{signature}</p> : null}
      </div>
    </article>
  );
}

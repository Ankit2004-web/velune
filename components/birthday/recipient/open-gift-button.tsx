export function OpenGiftButton({
  label,
  disabled,
  onClick,
}: {
  label: string;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="mt-6 inline-flex h-14 min-h-14 w-full max-w-[15.5rem] items-center justify-center rounded-full bg-[var(--theme-primary,#E8558C)] px-6 text-base font-semibold text-white shadow-[0_16px_28px_-16px_rgba(232,85,140,0.95)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px disabled:cursor-default disabled:opacity-70"
      data-testid="open-surprise"
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

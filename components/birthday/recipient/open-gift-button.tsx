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
      className="mt-5 inline-flex h-14 min-h-14 w-full max-w-[16rem] items-center justify-center rounded-full bg-[var(--theme-primary)] px-7 text-base font-semibold text-[var(--theme-bg)] shadow-[0_16px_30px_-14px_color-mix(in_srgb,var(--theme-primary)_80%,transparent)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--theme-bg)] active:translate-y-0 active:scale-[0.98] disabled:translate-y-0 disabled:scale-100 disabled:cursor-default disabled:opacity-80"
      data-testid="open-surprise"
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export function ContentPreviewCard({
  label,
  title,
  className = "",
}: {
  label: string;
  title: string;
  className?: string;
}) {
  return (
    <article
      className={`velune-card-hover rounded-2xl border border-[#E7E0EF] bg-[#FCFAF7]/92 px-3.5 py-3 shadow-[0_12px_28px_-22px_rgba(33,19,79,0.55)] backdrop-blur-sm ${className}`}
    >
      <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#C9A45C]">{label}</p>
      <p className="mt-1 text-sm font-medium text-[#241B35]">{title}</p>
    </article>
  );
}

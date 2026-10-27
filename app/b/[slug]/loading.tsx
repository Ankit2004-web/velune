export default function GiftLoading() {
  return (
    <div className="min-h-dvh bg-[#100817] p-3 sm:p-4 md:p-5">
      <div className="grid min-h-[calc(100dvh-1.5rem)] place-items-center rounded-[22px] border border-[#D6AD63]/35 bg-[#100817] sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px]">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#D6AD63]" aria-label="Opening your gift" />
      </div>
    </div>
  );
}

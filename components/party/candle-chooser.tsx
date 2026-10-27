import { candleLooks, candleMelt, candleWax, type CandleLook } from "@/config/candles/looks";

const heights = ["h-8", "h-11", "h-14", "h-11", "h-8"];

export function CandleSwatch({ look }: { look: CandleLook }) {
  return (
    <span className="flex h-16 items-end justify-center gap-1.5 rounded-2xl bg-[#10091F] px-3">
      {heights.map((height, index) => (
        <span key={height + index} className={`flex ${height} w-2 flex-col`}>
          <span className="h-1.5 w-full rounded-full" style={{ background: candleMelt(look, index) }} />
          <span className="relative min-h-0 w-full flex-1 overflow-hidden rounded-b-full" style={{ background: candleWax(look, index) }}>
            {look.ridges ? <span className="absolute inset-0 bg-[repeating-linear-gradient(180deg,transparent_0_3px,rgba(80,40,0,0.28)_3px_4px)]" /> : null}
          {look.heart ? <HeartMark /> : null}
          </span>
        </span>
      ))}
    </span>
  );
}

export function CandleChooser({
  value,
  onSelect,
}: {
  value?: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div>
      <h3 className="font-display text-2xl text-[#10091F]">The candles</h3>
      <p className="mt-1 text-sm text-[#6B6280]">Five flames on the cake you chose. They flicker, then go out one by one.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {candleLooks.map((look) => {
          const chosen = (value || candleLooks[0].id) === look.id;
          return (
            <button
              key={look.id}
              type="button"
              aria-pressed={chosen}
              onClick={() => onSelect(look.id)}
              className={`rounded-[24px] border p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F64F91] ${
                chosen ? "border-[#F64F91] bg-[#FFF5F8]" : "border-[#E4D8F2] bg-white"
              }`}
            >
              <CandleSwatch look={look} />
              <span className="mt-3 flex items-start justify-between gap-2">
                <span className="min-w-0 font-medium text-[#10091F]">{look.name}</span>
                <span className="shrink-0 text-xs font-medium text-[#F64F91]">{chosen ? "In the gift" : ""}</span>
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-[#6B6280]">{look.note}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function HeartMark() {
  return (
    <svg viewBox="0 0 12 12" className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
      <path d="M6 10.2 1.6 6.1a2.2 2.2 0 0 1 3.1-3.1L6 4.2l1.3-1.2a2.2 2.2 0 0 1 3.1 3.1L6 10.2Z" fill="#fff7f8" />
    </svg>
  );
}

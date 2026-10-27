export function Slider({
  label,
  value,
  valueLabel,
  onChange,
}: {
  label: string;
  value: number;
  valueLabel?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block space-y-3">
      <span className="flex items-center justify-between text-[13px] font-medium tracking-wide text-[#21102F]">
        {label}
        <span className="font-display text-lg text-[#10091F]">{valueLabel ?? value}</span>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        aria-valuenow={value}
        aria-valuetext={valueLabel}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#E4D8F2] accent-[#F64F91]"
      />
    </label>
  );
}

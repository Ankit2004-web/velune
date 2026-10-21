export function Slider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block space-y-2">
      <span className="flex items-center justify-between text-sm font-semibold">
        {label}
        <span className="font-mono text-xs text-[#6B6280]">{value}</span>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        aria-valuenow={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-primary"
      />
    </label>
  );
}

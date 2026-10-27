import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: { value: string; label: string }[];
};

export function Select({ label, options, id, className, ...props }: SelectProps) {
  const selectId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <label className="block space-y-1.5" htmlFor={selectId}>
      <span className="text-[13px] font-medium tracking-wide text-[#21102F]">{label}</span>
      <select
        id={selectId}
        className={cn(
          "h-12 w-full appearance-none rounded-2xl border border-[#E4D8F2] bg-white bg-[length:16px] bg-[right_1rem_center] bg-no-repeat px-4 pr-10 text-[15px] text-[#10091F] outline-none transition duration-200 focus:border-[#F64F91] focus:ring-2 focus:ring-[#F64F91]/25",
          className,
        )}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none'%3E%3Cpath d='M5 7.5 10 12.5 15 7.5' stroke='%23432078' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E\")",
        }}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

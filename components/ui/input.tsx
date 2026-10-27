import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  error?: string;
};

export function Input({ label, hint, error, id, className, ...props }: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <label className="block space-y-1.5" htmlFor={inputId}>
      <span className="text-[13px] font-medium tracking-wide text-[#21102F]">{label}</span>
      <input
        id={inputId}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        className={cn(
          "h-12 w-full rounded-2xl border bg-white px-4 text-[15px] text-[#10091F] outline-none transition duration-200 placeholder:text-[#C9BDD7] focus:border-[#F64F91] focus:ring-2 focus:ring-[#F64F91]/25 [color-scheme:light]",
          error ? "border-danger" : "border-[#E4D8F2]",
          className,
        )}
        {...props}
      />
      {hint && !error ? (
        <span id={`${inputId}-hint`} className="text-xs text-[#6B6280]">
          {hint}
        </span>
      ) : null}
      {error ? (
        <span id={`${inputId}-error`} className="text-xs text-danger">
          {error}
        </span>
      ) : null}
    </label>
  );
}

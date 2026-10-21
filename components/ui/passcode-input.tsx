"use client";

import { useRef } from "react";

export function PasscodeInput({
  length = 6,
  value,
  onChange,
}: {
  length?: number;
  value: string;
  onChange: (value: string) => void;
}) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, index) => value[index] ?? "");

  function write(nextDigits: string[]) {
    onChange(nextDigits.join("").replace(/\D/g, "").slice(0, length));
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-center gap-2">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(node) => {
              refs.current[index] = node;
            }}
            value={digit}
            inputMode="numeric"
            maxLength={1}
            aria-label={`Digit ${index + 1} of ${length}`}
            className="h-12 w-12 rounded-md border border-[#E4DDF4] text-center text-lg font-semibold outline-none focus:ring-2 focus:ring-primary/40"
            onChange={(event) => {
              const next = event.target.value.replace(/\D/g, "").slice(-1);
              const copy = [...digits];
              copy[index] = next;
              write(copy);
              if (next && refs.current[index + 1]) refs.current[index + 1]?.focus();
            }}
            onKeyDown={(event) => {
              if (event.key === "Backspace" && !digits[index] && refs.current[index - 1]) {
                refs.current[index - 1]?.focus();
              }
            }}
            onPaste={(event) => {
              event.preventDefault();
              write(event.clipboardData.getData("text").split(""));
            }}
          />
        ))}
      </div>
      <input
        className="h-11 w-full rounded-md border border-[#E4DDF4] px-3 text-center text-ink"
        value={value}
        onChange={(event) => onChange(event.target.value.replace(/\s/g, "").slice(0, 12))}
        aria-label="Passcode"
        data-testid="passcode-field"
        autoComplete="one-time-code"
      />
    </div>
  );
}

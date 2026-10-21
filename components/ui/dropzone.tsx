"use client";

export function Dropzone({
  label = "Photos, videos, or voice notes",
  accept = "image/*",
}: {
  label?: string;
  accept?: string;
}) {
  return (
    <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#D7CDEE] bg-lavender/40 px-4 text-center">
      <span className="font-semibold text-violet-900">Drop files here</span>
      <span className="mt-1 text-sm text-[#6B6280]">{label}</span>
      <input type="file" accept={accept} multiple className="sr-only" />
    </label>
  );
}

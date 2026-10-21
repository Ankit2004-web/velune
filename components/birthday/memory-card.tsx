import { Card } from "@/components/ui/card";

export function MemoryCard({
  title,
  caption,
  date,
}: {
  title: string;
  caption: string;
  date?: string;
}) {
  return (
    <Card className="min-w-[220px]">
      <div className="mb-3 h-28 rounded-md bg-lavender" />
      <p className="text-xs font-semibold uppercase tracking-wide text-[#8A7CA8]">{date ?? "Memory"}</p>
      <h3 className="mt-1 font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-[#6B6280]">{caption}</p>
    </Card>
  );
}

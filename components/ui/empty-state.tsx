import Link from "next/link";
import { Button } from "./button";

export function EmptyState({
  title,
  body,
  actionLabel,
  actionHref,
}: {
  title: string;
  body: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="rounded-lg border border-dashed border-[#D7CDEE] bg-white px-6 py-12 text-center">
      <h3 className="font-display text-2xl text-violet-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-[#6B6280]">{body}</p>
      {actionLabel && actionHref ? (
        <Link href={actionHref} className="mt-5 inline-block">
          <Button type="button">{actionLabel}</Button>
        </Link>
      ) : actionLabel ? (
        <Button className="mt-5" type="button">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}

export function SkeletonCard() {
  return <div className="h-32 animate-pulse rounded-lg bg-lavender" aria-hidden />;
}

export function ErrorState({ title = "Something went wrong" }: { title?: string }) {
  return (
    <div className="rounded-lg border border-danger/20 bg-white p-6">
      <p className="font-semibold text-danger">{title}</p>
      <p className="mt-1 text-sm text-[#6B6280]">Try again. Optional services should not block the celebration.</p>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Button } from "./button";

export function AudioBar({ title = "Soft Piano Rose" }: { title?: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="flex items-center gap-3 rounded-md border border-[#E4DDF4] bg-white p-3">
      <Button size="sm" variant="secondary" onClick={() => setPlaying((value) => !value)}>
        {playing ? "Pause" : "Play"}
      </Button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{title}</p>
        <div className="mt-2 h-1.5 rounded-pill bg-lavender">
          <div className="h-1.5 w-1/3 rounded-pill bg-primary" />
        </div>
      </div>
    </div>
  );
}

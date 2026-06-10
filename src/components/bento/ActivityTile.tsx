"use client";

import { BentoTile } from "@/components/bento/BentoTile";

const ACTIVITY_LEVELS = [
  0, 1, 2, 3, 1, 2, 4, 3, 2, 1, 0, 2, 3, 4, 2, 1, 3, 4, 3, 2,
  1, 0, 2, 3, 4, 3, 2, 1, 2, 3, 4, 2, 1, 0, 1, 2, 3, 4, 3, 2,
  1, 2, 3, 1, 0, 2, 4, 3, 2, 1, 3, 4, 2, 1, 0, 2, 3, 4, 3, 2,
  1, 2, 0, 1, 3, 4, 2, 3, 1, 2, 4, 3, 2, 1, 0, 2, 3, 4, 2, 1,
  3, 2, 1, 0, 2, 4, 3, 2, 1, 3, 4, 2, 1, 2, 3, 0, 1, 2, 3, 4,
];

const LEVEL_OPACITY: Record<number, string> = {
  0: "bg-zinc-800/40",
  1: "bg-violet-900/50",
  2: "bg-violet-700/60",
  3: "bg-violet-500/70",
  4: "bg-fuchsia-500/80",
};

interface ActivityTileProps {
  variants?: {
    hidden: { opacity: number; y: number };
    show: { opacity: number; y: number };
  };
}

export function ActivityTile({ variants }: ActivityTileProps) {
  return (
    <BentoTile variants={variants} className="flex min-h-[220px] flex-col lg:min-h-[280px]">
      <header className="mb-4">
        <h2 className="text-lg font-semibold text-zinc-100">Learning Activity</h2>
        <p className="mt-1 text-sm text-zinc-500">Your study sessions over the last 12 weeks</p>
      </header>

      <section
        className="grid flex-1 gap-1"
        style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))" }}
        aria-label="Weekly learning activity heatmap"
      >
        {ACTIVITY_LEVELS.map((level, i) => (
          <div
            key={i}
            className={`aspect-square rounded-sm ${LEVEL_OPACITY[level]}`}
            title={`Activity level ${level}`}
          />
        ))}
      </section>

      <footer className="mt-4 flex items-center justify-between text-xs text-zinc-500">
        <span>Less</span>
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className={`h-3 w-3 rounded-sm ${LEVEL_OPACITY[level]}`}
            />
          ))}
        </div>
        <span>More</span>
      </footer>
    </BentoTile>
  );
}

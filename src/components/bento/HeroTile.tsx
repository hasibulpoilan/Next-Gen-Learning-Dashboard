"use client";

import { Flame } from "lucide-react";
import { BentoTile } from "@/components/bento/BentoTile";

interface HeroTileProps {
  variants?: {
    hidden: { opacity: number; y: number };
    show: { opacity: number; y: number };
  };
}

export function HeroTile({ variants }: HeroTileProps) {
  return (
    <BentoTile
      variants={variants}
      className="flex min-h-[220px] flex-col justify-between lg:min-h-[280px]"
    >
      <header>
        <p className="text-sm font-medium text-violet-400">Student Dashboard</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 lg:text-4xl">
          Welcome back,{" "}
          <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            Alex
          </span>
        </h1>
        <p className="mt-3 max-w-md text-sm text-zinc-400">
          Keep your momentum going. You&apos;re on track to finish two courses this
          month.
        </p>
      </header>

      <section className="mt-6 flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2">
          <Flame className="h-5 w-5 text-orange-400" aria-hidden="true" />
          <span className="text-sm font-semibold text-orange-300">12 day streak</span>
        </div>
        <p className="text-xs text-zinc-500">Personal best: 18 days</p>
      </section>
    </BentoTile>
  );
}

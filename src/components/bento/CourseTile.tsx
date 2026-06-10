"use client";

import { BentoTile } from "@/components/bento/BentoTile";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { Course } from "@/lib/types";

interface CourseTileProps {
  course: Course;
  index: number;
  variants?: {
    hidden: { opacity: number; y: number };
    show: { opacity: number; y: number };
  };
}

export function CourseTile({ course, index, variants }: CourseTileProps) {
  return (
    <BentoTile variants={variants} className="flex min-h-[180px] flex-col justify-between">
      <header className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10">
          <DynamicIcon name={course.icon_name} className="h-5 w-5 text-violet-400" />
        </div>
        <span className="text-xs font-medium text-zinc-500">{course.progress}%</span>
      </header>

      <section>
        <h2 className="text-base font-semibold text-zinc-100">{course.title}</h2>
        <div className="mt-4">
          <ProgressBar progress={course.progress} delay={0.3 + index * 0.1} />
        </div>
      </section>
    </BentoTile>
  );
}

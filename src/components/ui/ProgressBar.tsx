"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  progress: number;
  delay?: number;
}

export function ProgressBar({ progress, delay = 0.4 }: ProgressBarProps) {
  return (
    <div
      className="h-2 w-full overflow-hidden rounded-full bg-zinc-800/80"
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: progress / 100 }}
        style={{ transformOrigin: "left center" }}
        transition={{ duration: 1, ease: "easeOut", delay }}
      />
    </div>
  );
}

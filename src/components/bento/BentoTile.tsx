"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface BentoTileProps {
  children: ReactNode;
  className?: string;
  variants?: {
    hidden: { opacity: number; y: number };
    show: { opacity: number; y: number };
  };
}

const springTransition = {
  type: "spring" as const,
  stiffness: 300,
  damping: 20,
};

export function BentoTile({ children, className = "", variants }: BentoTileProps) {
  return (
    <motion.article
      variants={variants}
      whileHover={{ scale: 1.02 }}
      transition={springTransition}
      className={`group relative h-full overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-6 backdrop-blur-sm transition-[box-shadow,border-color] duration-300 hover:border-violet-500/40 hover:shadow-[0_0_40px_rgba(139,92,246,0.12)] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-300 group-hover:opacity-60"
        aria-hidden="true"
      >
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-fuchsia-600/15 blur-2xl" />
      </div>
      <div className="relative z-10">{children}</div>
    </motion.article>
  );
}

"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/ui/PageHeader";

const STATS = [
  { label: "Courses in progress", value: "4" },
  { label: "Hours learned", value: "38h" },
  { label: "Weekly goal", value: "72%" },
  { label: "Certificates", value: "2" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export function ProgressContent() {
  return (
    <section>
      <PageHeader
        title="Learning Progress"
        description="Track your milestones and weekly study goals."
      />
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {STATS.map((stat) => (
          <motion.article
            key={stat.label}
            variants={itemVariants}
            className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-6 backdrop-blur-sm"
          >
            <p className="text-sm text-zinc-500">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-zinc-50">{stat.value}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ActivityTile } from "@/components/bento/ActivityTile";
import { CourseTile } from "@/components/bento/CourseTile";
import { HeroTile } from "@/components/bento/HeroTile";
import type { Course } from "@/lib/types";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

interface BentoGridProps {
  courses: Course[];
}

export function BentoGrid({ courses }: BentoGridProps) {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-fr"
    >
      <div className="h-full lg:col-span-2 lg:row-span-2">
        <HeroTile variants={itemVariants} />
      </div>

      <div className="h-full lg:col-span-2 lg:row-span-2">
        <ActivityTile variants={itemVariants} />
      </div>

      {courses.map((course, index) => (
        <CourseTile
          key={course.id}
          course={course}
          index={index}
          variants={itemVariants}
        />
      ))}
    </motion.section>
  );
}

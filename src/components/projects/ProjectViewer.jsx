"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/data/projects";

export default function ProjectViewer({
  activeIndex,
  hoverIndex,
}) {
  const currentIndex =
    hoverIndex !== null ? hoverIndex : activeIndex;

  const project = projects[currentIndex];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={project.id}
          className="absolute inset-0"
          initial={{
            opacity: 0,
            scale: 1.05,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            scale: 0.98,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/15" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
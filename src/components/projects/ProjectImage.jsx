"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/data/projects";

export default function ProjectImage({
  activeIndex,
  hoverIndex,
}) {
  const currentIndex =
    hoverIndex !== null ? hoverIndex : activeIndex;

  const project = projects[currentIndex];

  return (
    <div
      className="
        pointer-events-none
        fixed
        z-10

        left-[6%]
        top-[14%]

        md:left-[8%]
        md:top-[12%]

        lg:left-[8%]
        lg:top-[10%]

        xl:left-[9%]
        xl:top-[8%]
      "
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={project.id}
          initial={{
            opacity: 0,
            scale: 0.92,
          }}
          animate={{
            opacity: 0.3,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            scale: 1.05,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            relative

            w-[180px]
            h-[180px]

            sm:w-[220px]
            sm:h-[220px]

            md:w-[260px]
            md:h-[260px]

            lg:w-[300px]
            lg:h-[300px]

            xl:w-[340px]
            xl:h-[340px]

            overflow-hidden
            rounded-full
          "
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            className="
                object-cover
                rounded-full
                grayscale
                opacity-30
                scale-110
            "
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
"use client";

import { motion } from "framer-motion";

const textVariants = {
  initial: {
    y: 0,
  },
  hover: {
    y: -120,
  },
};

export default function ProjectItem({
  project,
  isActive,
  onMouseEnter,
  onMouseLeave,
}) {
  return (
    <motion.button
      type="button"
      initial="initial"
      whileHover="hover"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="
        relative
        flex
        h-[120px]
        w-full
        items-center
        text-left
      "
    >
      {/* Active Dot */}
      <motion.span
        animate={{
          opacity: isActive ? 1 : 0,
          scale: isActive ? 1 : 0,
        }}
        transition={{
          duration: 0.25,
        }}
        className="
          absolute
          -left-8
          top-1/2
          h-2
          w-2
          -translate-y-1/2
          rounded-full
          bg-black
        "
      />

      {/* Text */}
      <div
        className="
          relative
          h-[120px]
          overflow-hidden
          
        "
      >
        <motion.div
          variants={textVariants}
          transition={{
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col"
        >
          <span
            className="
              flex
              h-[120px]
              items-center
              whitespace-nowrap
              font-bu4n
              text-[clamp(4rem,4.7vw,5.5rem)]
              leading-none
              tracking-[-0.05em]
            "
          >
            {project.title}
          </span>

          <span
            className="
              flex
            h-[120px]
            items-center
            whitespace-nowrap
            pr-[0.2em]
            font-bu4n
            text-[clamp(4rem,4.7vw,5.5rem)]
            leading-none
            tracking-[-0.05em]
            "
          >
            ({project.title})
          </span>
        </motion.div>
      </div>
    </motion.button>
  );
}
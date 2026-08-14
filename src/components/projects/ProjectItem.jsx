"use client";

import { motion } from "framer-motion";

const textVariants = {
  initial: {
    y: 0,
  },
  hover: {
    y: "-50%",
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
        w-full
        items-center
        text-left

        h-[3.5rem]
        md:h-[5rem]
        lg:h-[7.5rem]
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
          top-1/2
          -translate-y-1/2
          rounded-full
          bg-black

          -left-[0.75rem]
          h-[0.3rem]
          w-[0.3rem]

          md:-left-[1.25rem]
          md:h-[0.4rem]
          md:w-[0.4rem]

          lg:-left-[2rem]
          lg:h-[0.5rem]
          lg:w-[0.5rem]
        "
      />

      {/* Mobile + Tablet */}
      <span
        className="
          flex
          items-center
          whitespace-nowrap

          font-bu4n
          leading-none
          tracking-[-0.05em]

          text-[1.6rem]

          md:text-[3rem]

          lg:hidden
        "
      >
        {project.title}
      </span>

      {/* PC */}
      <div
        className="
          relative
          hidden
          h-[7.5rem]
          overflow-hidden

          lg:block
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
          {/* Default */}
          <span
            className="
              flex
              h-[7.5rem]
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

          {/* Hover */}
          <span
            className="
              flex
              h-[7.5rem]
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
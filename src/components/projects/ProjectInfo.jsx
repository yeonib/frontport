"use client";

import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/data/projects";

export default function ProjectInfo({
  activeIndex,
  hoverIndex,
}) {
  const currentIndex =
    hoverIndex !== null ? hoverIndex : activeIndex;

  const project = projects[currentIndex];

  return (
    <div
      className="
        fixed
        z-30

        left-[1rem]
        bottom-[1rem]

        md:left-[8%]
        md:bottom-[2rem]

        lg:left-[11%]
        lg:bottom-[3.5rem]
      "
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={project.id}
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: -20,
          }}
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            flex
            flex-col
            items-start

            gap-[0.6rem]

            md:gap-[0.75rem]

            lg:flex-row
            lg:gap-[1.25rem]

            xl:gap-[2rem]
          "
        >
          {/* LEFT */}
          <div
            className="
              w-full

              lg:min-w-[14.375rem]
              xl:min-w-[17.125rem]
            "
          >
            {/* Project Title */}
            <p
              className="
                font-ba4n
                leading-none
                tracking-[-0.05em]

                text-[1.35rem]

                md:text-[2rem]

                lg:text-[clamp(2rem,4vw,2.5rem)]
              "
            >
              {project.title}
            </p>

            {/* Period + Role */}
            <div
              className="
                font-ba4n
                leading-[1.4]
                tracking-[-0.03em]
                text-black/60

                mt-[0.75rem]
                space-y-[0.1rem]
                text-[0.8rem]

                md:mt-[1rem]
                md:space-y-[0.2rem]
                md:text-[1rem]

                lg:mt-[1.25rem]
                lg:space-y-[0.25rem]
                lg:text-[clamp(1rem,1.5vw,1.3rem)]
              "
            >
              <p>{project.period}</p>
              <p>{project.role}</p>
            </div>

            {/* Contribution */}
            <div
              className="
                mt-[1.1rem]

                md:mt-[1.4rem]

                lg:mt-[1.75rem]
              "
            >
              <p
                className="
                  font-ba4n
                  uppercase
                  tracking-[0.05em]
                  text-black/40

                  mb-[0.3rem]
                  text-[0.65rem]

                  md:mb-[0.4rem]
                  md:text-[0.75rem]

                  lg:mb-[0.5rem]
                  lg:text-[0.85rem]
                "
              >
                Contribution
              </p>

              <p
                className="
                  font-ba4n
                  tracking-[-0.03em]
                  text-black/60

                  text-[0.9rem]

                  md:text-[1.1rem]

                  lg:text-[clamp(1.2rem,2vw,1.5rem)]
                "
              >
                {project.contribution}
              </p>
            </div>
          </div>

          {/* TECH + TOOLS */}
          <div
            className="
              w-full

              lg:min-w-[14.375rem]
            "
          >
            <div
              className="
                flex

                gap-[1.5rem]

                md:gap-[2rem]

                lg:gap-[0.75rem]
              "
            >
              {/* Tech */}
              <div className="flex-1">
                <p
                  className="
                    font-ba4n
                    uppercase
                    tracking-[0.05em]
                    text-black/40

                    mb-[0.3rem]
                    text-[0.65rem]

                    md:mb-[0.4rem]
                    md:text-[0.75rem]

                    lg:mb-[0.5rem]
                    lg:text-[0.85rem]
                  "
                >
                  Tech
                </p>

                <div
                  className="
                    font-ba4n
                    tracking-[-0.01em]
                    text-black/60

                    space-y-[0.1rem]
                    text-[0.8rem]
                    leading-[1.3]

                    md:space-y-[0.2rem]
                    md:text-[1rem]

                    lg:space-y-[0.25rem]
                    lg:text-[clamp(1rem,1.5vw,1.2rem)]
                    lg:leading-[1.35]
                  "
                >
                  {project.tech.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </div>

              {/* Tools */}
              <div className="flex-1">
                <p
                  className="
                    font-ba4n
                    uppercase
                    tracking-[0.05em]
                    text-black/40

                    mb-[0.3rem]
                    text-[0.65rem]

                    md:mb-[0.4rem]
                    md:text-[0.75rem]

                    lg:mb-[0.5rem]
                    lg:text-[0.85rem]
                  "
                >
                  Tools
                </p>

                <div
                  className="
                    font-ba4n
                    tracking-[-0.01em]
                    text-black/60

                    space-y-[0.1rem]
                    text-[0.8rem]
                    leading-[1.3]

                    md:space-y-[0.2rem]
                    md:text-[1rem]

                    lg:space-y-[0.25rem]
                    lg:text-[clamp(1rem,1.5vw,1.2rem)]
                    lg:leading-[1.35]
                  "
                >
                  {project.tools.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
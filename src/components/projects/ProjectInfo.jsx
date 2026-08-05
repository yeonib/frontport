"use client";

import Image from "next/image";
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
        bottom-6
        md:bottom-8
        lg:bottom-14

        left-6
        md:left-[8%]
        lg:left-[11%]

        z-30
      "
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            flex
            flex-col
            lg:flex-row

            items-start

            gap-3
            lg:gap-5
            xl:gap-8
          "
        >
          {/* LEFT */}
          <div
            className="
              w-full
              lg:min-w-[230px]
              xl:min-w-[274px]
            "
          >
            <p
              className="
                font-ba4n
                text-[clamp(2rem,4vw,2.5rem)]
                leading-none
                tracking-[-0.05em]
              "
            >
              {project.title}
            </p>

            <div
              className="
                mt-5
                space-y-1

                font-ba4n
                text-[clamp(1rem,1.5vw,1.3rem)]
                leading-[1.5]
                tracking-[-0.03em]

                text-black/60
              "
            >
              <p>{project.period}</p>
              <p>{project.role}</p>
            </div>

            <div className="mt-7">
              <p
                className="
                  mb-2
                  font-ba4n
                  text-[0.85rem]
                  uppercase
                  tracking-[0.05em]
                  text-black/40
                "
              >
                Contribution
              </p>

              <p
                className="
                  font-ba4n
                  text-[clamp(1.2rem,2vw,1.5rem)]
                  tracking-[-0.03em]
                  text-black/60
                "
              >
                {project.contribution}
              </p>
            </div>
          </div>

          {/* CENTER */}
          <div
            className="
              w-full
              lg:min-w-[230px]
            "
          >
            <div className="flex gap-3">

              {/* Tech */}
              <div className="flex-1">
                <p
                  className="
                    mb-2
                    font-ba4n
                    text-[0.85rem]
                    uppercase
                    tracking-[0.05em]
                    text-black/40
                  "
                >
                  Tech
                </p>

                <div
                  className="
                    space-y-1
                    font-ba4n
                    text-[clamp(1rem,1.5vw,1.2rem)]
                    leading-[1.35]
                    tracking-[-0.01em]
                    text-black/60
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
                    mb-2
                    font-ba4n
                    text-[0.85rem]
                    uppercase
                    tracking-[0.05em]
                    text-black/40
                  "
                >
                  Tools
                </p>

                <div
                  className="
                    space-y-1
                    font-ba4n
                    text-[clamp(1rem,1.5vw,1.2rem)]
                    leading-[1.35]
                    tracking-[-0.01em]
                    text-black/60
                  "
                >
                  {project.tools.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* IMAGE */}
          {/* <div
            className="
              relative
              overflow-hidden
              rounded-sm
              shrink-0

              w-[160px]
              h-[210px]

              md:w-[190px]
              md:h-[250px]

              lg:w-[220px]
              lg:h-[290px]

              xl:w-[250px]
              xl:h-[330px]
            "
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              className="object-cover"
            />
          </div> */}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
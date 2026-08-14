"use client";

import { projects } from "@/data/projects";

import ProjectList from "./ProjectList";
import ProjectInfo from "./ProjectInfo";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

import { useEffect } from "react";

export default function ProjectsLayout({
  activeIndex,
  setActiveIndex,
  hoverIndex,
  setHoverIndex,
}) {
  const currentIndex =
    hoverIndex !== null ? hoverIndex : activeIndex;

  const project = projects[currentIndex];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    stiffness: 42,
    damping: 8,
    mass: 1.5,
  });

  const springY = useSpring(mouseY, {
    stiffness: 42,
    damping: 8,
    mass: 1.5,
  });

  // 원형 전체 움직임
  const rotateY = useTransform(
    springX,
    [-1, 1],
    [-14, 14]
  );

  const rotateX = useTransform(
    springY,
    [-1, 1],
    [14, -14]
  );

  const moveX = useTransform(
    springX,
    [-1, 1],
    [-12, 12]
  );

  const moveY = useTransform(
    springY,
    [-1, 1],
    [-12, 12]
  );

  // 이미지 내부 움직임
  const imageMoveX = useTransform(
    springX,
    [-1, 1],
    [-18, 18]
  );

  const imageMoveY = useTransform(
    springY,
    [-1, 1],
    [-18, 18]
  );

  const imageRotateX = useTransform(
    springY,
    [-1, 1],
    [4, -4]
  );

  const imageRotateY = useTransform(
    springX,
    [-1, 1],
    [-6, 6]
  );

  const imageScale = useTransform(
    springY,
    [-1, 1],
    [1.02, 1.08]
  );

  const squashX = useTransform(
    springX,
    [-1, 1],
    [0.98, 1.02]
  );

  const squashY = useTransform(
    springX,
    [-1, 1],
    [1.02, 0.98]
  );

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x =
        (e.clientX / window.innerWidth - 0.5) * 2;

      const y =
        (e.clientY / window.innerHeight - 0.5) * 2;

      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );
    };
  }, [mouseX, mouseY]);

  return (
    <section className="relative h-screen overflow-hidden">

      {/* Work + X + List */}
      <div
        className="
          absolute
          inset-0
          z-20

          flex
          items-center
          justify-end

          px-[1rem]

          -translate-y-[8rem]

          md:px-[2rem]
          md:translate-y-0

          lg:px-[5vw]
        "
      >
        <div
          className="
            flex
            w-full
            max-w-[93.75rem]
            items-center
            justify-end

            gap-[0.75rem]

            md:gap-[1.5rem]

            lg:gap-[3vw]
          "
        >
          {/* Work */}
          <div
            className="
              relative
              shrink-0
              pointer-events-none
            "
          >

            {/* Circle Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{
                  opacity: 0,
                  scale: 0.92,
                }}
                animate={{
                  opacity: 1,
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
                style={{
                  x: moveX,
                  y: moveY,
                  rotateX,
                  rotateY,
                  transformPerspective: 1200,
                  transformStyle: "preserve-3d",
                }}
                className="
                  absolute
                  left-0
                  top-0

                  -translate-x-[45%]
                  -translate-y-[65%]

                  md:-translate-x-[52%]
                  md:-translate-y-[64%]

                  lg:-translate-x-[60%]
                  lg:-translate-y-[66%]

                  2xl:-translate-x-[54%]
                  2xl:-translate-y-[73%]

                  -z-10
                  will-change-transform
                "
              >
                <motion.div
                  animate={{
                    borderRadius: [
                      "62% 38% 54% 46% / 45% 60% 40% 55%",
                      "38% 62% 35% 65% / 62% 38% 65% 35%",
                      "70% 30% 60% 40% / 35% 65% 45% 55%",
                      "45% 55% 35% 65% / 60% 40% 65% 35%",
                      "62% 38% 54% 46% / 45% 60% 40% 55%",
                    ],

                    rotate: [0, 4, -3, 2, 0],

                    scale: [
                      1,
                      1.02,
                      0.98,
                      1.03,
                      1,
                    ],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="
                    relative

                    w-[6.5rem]
                    h-[6.5rem]

                    md:w-[11rem]
                    md:h-[11rem]

                    lg:w-[19.375rem]
                    lg:h-[19.375rem]

                    2xl:w-[22.5rem]
                    2xl:h-[22.5rem]

                    overflow-hidden

                    bg-white/35
                    ring-1
                    ring-white/30

                    shadow-[0_0.625rem_2.5rem_rgba(255,255,255,0.18)]
                  "
                >
                  {/* Image Movement */}
                  <motion.div
                    className="absolute inset-0"
                    style={{
                      x: imageMoveX,
                      y: imageMoveY,
                      rotateX: imageRotateX,
                      rotateY: imageRotateY,
                      scale: imageScale,
                      transformPerspective: 1200,
                      scaleX: squashX,
                      scaleY: squashY,
                    }}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      priority
                      className="
                        object-cover
                        scale-[1.18]
                        saturate-125
                        contrast-110
                        brightness-100
                        will-change-transform
                      "
                      style={{
                        opacity: 0.55,
                      }}
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Work Text */}
            <h1
              className="
                relative
                z-10

                font-bu4n
                leading-[0.9]
                tracking-[-0.08em]

                text-[3rem]

                md:text-[5rem]

                lg:text-[clamp(7rem,10vw,10rem)]
              "
            >
              Work
            </h1>

          </div>

          {/* X */}
          <div
            className="
              shrink-0
              pointer-events-none
            "
          >
            <span
              className="
                font-bu4n

                text-[2rem]

                md:text-[3rem]

                lg:text-[5rem]
              "
            >
              ×
            </span>
          </div>

          {/* Project List */}
          <ProjectList
            projects={projects}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
            setHoverIndex={setHoverIndex}
          />

        </div>
      </div>

      {/* Project Information */}
      <ProjectInfo
        activeIndex={activeIndex}
        hoverIndex={hoverIndex}
      />

    </section>
  );
}
"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // 더 말랑한 움직임
  const springX = useSpring(mouseX, {
    stiffness: 55,
    damping: 12,
    mass: 1.2,
  });

  const springY = useSpring(mouseY, {
    stiffness: 55,
    damping: 12,
    mass: 1.2,
  });

  // 움직임 크게
  const moveX = useTransform(springX, [-1, 1], [-24, 24]);
  const moveY = useTransform(springY, [-1, 1], [-16, 16]);

  // 기울기
  const rotateY = useTransform(springX, [-1, 1], [-6, 6]);
  const rotateX = useTransform(springY, [-1, 1], [6, -6]);

  // 살짝 확대
  const scale = useTransform(springY, [-1, 1], [1, 1.03]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <main
      className="
        pt-18
        sm:pt-18
        md:pt-40
        lg:pt-50
      "
    >
      <section
        className="
          flex
          items-center
          justify-center

          min-h-[30vh]
          sm:min-h-[35vh]
          md:min-h-[35vh]
          lg:min-h-[50vh]
        "
      >
        <div
          className="
            flex
            w-full
            flex-col
            items-center

            px-4
            sm:px-5
            md:px-6
            lg:px-8
          "
        >
          {/* FN */}
          <span
            className="
              self-start
              font-ba4n
              font-medium
              text-[#000]

              mb-3
              text-sm

              sm:mb-4
              sm:text-base

              md:mb-5
              md:text-xl

              lg:mb-6
              lg:text-2xl
            "
          >
            FN
          </span>

          {/* Main Title */}
          <motion.h1
            style={{
              x: moveX,
              y: moveY,
              rotateX,
              rotateY,
              scale,
              transformPerspective: 1400,
              transformStyle: "preserve-3d",
            }}
            className="
              w-full
              whitespace-nowrap

              font-ba4n
              font-black
              text-[#000]

              text-center
              leading-[0.82]
              tracking-[-0.1em]

              text-[clamp(3rem,17vw,6rem)]

              sm:text-[clamp(4rem,17vw,8rem)]

              md:text-[clamp(6rem,18vw,12rem)]

              lg:text-[clamp(8rem,20vw,24rem)]

              will-change-transform
              select-none
            "
          >
            YEONHEE
          </motion.h1>
        </div>
      </section>
    </main>
  );
}
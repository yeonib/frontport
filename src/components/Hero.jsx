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

    return () =>
      window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <main className="pt-50">
      <section className="flex min-h-[50vh] items-center justify-center">
        <div className="flex flex-col items-center">

          {/* FN */}
          <span
            className="
              self-start
              mb-6
              font-ba4n
              text-2xl
              font-medium
              text-[#000]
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
              font-ba4n
              text-[#000]
              font-black
              leading-[0.82]
              tracking-[-0.1em]
              text-center
              text-[clamp(8rem,20vw,24rem)]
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
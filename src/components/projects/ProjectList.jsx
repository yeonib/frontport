"use client";

import { useEffect, useRef } from "react";
import ProjectItem from "./ProjectItem";

export default function ProjectList({
  projects,
  activeIndex,
  setActiveIndex,
  setHoverIndex,
}) {
  const wheelLock = useRef(false);
  const touchStartY = useRef(null);

  useEffect(() => {
    /* =========================
       PC - Mouse Wheel
    ========================= */
    const handleWheel = (e) => {
      e.preventDefault();

      if (wheelLock.current) return;

      wheelLock.current = true;

      setTimeout(() => {
        wheelLock.current = false;
      }, 100);

      if (e.deltaY > 0) {
        setActiveIndex((prev) =>
          Math.min(prev + 1, projects.length - 1)
        );
      } else {
        setActiveIndex((prev) =>
          Math.max(prev - 1, 0)
        );
      }
    };

    /* =========================
       Mobile / Tablet - Touch
    ========================= */
    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      if (touchStartY.current === null) return;

      const touchEndY = e.changedTouches[0].clientY;

      const distance =
        touchStartY.current - touchEndY;

      // 너무 작은 손가락 움직임은 무시
      const SWIPE_THRESHOLD = 40;

      if (Math.abs(distance) < SWIPE_THRESHOLD) {
        touchStartY.current = null;
        return;
      }

      /* 위로 Swipe → 다음 프로젝트 */
      if (distance > 0) {
        setActiveIndex((prev) =>
          Math.min(prev + 1, projects.length - 1)
        );
      }

      /* 아래로 Swipe → 이전 프로젝트 */
      if (distance < 0) {
        setActiveIndex((prev) =>
          Math.max(prev - 1, 0)
        );
      }

      touchStartY.current = null;
    };

    window.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    window.addEventListener(
      "touchstart",
      handleTouchStart,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "touchend",
      handleTouchEnd,
      {
        passive: true,
      }
    );

    return () => {
      window.removeEventListener(
        "wheel",
        handleWheel
      );

      window.removeEventListener(
        "touchstart",
        handleTouchStart
      );

      window.removeEventListener(
        "touchend",
        handleTouchEnd
      );
    };
  }, [projects.length, setActiveIndex]);

  return (
    <div
      className="
        relative
        h-[100vh]
        flex-shrink-0
        overflow-hidden

        w-[38vw]
        [--item-height:3.5rem]

        md:w-[34vw]
        md:[--item-height:5rem]

        lg:w-[30vw]
        lg:max-w-[43.75rem]
        lg:[--item-height:7.5rem]
      "
    >
      {/* Track */}
      <div
        className="
          absolute
          left-0
          top-1/2
          w-full

          transition-transform
          duration-700
          ease-[cubic-bezier(.22,1,.36,1)]
        "
        style={{
          transform: `
            translateY(
              calc(
                var(--item-height) / -2
                - ${activeIndex} * var(--item-height)
              )
            )
          `,
        }}
      >
        {projects.map((project, index) => (
          <ProjectItem
            key={project.id}
            project={project}
            isActive={index === activeIndex}
            onMouseEnter={() => setHoverIndex(index)}
            onMouseLeave={() => setHoverIndex(null)}
          />
        ))}
      </div>
    </div>
  );
}
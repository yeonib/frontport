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

  useEffect(() => {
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

    window.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      window.removeEventListener("wheel", handleWheel);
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
"use client";

import { useEffect, useRef } from "react";
import ProjectItem from "./ProjectItem";

const ITEM_HEIGHT = 120;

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
        w-[30vw]
        max-w-[700px]
        h-[100vh]
        overflow-hidden
        flex-shrink-0
      "
    >
      {/* Track */}
      <div
        className="absolute left-0 top-1/2 w-full transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
        style={{
          transform: `translateY(calc(-55px - ${
            activeIndex * ITEM_HEIGHT
          }px))`,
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
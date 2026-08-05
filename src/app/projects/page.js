"use client";

import { useEffect, useState } from "react";

import ProjectViewer from "@/components/projects/ProjectViewer";
import ProjectsLayout from "@/components/projects/ProjectsLayout";

export default function ProjectsPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <main className="relative h-screen overflow-hidden bg-[#F3EDFF]">
      <ProjectViewer
        activeIndex={activeIndex}
        hoverIndex={hoverIndex}
      />

      <ProjectsLayout
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
        hoverIndex={hoverIndex}
        setHoverIndex={setHoverIndex}
      />
    </main>
  );
}
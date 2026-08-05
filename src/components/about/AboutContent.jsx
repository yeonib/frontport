"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const skills = [
  { id: 1, src: "/images/icons/html.png", alt: "HTML" },
  { id: 2, src: "/images/icons/css.png", alt: "CSS" },
  { id: 3, src: "/images/icons/sass.png", alt: "SASS" },
  { id: 4, src: "/images/icons/javascript.png", alt: "JavaScript" },
  { id: 5, src: "/images/icons/jquery.png", alt: "jQuery" },
  { id: 6, src: "/images/icons/react.js.png", alt: "React.js" },
  { id: 7, src: "/images/icons/next.png", alt: "Next.js" },
  { id: 8, src: "/images/icons/git.png", alt: "Git" },
  { id: 9, src: "/images/icons/svn2.png", alt: "SVN" },
  { id: 10, src: "/images/icons/vscode.png", alt: "VS Code" },
  { id: 11, src: "/images/icons/eclip.png", alt: "Eclipse" },
  { id: 12, src: "/images/icons/figma.png", alt: "Figma" },
  { id: 13, src: "/images/icons/xd.png", alt: "Adobe XD" },
  { id: 14, src: "/images/icons/ps.png", alt: "Adobe Photoshop" },
  { id: 15, src: "/images/icons/ai.png", alt: "Adobe ai" },
  { id: 16, src: "/images/icons/responsive.png", alt: "반응형" },
  { id: 17, src: "/images/icons/standards.png", alt: "웹표준" },
  { id: 18, src: "/images/icons/w3cc.png", alt: "웹접근성" },
];

export default function AboutContent() {
  return (
    <>
    {/* Showreel */}
    <section className="mx-auto max-w-8xl px-8 py-6 md:py-8 lg:py-10">
        <div className="mx-auto w-full sm:w-[95%] md:w-[92%] lg:w-[88%] xl:w-[85%] max-w-[1320px]">
          <video className="aspect-video w-full object-cover" autoPlay muted loop playsInline preload="metadata">
            <source
              src="/videos/about-reel.mp4"
              type="video/mp4"
            />
          </video>
        </div>
    </section>

    {/* Introduction */}
    <section className="mx-auto max-w-8xl px-8 pb-30">
      <div className="flex items-start">

        {/* Left */}
        <div className="w-20 shrink-0 md:w-28 lg:w-36">
          <h2
            className="
              font-ba4n
              text-[0.8rem]
              md:text-[1rem]
              lg:text-[1.8rem]
              text-[#000]
            "
          >
            (Who I am)
          </h2>
        </div>

        {/* Right */}
        <div className="flex flex-1 justify-center">

          <p
            className="
              w-full
              max-w-[980px]
              text-center
              font-ba4n
              font-light
              text-[#000]

              text-[1.4rem]
              md:text-[2.8rem]
              lg:text-[5rem]

              leading-[1.15]
              tracking-[-0.02em]
            "
          >
            <span className="font-medium">
              사용자 경험
            </span>
            을 중심으로 웹을 설계하고 구현하며,

            <span className="font-medium">
              {" "}시맨틱 마크업과 웹 접근성
            </span>
            을 기반으로

            <span className="font-medium">
              {" "}완성도 높은 인터페이스
            </span>
            를 만듭니다.
          </p>

        </div>

      </div>
    </section>
    {/* Skills */}
    <section className="mx-auto max-w-8xl px-8">

      <div className="flex flex-col gap-20 lg:flex-row lg:justify-start">

        {/* Left */}
        <div className="max-w-[450px]">

          <p
            className="font-ba4n
              text-[#000]
              leading-[1.45]
              tracking-[-0.02em]
              text-[1.2rem]
              md:text-[1.5rem]
              lg:text-[1.9rem]
            "
          >
            I build user-focused interfaces through semantic
            markup, accessibility, and responsive design.
            Using modern front-end technologies and
            collaboration tools, I create maintainable and
            scalable web experiences.
          </p>

        </div>

        {/* Right */}
        <div className="flex flex-col gap-10 lg:w-[520px]">

          {/* Core */}
          <div>

            <h3
              className="
                mb-4
                font-ba4n
                text-[0.85rem]
                uppercase
                tracking-[0.03em]
                text-neutral-400
              "
            >
              Core
            </h3>

            <div
              className="
                font-ba4n
                leading-[1.7]
                tracking-[-0.02em]

                text-[1.15rem]
                md:text-[1.3rem]
              "
            >
              Semantic HTML<br />
              Web Standards<br />
              Web Accessibility<br />
              Responsive Web<br />
              Cross-browser Compatibility
            </div>

          </div>

          {/* Skills */}
          <div>

            <h3
              className="
                mb-4
                font-ba4n
                text-[0.85rem]
                uppercase
                tracking-[0.03em]
                text-neutral-400
              "
            >
              Skills
            </h3>

            <div
              className="
                font-ba4n
                leading-[1.7]
                tracking-[-0.02em]

                text-[1.15rem]
                md:text-[1.3rem]
              "
            >
              HTML · CSS · SASS<br />
              JavaScript · jQuery<br />
              React.js · Next.js<br />
              Git · SVN<br />
              VS Code · Eclipse<br />
              Figma · Adobe XD
            </div>

          </div>

        </div>

      </div>

    </section>
    {/* Skill Icons */}
    <section className="mx-auto max-w-8xl px-8 py-28">

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-16 gap-y-20 place-items-center">
        {skills.map((skill) => (
          <div key={skill.id}>
            <Image
              src={skill.src}
              alt={skill.alt}
              width={90}
              height={90}
              className="h-auto w-auto object-contain"
            />
          </div>
        ))}
      </div>

    </section>
    </>
  );
}
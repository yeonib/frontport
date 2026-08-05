"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const questions = [
  {
    id: 1,
    title: "이 포트폴리오는 어떻게 만들었나요?",
    answer: `Next.js를 기반으로 개발했으며, React의 컴포넌트 구조를 활용해 유지보수가 쉽도록 설계했습니다. 
    스타일은 Tailwind CSS를 사용해 구현했고, 
    Framer Motion으로 부드러운 인터랙션과 페이지 전환 효과를 적용했습니다.

데이터는 Supabase를 활용해 프로젝트와 Q&A를 관리하며, GitHub와 Vercel을 통해 버전 관리와 배포를 진행했습니다.`,
  },
  {
    id: 2,
    title: "앞으로의 목표는 무엇인가요?",
    answer: `웹 퍼블리셔로 시작해 사용자 경험을 깊이 이해하고, 프론트엔드 개발 역량까지 함께 성장하는 것이 목표입니다.

웹 표준과 접근성을 기반으로 안정적인 인터페이스를 만드는 것은 물론, 더욱 깊이 학습하며 다양한 프로젝트를 경험하고 싶습니다.
앞으로도 새로운 기술을 꾸준히 배우고, 사용자에게 더 나은 경험을 제공할 수 있는 서비스를 만드는 개발자로 성장해 나가겠습니다.`,
  },
];

export default function QuestionList() {
  const [active, setActive] = useState(null);

  const handleQuestionClick = (item) => {
    setActive(active?.id === item.id ? null : item);
  };

  return (
    <section
      className="
        w-full
      "
    >
      <div className="w-full">

        {questions.map((item) => {
          const isOpen = active?.id === item.id;

          return (
            <div
              key={item.id}
              className="
                border-b
                border-neutral-200
              "
            >

              <button
                onClick={() => handleQuestionClick(item)}
                className="
                  flex
                  w-full
                  items-center
                  justify-between

                  py-4

                  text-left
                "
              >

                {/* Question */}
                <div>

                  <p
                    className="
                      mb-1

                      font-ba4n

                      text-[0.65rem]
                      md:text-xs

                      text-neutral-400
                    "
                  >
                    {String(item.id).padStart(2, "0")}
                  </p>


                  <h2
                    className={`
                      font-ba4n

                      text-[1rem]
                      md:text-[1.15rem]
                      lg:text-[1.25rem]

                      leading-[1.3]

                      tracking-[-0.03em]

                      transition-colors
                      duration-300

                      ${
                        isOpen
                          ? "text-black"
                          : "text-neutral-500 hover:text-black"
                      }
                    `}
                  >
                    {item.title}
                  </h2>

                </div>


                {/* Arrow */}
                <motion.div
                  animate={{
                    rotate: isOpen ? 180 : 0,
                  }}
                  transition={{
                    duration: 0.25,
                    ease: "easeInOut",
                  }}
                  className="
                    flex

                    h-5
                    w-5

                    items-center
                    justify-center

                    text-black
                  "
                >
                  <ChevronDown
                    size={15}
                    strokeWidth={1.8}
                  />
                </motion.div>


              </button>


              {/* Answer */}

              <AnimatePresence initial={false}>

                {isOpen && (

                  <motion.div
                    initial={{
                      height: 0,
                      opacity: 0,
                    }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.35,
                      ease: [0.25, 0.1, 0.25, 1],
                    }}
                    className="
                      overflow-hidden
                    "
                  >

                    <motion.div
                      initial={{
                        y: -5,
                      }}
                      animate={{
                        y: 0,
                      }}
                      exit={{
                        y: -5,
                      }}
                      transition={{
                        duration: 0.25,
                      }}
                      className="
                        pb-5
                        pr-8
                      "
                    >

                      <p
                        className="
                          whitespace-pre-line

                          font-ba4n

                          text-[0.9rem]
                          md:text-[1rem]
                          lg:text-[1.05rem]

                          leading-[1.75]

                          text-neutral-600
                        "
                      >
                        {item.answer}
                      </p>


                    </motion.div>

                  </motion.div>

                )}

              </AnimatePresence>

            </div>
          );
        })}

      </div>
    </section>
  );
}
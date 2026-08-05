"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const questions = [
  {
    id: 1,
    title: "어떤 웹 퍼블리셔인가요?",
    answer: `사용자 경험을 중심으로 시맨틱 마크업과 웹 접근성을
고려하며 디자인을 구현합니다.

React와 Next.js를 함께 학습하며
인터랙션과 데이터 흐름까지 이해하는
퍼블리셔를 목표로 하고 있습니다.`,
  },
  {
    id: 2,
    title: "프론트엔드 개발에도 관심이 있나요?",
    answer: `네.

현재는 React와 Next.js를 활용하여
프론트엔드 역량을 함께 키우고 있습니다.

UI 구현을 넘어 API와 데이터 흐름까지
이해하는 개발자가 되는 것이 목표입니다.`,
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
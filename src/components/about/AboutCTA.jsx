"use client";

import Link from "next/link";

export default function AboutCTA() {
  return (
    <section
      className="
        mx-auto
        max-w-8xl

        px-4
        py-12

        md:px-6
        md:py-16

        lg:px-8
        lg:py-20
      "
    >
      <div className="flex flex-col items-center">

        {/* Small Text */}
        <p
          className="
            mb-3
            font-ba4n
            text-[0.85rem]
            tracking-[0.08em]
            text-neutral-500

            md:mb-4
            md:text-[0.9rem]

            lg:mb-5
            lg:text-[1rem]
          "
        >
          Explore My Work
        </p>

        {/* Button */}
        <Link
          href="/projects"
          className="
            group
            inline-flex
            items-center
            justify-center

            rounded-full
            border
            border-black

            h-[3rem]
            w-full
            max-w-[15rem]
            px-6

            md:h-[3.5rem]
            md:max-w-[18rem]
            md:px-12

            lg:h-[4rem]
            lg:max-w-[22rem]
            lg:px-16
          "
        >
          {/* Mobile */}
          <span
            className="
              flex
              items-center
              whitespace-nowrap
              font-ba4n
              text-[1.2rem]
              leading-none

              md:hidden
            "
          >
            View Projects&nbsp;
            <span className="font-bu4n">→</span>
          </span>

          {/* Tablet + PC */}
          <span
            className="
              relative
              hidden
              overflow-hidden

              md:block

              h-[1.8rem]
              lg:h-[2rem]
            "
          >
            {/* Default */}
            <span
              className="
                flex
                h-full
                items-center
                whitespace-nowrap

                font-ba4n
                text-[1.8rem]
                leading-none

                lg:text-[2rem]

                transition-transform
                duration-500
                ease-[cubic-bezier(.22,1,.36,1)]

                group-hover:-translate-y-full
              "
            >
              View Projects&nbsp;
              <span className="font-bu4n">→</span>
            </span>

            {/* Hover */}
            <span
              className="
                absolute
                left-0
                top-full

                flex
                h-full
                w-full
                items-center

                whitespace-nowrap
                font-bu4n
                text-[1.8rem]
                leading-none

                lg:text-[2rem]

                transition-transform
                duration-500
                ease-[cubic-bezier(.22,1,.36,1)]

                group-hover:-translate-y-full
              "
            >
              View Projects&nbsp;→
            </span>
          </span>
        </Link>

      </div>
    </section>
  );
}
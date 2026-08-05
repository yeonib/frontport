"use client";

import Link from "next/link";

export default function AboutCTA() {
  return (
    <section className="mx-auto max-w-8xl px-8 py-20">

      <div className="flex flex-col items-center">

        {/* Small Text */}
        <p className="mb-7 font-ba4n text-[1rem] tracking-[0.08em] text-neutral-500">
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
            overflow-hidden
            rounded-full
            border
            border-black
            px-8
            md:px-12
            lg:px-16

            h-[3rem]
            md:h-[3.5rem]
            lg:h-[4rem]

            min-w-[15rem]
            md:min-w-[18rem]
            lg:min-w-[22rem]
        "
        >
    <span
        className="
        relative
        inline-block
        overflow-hidden
        leading-none
        "
    >
    {/* Default */}
    <span
    className="
        block
        whitespace-nowrap
        font-ba4n
        text-[1.3rem]
        md:text-[1.8rem]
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
        block
        w-full
        whitespace-nowrap
        font-bu4n
        text-[1.3rem]
        md:text-[1.8rem]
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
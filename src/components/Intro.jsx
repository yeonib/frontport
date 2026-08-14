import Link from "next/link";

export default function Intro() {
  return (
    <section
      className="
        mx-auto
        flex
        w-full
        max-w-[1700px]
        flex-col

        px-4
        pt-0
        pb-12

        md:px-8
        md:pb-16

        lg:px-12
        lg:pb-20
      "
    >
      {/* Semantic */}
      <div
        className="
          flex
          flex-wrap
          items-end
          justify-center

          gap-x-2
          gap-y-1

          md:gap-x-3
          md:gap-y-2

          lg:gap-x-4
        "
      >
        <span
          className="
            font-ba2n
            leading-none

            text-[clamp(2.2rem,10vw,4rem)]

            md:text-[clamp(3.5rem,7vw,5.5rem)]

            lg:text-[clamp(3rem,7vw,7rem)]
          "
        >
          (Semantic)
        </span>

        <span
          className="
            font-bu4n
            leading-[0.9]

            text-[clamp(2.8rem,12vw,4.8rem)]

            md:text-[clamp(4rem,8vw,6rem)]

            lg:text-[clamp(4rem,8vw,8rem)]
          "
        >
          Markup
        </span>
      </div>

      {/* Responsive */}
      <div
        className="
          mt-3
          flex
          flex-wrap
          items-center
          justify-center

          gap-2

          md:mt-4
          md:gap-3

          lg:mt-5
          lg:gap-5
        "
      >
        <span
          className="
            border-b
            border-black
            font-bu4n
            leading-[0.9]

            text-[clamp(2.8rem,12vw,4.8rem)]

            md:text-[clamp(4rem,8vw,6rem)]

            lg:border-b-2
            lg:text-[clamp(4rem,8vw,8rem)]
          "
        >
          Responsive
        </span>

        <video
          src="/videos/daliyphoto.mp4"
          className="
            h-[48px]
            w-[48px]
            shrink-0
            object-cover

            md:h-[80px]
            md:w-[80px]

            lg:h-[120px]
            lg:w-[120px]
          "
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />

        <span
          className="
            font-bu4n
            leading-[0.9]

            text-[clamp(2.8rem,12vw,4.8rem)]

            md:text-[clamp(4rem,8vw,6rem)]

            lg:text-[clamp(4rem,8vw,8rem)]
          "
        >
          Layout
        </span>
      </div>

      {/* Accessible */}
      <div
        className="
          mt-3
          flex
          flex-wrap
          items-center
          justify-center

          gap-2

          md:mt-4
          md:gap-3

          lg:mt-5
          lg:gap-5
        "
      >
        <span
          className="
            font-bu4n
            leading-[0.9]

            text-[clamp(2.8rem,12vw,4.8rem)]

            md:text-[clamp(4rem,8vw,6rem)]

            lg:text-[clamp(4rem,8vw,8rem)]
          "
        >
          Accessible
        </span>

        <video
          src="/videos/daliyphoto2.mp4"
          className="
            h-[48px]
            w-[70px]
            shrink-0
            object-cover

            md:h-[80px]
            md:w-[115px]

            lg:h-[120px]
            lg:w-[170px]
          "
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />

        <span
          className="
            border-b
            border-black
            font-bu4n
            leading-[0.9]

            text-[clamp(2.8rem,12vw,4.8rem)]

            md:text-[clamp(4rem,8vw,6rem)]

            lg:border-b-2
            lg:text-[clamp(4rem,8vw,8rem)]
          "
        >
          UI
        </span>
      </div>

      {/* Performance */}
      <div
        className="
          mt-3
          flex
          justify-center

          md:mt-4

          lg:mt-5
        "
      >
        <span
          className="
            border-b
            border-black
            font-bu4n
            leading-[0.9]

            text-[clamp(2.8rem,12vw,4.8rem)]

            md:text-[clamp(4rem,8vw,6rem)]

            lg:border-b-2
            lg:text-[clamp(4rem,8vw,8rem)]
          "
        >
          Performance
        </span>
      </div>

      {/* More */}
      <div
        className="
          mt-12
          flex
          justify-center

          md:mt-16

          lg:mt-20
        "
      >
        <div
          className="
            flex
            w-full
            max-w-[800px]
            justify-end
          "
        >
          <Link
            href="/about"
            className="
              group
              inline-flex
              items-center
              font-ba4n

              text-[1.1rem]

              md:text-[1.4rem]

              lg:text-[clamp(1.75rem,1.5vw,2.5rem)]
            "
          >
            {/* Text */}
            <span
              className="
                relative
                inline-flex
                overflow-hidden
                px-[4px]
                py-[4px]
                leading-[1.1]
              "
            >
              {/* Hover Background */}
              <span
                className="
                  absolute
                  inset-0
                  -translate-x-full
                  bg-[#e9dcff]
                  transition-transform
                  duration-500
                  ease-out
                  group-hover:translate-x-0
                "
              />

              {/* Text */}
              <span className="relative z-10 whitespace-nowrap">
                More{" "}
                <span className="mx-1">
                  (About)
                </span>{" "}
                Us
              </span>
            </span>

            {/* Arrow */}
            <span
              className="
                ml-2
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
"use client";

const heroBaseClass = `
  text-[#000]
  select-none
  leading-[0.82]
  tracking-[-0.1em]

  text-5xl
  sm:text-6xl
  md:text-7xl
  lg:text-[8rem]
  xl:text-[10rem]
  2xl:text-[12rem]
`;

export default function ContactHero() {
  return (
    <section
      className="
        relative
        overflow-visible

        pt-32

        min-h-[32vh]
        md:min-h-[36vh]
        lg:min-h-[40vh]
      "
    >
      <div
        className="
          mx-auto
          max-w-8xl

          px-6
          md:px-8
        "
      >
        {/* Hero */}
        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-12

            gap-8

            items-end
          "
        >

          {/* Left */}
          <div
            className="
              lg:col-span-7

              flex
              items-end

              gap-5
              lg:gap-8
            "
          >

            <h1
              className={`
                ${heroBaseClass}
                font-ba4n
              `}
            >
              ASK
            </h1>


            <h1
              className={`
                ${heroBaseClass}
                font-bu4n
              `}
            >
              ME .
            </h1>

          </div>


          {/* Right */}
          <div
            className="
              lg:col-span-5

              max-w-md

              justify-self-start
              lg:justify-self-end

              self-end

              text-left
              lg:text-right
            "
          >

            <p
              className="
                font-ba4n

                text-base
                md:text-lg
                lg:text-xl

                leading-[1.45]
                tracking-[-0.02em]

                text-[#000]
              "
            >
              Have a question about
              <br />
              my work, frontend,
              <br />
              publishing or collaboration?
            </p>

          </div>


        </div>
      </div>
    </section>
  );
}
import Image from "next/image";
import Link from "next/link";

export default function Intro() {
  return (
    <section className="mx-auto flex w-full max-w-[1700px] flex-col px-5 pt-0 pb-20 sm:px-8 lg:px-12">

      {/* Semantic */}
      <div className="flex flex-wrap items-end justify-center gap-x-4 gap-y-2">
        <span className="font-ba2n text-[clamp(3rem,7vw,7rem)] leading-none">
          (Semantic)
        </span>

        <span className="font-bu4n text-[clamp(4rem,8vw,8rem)] leading-[0.9]">
          Markup
        </span>
      </div>

      {/* Responsive */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-4 lg:gap-5">

        <span className="border-b-2 border-black font-bu4n text-[clamp(4rem,8vw,8rem)] leading-[0.9]">
          Responsive
        </span>
      <video
        src="/videos/daliyphoto.mp4"
        className="h-[70px] w-[70px] object-cover sm:h-[90px] sm:w-[90px] lg:h-[120px] lg:w-[120px]"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

        <span className="font-bu4n text-[clamp(4rem,8vw,8rem)] leading-[0.9]">
          Layout
        </span>

      </div>

      {/* Accessible */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-4 lg:gap-5">

        <span className="font-bu4n text-[clamp(4rem,8vw,8rem)] leading-[0.9]">
          Accessible
        </span>

        <video
          src="/videos/daliyphoto2.mp4"
          className="h-[75px] w-[105px] object-cover sm:h-[95px] sm:w-[140px] lg:h-[120px] lg:w-[170px]"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />

        <span className="border-b-2 border-black font-bu4n text-[clamp(4rem,8vw,8rem)] leading-[0.9]">
          UI
        </span>

      </div>

      {/* Performance */}
      <div className="mt-5 flex justify-center">

        <span className="border-b-2 border-black font-bu4n text-[clamp(4rem,8vw,8rem)] leading-[0.9]">
          Performance
        </span>

      </div>

    {/* More */}
    <div className="mt-20 flex justify-center">
        <div className="flex w-full max-w-[800px] justify-end">

            <Link
            href="/about"
            className="group inline-flex items-center font-ba4n text-[clamp(1.75rem,1.5vw,2.5rem)]"
            >
            {/* Text */}
            <span className="relative inline-flex overflow-hidden px-[4px] py-[4px] leading-[1.1]">

                {/* Hover Background */}
                <span className="absolute inset-0 -translate-x-full bg-[#e9dcff] transition-transform duration-500 ease-out group-hover:translate-x-0" />

                {/* Text */}
                <span className="relative z-10">
                More{" "}
                <span className="mx-1">(About)</span>
                {" "}Us
                </span>

            </span>

            {/* Arrow */}
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                →
            </span>
            </Link>

        </div>
    </div>

    </section>
  );
}
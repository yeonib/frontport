import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full pt-6 md:pt-8 lg:pt-10 xl:pt-12 pb-10">
      <div className="mx-auto max-w-[1800px] px-[clamp(24px,3vw,56px)]">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_minmax(0,1fr)] gap-y-20 lg:gap-x-12">
          {/* LEFT */}
          <div>
            <p className="mb-3 font-ba4n text-[16px] uppercase leading-[1.2] tracking-[0.08em] text-neutral-500">
              ALWAYS
              <br />
              LEARNING
            </p>
            <Image
              src="/images/footer_img.png"
              alt="Footer"
              width={380}
              height={500}
              className="w-full max-w-[380px] object-cover"
            />
          </div>

          {/* RIGHT */}
          <div className="flex items-end justify-end">
            <div className="grid grid-cols-1 md:grid-cols-[500px_260px] gap-y-20">
              {/* ABOUT */}
              <div className="max-w-[500px]">
                <p className="mb-4 font-ba4n text-[clamp(1.25rem,1.3vw,1.6rem)]">
                  (About)
                </p>
                <h3 className="font-ba4n text-[clamp(1.25rem,1.3vw,1.6rem)] leading-[1.6]">
                  Web Publisher
                </h3>
                <p className="mt-6 font-ba4n text-[clamp(1.25rem,1.3vw,1.6rem)] leading-[1.7]">
                  Building responsive web
                  <br />
                  experiences with modern
                  <br />
                  technologies.
                </p>
                <p className="mt-6 font-ba4n text-[clamp(1.25rem,1.3vw,1.6rem)]">
                  Thanks for visiting.
                </p>
                <p className="mt-6 text-sm text-neutral-500">
                  © 2026 YEONHEE
                </p>
              </div>

              {/* CONTACT */}
              <div> 
                <p className="mb-4 font-ba4n text-[clamp(1.25rem,1.3vw,1.6rem)]">
                  (Contact)
                </p>
                <div className="space-y-12 font-ba4n">
                  <div className="mb-4">
                    <p className="text-[clamp(1.25rem,1.3vw,1.6rem)] text-neutral-500">
                      Email
                    </p>

                    <a
                      href="mailto:oilosos@naver.com"
                      className="text-[clamp(1.25rem,1.3vw,1.6rem)] transition-opacity hover:opacity-60"
                    >
                      oilosos@naver.com
                    </a>
                  </div>

                  <div className="mb-4">
                    <p className="text-[clamp(1.25rem,1.3vw,1.6rem)] text-neutral-500">
                      GitHub
                    </p>

                    <a
                      href="https://github.com/yeonib/frontport.git"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[clamp(1.25rem,1.3vw,1.6rem)] transition-opacity hover:opacity-60"
                    >
                      https://github.com/yeonib/frontport.git
                    </a>
                  </div>

                  <div className="mb-4">
                    <p className="text-[clamp(1.25rem,1.3vw,1.6rem)] text-neutral-500">
                      Location
                    </p>

                    <p className="text-[clamp(1.25rem,1.3vw,1.6rem)]">
                      Seoul, Korea
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
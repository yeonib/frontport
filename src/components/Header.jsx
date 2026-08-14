import Link from "next/link";

const textClass = `
  font-ba4n
  text-[#000]
  font-medium
  tracking-tight
  whitespace-nowrap

  text-[clamp(0.72rem,3.4vw,2rem)]

  lg:text-[clamp(1.5rem,1.2rem+0.5vw,2rem)]
`;

const numberClass = `
  font-ba4n
  text-[#000]
  font-medium
  leading-none
  tracking-[0.06em]
  whitespace-nowrap

  text-[clamp(0.42rem,1.6vw,0.75rem)]
  mt-[clamp(3px,0.6vw,8px)]
`;

const menus = [
  {
    number: "1",
    title: "About,",
    href: "/about",
  },
  {
    number: "2",
    title: "Projects",
    href: "/projects",
  },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 z-[9999] w-full">
      <div
        className="
          mx-auto
          flex
          w-full
          max-w-8xl
          items-center
          justify-between

          h-[clamp(70px,12vw,120px)]
          px-[clamp(12px,3vw,32px)]

          lg:h-30
          lg:px-8
        "
      >
        {/* Logo */}
        <h1 className="shrink-0">
          <Link href="/" className={textClass}>
            ByoEni
          </Link>
        </h1>

        {/* Navigation */}
        <nav className="min-w-0">
          <ul
            className="
              flex
              items-center
              justify-center
              gap-[clamp(0px,0.3vw,4px)]
            "
          >
            {menus.map((menu) => (
              <li key={menu.href} className="shrink-0">
                <Link
                  href={menu.href}
                  className="flex items-start whitespace-nowrap"
                >
                  <span className={numberClass}>
                    ({menu.number})
                  </span>

                  <span className={textClass}>
                    {menu.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <Link
          href="/contact"
          className={`
            ${textClass}

            relative
            inline-block
            shrink-0

            after:absolute
            after:left-0
            after:bottom-[0.12em]
            after:h-[1px]
            after:w-full
            after:bg-black
            after:origin-left
            after:scale-x-0
            after:transition-transform
            after:duration-700
            after:ease-[cubic-bezier(.22,1,.36,1)]
            hover:after:scale-x-100
          `}
        >
          Contact
        </Link>
      </div>
    </header>
  );
}
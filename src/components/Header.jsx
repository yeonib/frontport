import Link from "next/link";

const textClass =
  "font-ba4n text-[#000] text-[clamp(1.5rem,1.2rem+0.5vw,2rem)] font-medium tracking-tight";

const numberClass =
  "font-ba4n text-[#000] text-[0.75rem] mt-[8px] font-medium leading-none tracking-[0.06em]";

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
      <div className="mx-auto flex h-30 max-w-8xl items-center justify-between px-8">

        {/* Logo */}
        <h1>
          <Link href="/" className={textClass}>
            ByoEni
          </Link>
        </h1>

        {/* Navigation */}
        <nav>
          <ul className="flex items-center gap-1">
            {menus.map((menu) => (
              <li key={menu.href}>
                <Link
                  href={menu.href}
                  className="flex items-start"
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
"use client";

const menuItems = [
  { name: "About", href: "#about" },
  { name: "Research Tools", href: "#tools" },
  { name: "Projects", href: "#projects" },
  { name: "Research Journey", href: "#journey" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-8 lg:px-20 py-5">
        <nav className="flex items-center justify-between rounded-full bg-white/70 backdrop-blur-xl border border-gray-200 shadow-lg px-8 py-4">

          <a
            href="#home"
            className="text-2xl font-extrabold tracking-wide text-black"
          >
            SUGANTH G
          </a>

          <ul className="hidden md:flex items-center gap-10 text-[16px] font-medium text-gray-700">

            {menuItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="hover:text-green-600 transition"
                >
                  {item.name}
                </a>
              </li>
            ))}

          </ul>

          <a
            href="#contact"
            className="hidden md:block bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-full font-semibold"
          >
            Hire Me
          </a>

        </nav>
      </div>
    </header>
  );
}
import { useEffect, useState } from "react";
import Logo from "./Logo";

const navLinks = [
  { href: "#home", label: "الرئيسية" },
  { href: "#services", label: "خدماتنا" },
  { href: "#portfolio", label: "أعمالنا" },
  { href: "#about", label: "من نحن" },
  { href: "#contact", label: "تواصل معنا" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      // Update active link based on scroll position
      const sections = navLinks.map((l) => l.href);
      for (const id of sections) {
        const el = document.querySelector(id);
        if (el) {
          const rect = (el as HTMLElement).getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActive(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-sky-950/95 backdrop-blur-md shadow-2xl shadow-sky-900/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center group">
            <Logo />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`relative px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                  active === l.href
                    ? "text-yellow-400"
                    : "text-white/90 hover:text-yellow-300"
                }`}
              >
                {l.label}
                {active === l.href && (
                  <span className="absolute bottom-0 right-1/2 translate-x-1/2 w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
                )}
              </a>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+201020362371"
              className="hidden md:inline-flex items-center gap-2 bg-gradient-to-l from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-sky-950 font-bold px-5 py-2.5 rounded-full transition-all duration-300 shadow-lg shadow-yellow-500/30 hover:shadow-yellow-400/50 hover:scale-105"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24c1.12.37 2.33.57 3.54.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.21.2 2.42.57 3.54a1 1 0 0 1-.24 1.05l-2.21 2.2z" />
              </svg>
              اتصل بنا
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="القائمة"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden pb-6 animate-fade-in-up">
            <nav className="flex flex-col gap-1 bg-white/5 backdrop-blur-md rounded-2xl p-3 border border-white/10">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 rounded-xl font-semibold transition-colors ${
                    active === l.href
                      ? "bg-yellow-400 text-sky-950"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="tel:+201020362371"
                className="mt-2 bg-gradient-to-l from-yellow-400 to-yellow-500 text-sky-950 font-bold px-4 py-3 rounded-xl text-center"
              >
                اتصل بنا الآن
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

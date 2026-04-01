import clsx from "clsx";
import { useEffect, useState } from "react";
import { useTheme } from "../../lib/theme";
import { ThemeToggle } from "../ui/ThemeToggle";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={clsx("fixed top-0 right-0 left-0 z-50 border-transparent border-b transition-all duration-300", {
          "border-border bg-bg/50 backdrop-blur-xl": scrolled && !menuOpen,
          "bg-transparent": !scrolled || menuOpen,
        })}
      >
        <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4">
          <a href="/" className="px-2 py-2 font-mono font-semibold text-sm text-text uppercase tracking-widest">
            Make Toast
          </a>

          {/* Desktop nav + toggle */}
          <div className="hidden items-center sm:flex sm:gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-2 py-2 font-mono text-text-secondary text-xs uppercase tracking-widest transition-colors hover:text-text"
              >
                {link.label}
              </a>
            ))}
            <ThemeToggle theme={theme} toggle={toggle} className="-translate-y-px" />
          </div>

          {/* Mobile: toggle + hamburger */}
          <div className="flex items-center gap-4 sm:hidden">
            <ThemeToggle theme={theme} toggle={toggle} />
            <button className="flex flex-col gap-1.5 py-4" onClick={() => setMenuOpen(!menuOpen)}>
              <span
                className={`block h-px w-5 bg-text transition-all ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`block h-px w-5 bg-text transition-all ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu — rendered outside nav to avoid backdrop-filter containing block */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-bg/50 backdrop-blur-xl sm:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-sm text-text-secondary uppercase tracking-widest transition-colors hover:text-text"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

import { useEffect, useState } from "react";
import { nav, profile } from "../data.js";
import { CodeIcon, DownloadIcon, MenuIcon, CloseIcon } from "./Icons.jsx";

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md transition-colors duration-300 ${
        scrolled ? "border-b border-muted/10 bg-bg/90" : "border-b border-transparent bg-bg/60"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#home" className="flex items-center gap-2.5 font-semibold text-ink">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-card text-accent">
            <CodeIcon width={18} height={18} />
          </span>
          Indira
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`nav-link ${active === n.id ? "active" : ""}`}
                aria-current={active === n.id ? "page" : undefined}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href={profile.resume} download className="btn-primary hidden !py-2 md:inline-flex">
            <DownloadIcon width={16} height={16} />
            Resume
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-lg border border-muted/20 text-ink md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-muted/10 bg-bg px-5 pb-5 md:hidden">
          <ul className="py-2">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className={`block py-3 text-base ${active === n.id ? "text-accent" : "text-muted"}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={profile.resume} download className="btn-primary w-full">
            <DownloadIcon width={16} height={16} />
            Resume
          </a>
        </div>
      )}
    </header>
  );
}

import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import ThemeToggle from "../ui/ThemeToggle";
import { MenuIcon, XIcon } from "../ui/Icons";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About", end: false },
  { to: "/services", label: "Services", end: false },
  { to: "/why-us", label: "Why Us", end: false },
  { to: "/gallery", label: "Gallery", end: false },
  { to: "/blog", label: "Blog", end: false },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold transition ${isActive ? "text-violet-400" : "text-gray-600 dark:text-gray-400 hover:text-violet-300"}`;

  return (
    <header className="sticky top-0 z-50 border-b border-violet-200/60 dark:border-violet-900/30 bg-white/90 dark:bg-[#05050f]/80 backdrop-blur-xl">
      <div className="h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-60" />
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          className="text-lg font-black tracking-tight text-gray-900 dark:text-white"
        >
          ITILIL
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            .
          </span>
        </NavLink>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.end} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            to="/contact"
            className="hidden items-center gap-1 rounded-xl border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-xs font-bold text-violet-700 dark:text-violet-300 transition hover:border-violet-400/70 hover:bg-violet-500/20 md:inline-flex"
            style={{ boxShadow: "0 0 14px rgba(139,92,246,0.15)" }}
          >
            Book a Clean ✦
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="rounded-lg p-2 text-gray-500 dark:text-gray-500 transition hover:bg-violet-500/10 hover:text-violet-400 md:hidden"
          >
            {open ? (
              <XIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-violet-200/60 dark:border-violet-900/30 bg-white/95 dark:bg-[#05050f]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={linkClass}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center rounded-xl border border-violet-500/40 bg-violet-500/10 px-5 py-2 text-sm font-bold text-violet-300"
              >
                Book a Clean ✦
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

import { useState } from "react";
import { Link } from "@remix-run/react";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-bg/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-2xl font-semibold tracking-[0.28em] text-white">
          ZERO CAPTURES
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} className="text-sm uppercase text-slate-300 transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          className="relative inline-flex h-11 w-11 flex-col items-center justify-center gap-1 rounded-full border border-white/10 bg-slate-900/90 p-2 text-slate-200 md:hidden"
          onClick={() => setOpen((show) => !show)}
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-6 transform bg-white transition duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 transform bg-white transition duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 transform bg-white transition duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-slate-950/95 px-6 py-4 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="block py-3 text-base uppercase text-slate-200 transition hover:text-white"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}

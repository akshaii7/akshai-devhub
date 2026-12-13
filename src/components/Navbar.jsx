import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AGENCY, NAV_LINKS } from "../data/studioData";

export default function Navbar() {
  const [hovered, setHovered] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/90 via-black/55 to-transparent px-5 py-4 backdrop-blur-[2px] sm:px-10">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between">
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-sm font-bold tracking-[0.22em] text-white"
        >
          <span className="h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_12px_#6366f1]" />
          <span>{AGENCY.name}</span>
        </a>

        <nav
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-xl md:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onMouseEnter={() => setHovered(item.label)}
              onMouseLeave={() => setHovered(null)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 ${
                hovered === item.label
                  ? "bg-white/[0.12] text-white"
                  : "text-white/65 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden w-24 md:block" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur-md md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="glass-card mt-3 rounded-2xl p-5 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-white/80 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

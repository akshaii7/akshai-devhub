import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AGENCY } from "../data/studioData";

export default function Footer({ onScrollTop }) {
  const [timeStr, setTimeStr] = useState(() =>
    new Date().toLocaleTimeString("en-GB", { hour12: false })
  );

  useEffect(() => {
    const id = setInterval(() => {
      setTimeStr(new Date().toLocaleTimeString("en-GB", { hour12: false }));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const handleBackToTop = () => {
    if (onScrollTop) {
      onScrollTop();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative z-10 border-t border-white/10 px-5 py-10 sm:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-6">
          <span className="text-xs font-bold tracking-[0.22em] text-white">
            {AGENCY.fullName}
          </span>
          <a
            href={`mailto:${AGENCY.email}`}
            className="text-xs text-white/60 transition-colors hover:text-white"
          >
            {AGENCY.email}
          </a>
          <span className="font-mono text-xs text-indigo-300/85">
            LOCAL {timeStr}
          </span>
        </div>

        <nav
          className="flex flex-wrap items-center gap-6 text-xs text-white/55"
          aria-label="Footer navigation"
        >
          <a href="#hero" className="hover:text-white">Home</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#work" className="hover:text-white">Projects</a>
          <a href="#contact" className="hover:text-white">Contact</a>
          <a href={AGENCY.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
            LinkedIn
          </a>
          <a href={AGENCY.resumeUrl} download="Akshai_Krishna_Resume.pdf" className="hover:text-white">
            Resume
          </a>
        </nav>

        <div className="flex items-center gap-6">
          <span className="text-xs text-white/40">
            © {AGENCY.year} {AGENCY.fullName}
          </span>
          <button
            type="button"
            onClick={handleBackToTop}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-white hover:bg-white hover:text-black"
            aria-label="Back to top"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

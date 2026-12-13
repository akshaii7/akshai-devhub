import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HIGHLIGHTS } from "../data/studioData";

gsap.registerPlugin(ScrollTrigger);

export default function Highlights() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    let animated = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animated) {
          animated = true;
          gsap.fromTo(
            el.querySelectorAll(".highlight-card"),
            { y: 24, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "opacity,transform"
            }
          );
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="highlights"
      ref={sectionRef}
      className="relative z-10 overflow-hidden border-t border-white/10 px-5 py-32 sm:px-10"
    >
      {/* Subtle dotted globe / world-map SVG background */}
      <div
        className="pointer-events-none absolute right-[-120px] top-1/2 h-[540px] w-[540px] -translate-y-1/2 opacity-20"
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 400" className="h-full w-full">
          <defs>
            <pattern id="dottedGlobe" width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.35" fill="#818cf8" />
            </pattern>
            <radialGradient id="globeFade" cx="50%" cy="50%" r="50%">
              <stop offset="55%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="globeMask">
              <circle cx="200" cy="200" r="185" fill="url(#globeFade)" />
            </mask>
          </defs>
          <circle
            cx="200"
            cy="200"
            r="180"
            fill="url(#dottedGlobe)"
            mask="url(#globeMask)"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="180"
            ry="68"
            fill="none"
            stroke="rgba(129,140,248,0.35)"
            strokeDasharray="4 6"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="78"
            ry="180"
            fill="none"
            stroke="rgba(129,140,248,0.28)"
            strokeDasharray="4 6"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="mb-14 max-w-xl">
          <span className="micro-label text-indigo-300/80">Credentials</span>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Experience &amp; Education
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <article
              key={item.code}
              className="highlight-card glass-card group rounded-3xl p-7 transition-colors duration-300 hover:border-indigo-400/45 hover:bg-white/[0.06]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-indigo-400">{item.code}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400/70 transition-transform duration-300 group-hover:scale-150" />
              </div>
              <h3 className="mt-8 text-lg font-semibold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { AGENCY } from "../data/studioData";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const LINES = [
  "Building scalable Django,",
  "React & Generative AI",
  "solutions."
];

export default function About() {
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
            el.querySelectorAll(".about-line"),
            { yPercent: 80, opacity: 0.15 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.12,
              ease: "power4.out",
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
    <section id="about" ref={sectionRef} className="relative z-10 scroll-mt-20 px-5 py-32 sm:px-10">
      <div className="mx-auto max-w-[1400px]">
        <p className="micro-label text-indigo-300/85">
          {AGENCY.fullName} · {AGENCY.location}
        </p>

        <h2 className="mt-8 max-w-5xl text-[clamp(2.2rem,5.5vw,4.9rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
          {LINES.map((line) => (
            <span key={line} className="block overflow-hidden pb-1">
              <span className="about-line block">{line}</span>
            </span>
          ))}
        </h2>

        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
          1+ years of hands-on experience across Python, Django, DRF, React.js, and PostgreSQL,
          combined with Generative AI, LLMs, RAG, Prompt Engineering, and Agentic AI workflows.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton
            href="#work"
            className="gap-3 rounded-full bg-violet-600 py-2.5 pl-6 pr-2.5 text-xs font-semibold text-white shadow-[0_0_35px_rgba(139,92,246,0.45)] hover:bg-violet-500"
          >
            <span>Explore Projects</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </MagneticButton>

          <MagneticButton
            href="#team"
            className="rounded-full border border-white/20 bg-white/[0.03] px-6 py-3 text-xs font-semibold text-white hover:border-white/45 hover:bg-white/[0.08]"
          >
            Developer Profile
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

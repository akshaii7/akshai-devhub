import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS = "We turn bold ideas into powerful digital realities".split(" ");

export default function Statement() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".statement-word",
        { color: "rgba(255, 255, 255, 0.16)" },
        {
          color: "#ffffff",
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "center 40%",
            scrub: 1.2
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative z-10 border-y border-white/10 px-5 py-28 sm:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <h2 className="max-w-4xl text-[clamp(2.2rem,5.4vw,4.75rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
          {STATEMENT_WORDS.map((word, idx) => (
            <span key={`${word}-${idx}`} className="statement-word inline-block">
              {word}
              {idx < STATEMENT_WORDS.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </h2>

        <MagneticButton
          href="#contact"
          className="shrink-0 gap-3 self-start rounded-full bg-white py-2.5 pl-6 pr-2.5 text-xs font-semibold text-black shadow-[0_0_35px_rgba(99,102,241,0.25)] lg:self-end"
        >
          <span>Let&apos;s Work Together</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </MagneticButton>
      </div>
    </section>
  );
}

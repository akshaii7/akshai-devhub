import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRINCIPLES } from "../data/studioData";

gsap.registerPlugin(ScrollTrigger);

export default function Principles() {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      document.querySelectorAll(".principle-row").forEach((row, idx) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx)
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative z-10 px-5 py-28 sm:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14">
          <span className="micro-label text-indigo-300/80">Philosophy</span>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            How We Think
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {PRINCIPLES.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={item.num}
                className={`principle-row flex items-baseline gap-6 py-8 transition-all duration-500 sm:gap-12 sm:py-11 ${
                  isActive ? "opacity-100" : "opacity-30"
                }`}
              >
                <span
                  className={`font-mono text-xs transition-colors sm:text-sm ${
                    isActive ? "text-indigo-400" : "text-white/40"
                  }`}
                >
                  {item.num}
                </span>
                <p className="text-xl font-medium leading-snug tracking-tight text-white sm:text-3xl lg:text-4xl">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


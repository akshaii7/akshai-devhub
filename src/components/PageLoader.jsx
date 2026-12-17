import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AGENCY } from "../data/studioData";

export default function PageLoader({ onComplete }) {
  const containerRef = useRef(null);
  const wordRef = useRef(null);
  const barRef = useRef(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDone(true);
      onComplete?.();
      return undefined;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        onComplete?.();
      }
    });

    tl.fromTo(
      wordRef.current,
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.65, ease: "power4.out" }
    )
      .to(barRef.current, { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, "-=0.25")
      .to(
        containerRef.current,
        { yPercent: -100, duration: 0.75, ease: "power4.inOut" },
        "+=0.12"
      );

    return () => tl.kill();
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
      aria-hidden="true"
    >
      <div className="overflow-hidden">
        <div
          ref={wordRef}
          className="flex items-center gap-3 text-3xl font-bold tracking-[0.28em] text-white sm:text-4xl"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-violet-500 shadow-[0_0_20px_#8b5cf6]" />
          <span>{AGENCY.name}</span>
        </div>
      </div>
      <div className="mt-6 h-[1px] w-44 overflow-hidden bg-white/15">
        <div
          ref={barRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-violet-500 via-purple-300 to-white"
        />
      </div>
    </div>
  );
}


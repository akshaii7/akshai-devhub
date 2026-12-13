import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Download } from "lucide-react";
import { AGENCY, HERO_STATS } from "../data/studioData";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ ready, lowEndMode }) {
  const sectionRef = useRef(null);
  const ghostRef = useRef(null);

  useEffect(() => {
    if (!ready) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".hero-word", {
        yPercent: 115,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power4.out"
      });

      gsap.from(".hero-fade", {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        delay: 0.25,
        ease: "power3.out"
      });

      document.querySelectorAll(".hero-stat-value").forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          delay: 0.4,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val));
          }
        });
      });

      gsap.to(ghostRef.current, {
        yPercent: 28,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative z-10 flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-28 text-center sm:px-10"
    >
      {/* Top-left blue-purple radial/diagonal light beam */}
      <div
        className="hero-beam pointer-events-none absolute -left-24 -top-24 h-[560px] w-[720px]"
        aria-hidden="true"
      />

      {/* Low-end / mobile static orb fallback when 3D canvas disabled */}
      {lowEndMode && (
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-indigo-500/30 via-violet-600/15 to-transparent blur-3xl"
          aria-hidden="true"
        />
      )}

      {/* Huge ghost background wordmark */}
      <div
        ref={ghostRef}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[22vw] font-extrabold leading-none tracking-[-0.06em] text-white/[0.045]"
        aria-hidden="true"
      >
        {AGENCY.name}
      </div>

      {/* Centered Hero Content */}
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        <p className="hero-fade micro-label mb-5 text-indigo-200/80">
          {AGENCY.fullName} · {AGENCY.tagline}
        </p>

        <h1 className="text-[clamp(2.85rem,7.8vw,6.25rem)] font-bold leading-[1.02] tracking-[-0.04em] text-white">
          <span className="inline-block overflow-hidden align-bottom">
            <span className="hero-word inline-block">Build.</span>
          </span>{" "}
          <span className="inline-block overflow-hidden align-bottom">
            <span className="hero-word inline-block">Scale.</span>
          </span>{" "}
          <span className="inline-block overflow-hidden align-bottom">
            <span className="hero-word inline-block">GenAI.</span>
          </span>
        </h1>

        <p className="hero-fade mt-6 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
          Python Full Stack &amp; Generative AI Developer with 1+ years of experience building
          scalable web apps with Django, DRF, React, and PostgreSQL, alongside LLMs, RAG, and
          Agentic AI.
        </p>

        <div className="hero-fade mt-9 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            href="#contact"
            className="gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-xs font-semibold text-black shadow-[0_0_35px_rgba(99,102,241,0.28)] hover:bg-white/95"
          >
            <span>Let&apos;s Talk</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </MagneticButton>

          <MagneticButton
            href={AGENCY.resumeUrl}
            download="Akshai_Krishna_Resume.pdf"
            className="gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-xs font-semibold text-white backdrop-blur-md hover:border-indigo-400/60 hover:bg-white/[0.1]"
          >
            <Download className="h-3.5 w-3.5 text-indigo-300" />
            <span>Download Resume</span>
          </MagneticButton>
        </div>

        <div className="hero-fade mt-14 grid w-full max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-7 sm:gap-10">
          {HERO_STATS.map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                <span className="hero-stat-value" data-target={stat.value}>
                  0
                </span>
                <span className="text-indigo-400">{stat.suffix}</span>
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/50 sm:text-[11px]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

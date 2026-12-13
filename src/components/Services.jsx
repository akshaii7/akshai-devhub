import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Cpu, Layers, Sparkles, Terminal } from "lucide-react";
import { SERVICES } from "../data/studioData";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = [Layers, Terminal, Sparkles, Cpu];

export default function Services({ scrollStateRef, lowEndMode }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: () => `+=${window.innerHeight * 2.0}`,
        pin: window.innerWidth >= 1024 && !lowEndMode,
        anticipatePin: 1,
        scrub: 1.15,
        onUpdate: (self) => {
          const progress = self.progress;
          const morphValue = progress * (SERVICES.length - 1);
          const idx = Math.min(
            SERVICES.length - 1,
            Math.max(0, Math.round(morphValue))
          );

          setActiveIndex(idx);
          if (scrollStateRef?.current) {
            scrollStateRef.current.servicesMorph = morphValue;
          }
        },
        onEnter: () => {
          if (scrollStateRef?.current) scrollStateRef.current.servicesVisibility = 1;
        },
        onLeave: () => {
          if (scrollStateRef?.current) scrollStateRef.current.servicesVisibility = 0;
        },
        onEnterBack: () => {
          if (scrollStateRef?.current) scrollStateRef.current.servicesVisibility = 1;
        },
        onLeaveBack: () => {
          if (scrollStateRef?.current) scrollStateRef.current.servicesVisibility = 0;
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [scrollStateRef, lowEndMode]);

  const handleSelect = (idx) => {
    setActiveIndex(idx);
    if (scrollStateRef?.current) {
      scrollStateRef.current.servicesMorph = idx;
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative z-10 flex min-h-screen flex-col justify-center px-5 py-24 sm:px-10"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="micro-label text-indigo-300/80">Technical Stack</span>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
              Technical Skills
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
            Scroll to explore my Generative AI, Python/Django backend, React.js frontend, and
            PostgreSQL/SQL engineering capabilities.
          </p>
        </div>

        {/* Content grid: left morphing 3D viewport stage + right expandable cards */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left stage over the fixed 3D Canvas */}
          <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-3xl border border-indigo-400/20 bg-gradient-to-b from-indigo-950/20 via-transparent to-black/70 p-6 lg:col-span-4 lg:min-h-[430px]">
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-indigo-200">
                {SERVICES[activeIndex].title}
              </span>
              <span className="font-mono text-xs text-white/45">
                {SERVICES[activeIndex].id} / 0{SERVICES.length}
              </span>
            </div>

            {lowEndMode && (
              <div className="mx-auto my-auto flex h-36 w-36 items-center justify-center rounded-full border border-indigo-400/35 bg-indigo-500/10 shadow-[0_0_50px_rgba(99,102,241,0.3)]">
                <Sparkles className="h-10 w-10 text-indigo-300" />
              </div>
            )}

            <div className="mt-auto border-t border-white/10 pt-4">
              <div className="micro-label">3D Topology · {SERVICES[activeIndex].shape}</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {SERVICES[activeIndex].metrics.map((m) => (
                  <span
                    key={m}
                    className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[11px] font-medium text-indigo-200"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right horizontal row of interactive glass cards */}
          <div className="flex flex-col gap-3 lg:col-span-8 lg:h-[430px] lg:flex-row">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 text-left transition-[flex-grow,background-color,border-color] duration-500 ease-out will-change-[flex-grow] ${
                    isActive
                      ? "glass-indigo flex-[2.4]"
                      : "glass-card flex-[0.75] hover:border-white/25 hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isActive ? "text-indigo-200" : "text-white/45"
                      }`}
                    >
                      {service.id}
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-transform duration-300 ${
                        isActive
                          ? "border-white/30 bg-white text-black"
                          : "border-white/15 bg-white/5 text-white/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {isActive ? (
                    <div className="mt-8 space-y-5">
                      <div>
                        <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/80">
                          {service.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium text-white"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-white/15 pt-4">
                        <div className="flex items-center gap-3 text-indigo-200">
                          <Icon className="h-4 w-4" />
                          <span className="text-xs font-medium">
                            {service.metrics.join(" · ")}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-6 lg:mt-auto">
                      <h3 className="text-sm font-medium leading-snug text-white/85">
                        {service.title}
                      </h3>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


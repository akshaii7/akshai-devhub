import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { CASE_STUDIES } from "../data/studioData";

export default function CaseStudies() {
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState(CASE_STUDIES[0].id);

  const activeStudy = CASE_STUDIES.find((c) => c.id === activeId) || CASE_STUDIES[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    let animated = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animated) {
          animated = true;
          gsap.fromTo(
            el.querySelectorAll(".case-row"),
            { y: 24, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "opacity,transform"
            }
          );
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative z-10 scroll-mt-20 px-5 py-28 sm:px-10"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="micro-label text-indigo-300/80">Featured Projects</span>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
              Projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
            Full-stack applications built with Python, Django, Django REST Framework, React.js,
            and SQL.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left: Numbered project rows */}
          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
            {CASE_STUDIES.map((item) => {
              const isActive = activeId === item.id;

              return (
                <div
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  className={`case-row group cursor-pointer flex flex-col justify-between gap-4 py-7 transition-opacity duration-300 md:flex-row md:items-center md:py-8 ${
                    isActive ? "opacity-100" : "opacity-65 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-mono text-xs text-indigo-400">{item.id}</span>
                    {item.coverImage && (
                      <img
                        src={item.coverImage}
                        alt={`${item.title} thumbnail`}
                        className="hidden h-14 w-24 shrink-0 rounded-lg border border-white/15 object-cover sm:block"
                      />
                    )}
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-white/60 sm:text-sm">
                        {item.client} — {item.impact}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 md:justify-end">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-white/75 transition-colors group-hover:border-indigo-400/45 group-hover:text-white"
                      >
                        {tag}
                      </span>
                    ))}
                    {item.liveUrl ? (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${item.title} live site`}
                        className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-indigo-400/60 bg-indigo-500/20 text-white transition-all duration-300 hover:bg-white hover:text-black"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Preview device mockup / cover image */}
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="glass-card overflow-hidden rounded-3xl p-4 transition-all duration-500 ease-out">
              {activeStudy.coverImage ? (
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-zinc-950">
                  <img
                    src={activeStudy.coverImage}
                    alt={`${activeStudy.title} cover preview`}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-indigo-950/90 via-zinc-950 to-violet-950/80 p-5 shadow-inner">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-white/30" />
                      <span className="h-2 w-2 rounded-full bg-white/30" />
                      <span className="h-2 w-2 rounded-full bg-indigo-400" />
                    </div>
                    <span className="font-mono text-[10px] tracking-widest text-indigo-300">
                      {activeStudy.client.toUpperCase()}
                    </span>
                  </div>

                  <div className="mt-6 flex items-end justify-between">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-white/45">
                        {activeStudy.metrics.label}
                      </div>
                      <div className="mt-1 text-3xl font-bold tracking-tight text-white">
                        {activeStudy.metrics.value}
                      </div>
                    </div>
                    <span className="rounded-full bg-indigo-500/25 px-3 py-1 font-mono text-xs text-indigo-200">
                      {activeStudy.metrics.delta}
                    </span>
                  </div>

                  <div className="mt-6 space-y-2.5">
                    <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-400" />
                    <div className="h-2 w-3/5 rounded-full bg-white/15" />
                    <div className="h-2 w-2/3 rounded-full bg-white/10" />
                  </div>
                </div>
              )}
              <div className="mx-auto h-2 w-1/2 rounded-b-xl bg-white/10" />

              <p className="mt-4 px-1 text-xs leading-relaxed text-white/75">
                {activeStudy.summary}
              </p>

              {activeStudy.liveUrl && (
                <a
                  href={activeStudy.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-white/90"
                >
                  <span>Visit Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

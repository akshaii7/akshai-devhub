import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Download, Mail, MapPin, Phone } from "lucide-react";
import { AGENCY, TEAM } from "../data/studioData";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

function TeamPortrait({ member }) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${member.gradient}`}
      >
        <span className="text-4xl font-bold tracking-widest text-white/80">
          {member.initials}
        </span>
      </div>
    );
  }

  return (
    <img
      src={member.image}
      alt={`${member.name} — ${member.role}`}
      loading="lazy"
      onError={() => setErrored(true)}
      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
    />
  );
}

export default function Team() {
  const sectionRef = useRef(null);
  const me = TEAM[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    let animated = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animated) {
          animated = true;
          gsap.fromTo(
            el.querySelectorAll(".team-card"),
            { y: 24, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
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
    <section id="team" ref={sectionRef} className="relative z-10 px-5 py-28 sm:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="micro-label text-indigo-300/80">Developer Profile</span>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
              {AGENCY.fullName}
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/55">
            {AGENCY.tagline} based in {AGENCY.location}.
          </p>
        </div>

        <div className="team-card grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <article className="group flex flex-col items-start lg:col-span-5">
            <div className="relative aspect-[4/4.3] w-80 max-w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 sm:w-[400px]">
              <TeamPortrait member={me} />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
            <div className="mt-3 flex w-80 max-w-full items-baseline justify-between sm:w-[400px]">
              <h3 className="text-sm font-semibold text-white">{me.name}</h3>
              <span className="text-xs text-white/50">{me.role}</span>
            </div>
          </article>

          <div className="glass-card space-y-6 rounded-3xl p-8 lg:col-span-7">
            <p className="text-base leading-relaxed text-white/75 sm:text-lg">
              Python Full Stack Developer with 1+ years of hands-on experience building scalable
              web applications and REST APIs using Python, Django, Django REST Framework, React.js,
              and PostgreSQL. Also developing AI-powered applications using Generative AI, LLMs,
              RAG, Prompt Engineering, and Agentic AI.
            </p>

            <div className="grid grid-cols-1 gap-4 border-y border-white/10 py-5 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 text-xs text-white/75">
                <MapPin className="h-4 w-4 text-indigo-400" />
                <span>{AGENCY.location}</span>
              </div>
              <a
                href={`tel:${AGENCY.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2.5 text-xs text-white/75 hover:text-white"
              >
                <Phone className="h-4 w-4 text-indigo-400" />
                <span>{AGENCY.phone}</span>
              </a>
              <a
                href={`mailto:${AGENCY.email}`}
                className="flex items-center gap-2.5 text-xs text-white/75 hover:text-white"
              >
                <Mail className="h-4 w-4 text-indigo-400" />
                <span>{AGENCY.email}</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticButton
                href={AGENCY.resumeUrl}
                download="Akshai_Krishna_Resume.pdf"
                className="gap-2.5 rounded-full bg-white px-6 py-3 text-xs font-semibold text-black hover:bg-white/90"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Resume</span>
              </MagneticButton>
              <MagneticButton
                href={AGENCY.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-xs font-semibold text-white hover:border-white/45"
              >
                LinkedIn Profile
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

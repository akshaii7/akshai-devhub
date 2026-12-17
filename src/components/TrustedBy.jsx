import { CLIENTS } from "../data/studioData";

export default function TrustedBy() {
  const repeated = [...CLIENTS, ...CLIENTS];

  return (
    <section className="relative z-10 overflow-hidden py-28">
      <div className="mx-auto max-w-[1400px] px-5 text-center sm:px-10">
        <span className="micro-label text-indigo-300/80">Stack &amp; Tools</span>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Core Technologies
        </h2>
      </div>

      {/* Curved Arc Orbital Marquee */}
      <div className="relative mx-auto mt-16 h-[290px] w-full max-w-[1300px] overflow-hidden">
        <div className="animate-arc-orbit absolute left-1/2 top-12 h-[980px] w-[980px] -translate-x-1/2 rounded-full border border-white/10">
          {repeated.map((client, idx) => {
            const angle = (idx / repeated.length) * 360;
            return (
              <div
                key={`${client}-${idx}`}
                style={{
                  transform: `rotate(${angle}deg) translateY(-490px)`
                }}
                className="absolute left-1/2 top-1/2 -ml-20 -mt-6 flex h-12 w-40 items-center justify-center rounded-full border border-white/10 bg-black/80 px-4 backdrop-blur-md"
              >
                <span className="text-xs font-semibold tracking-[0.22em] text-white/80">
                  {client}
                </span>
              </div>
            );
          })}
        </div>

        {/* Glowing purple horizon wave at bottom */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/75 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-16 left-1/2 h-36 w-[76%] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-600/35 via-violet-500/45 to-indigo-600/35 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 h-[1px] w-[72%] -translate-x-1/2 bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}

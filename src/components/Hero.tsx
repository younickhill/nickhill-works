export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#050505] bg-architectural-grid"
    >
      {/* Subtle top-to-bottom dark vignette so the grid fades naturally */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-28 pt-24 sm:pt-32 lg:px-10 lg:pb-36 lg:pt-40">
        {/* Eyebrow */}
        <div className="mb-10 flex items-center gap-4">
          <span className="h-px w-10 bg-white/40" />
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-neutral-400">
            Independent Hybrid AI Venture Studio
          </p>
        </div>

        {/* Oversized Editorial Headline */}
        <h1 className="max-w-5xl text-5xl font-light tracking-[-0.03em] text-white sm:text-7xl lg:text-[5.5rem] lg:leading-[1.02]">
          We build businesses for the{" "}
          <span className="font-normal text-neutral-200">AI era.</span>
        </h1>

        {/* Supporting Copy & Actions in Editorial 12-Col Grid */}
        <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg lg:col-span-7">
            An independent venture studio turning ambitious ideas and real-world
            problems into intelligent digital businesses.
          </p>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            <a
              href="#ventures"
              className="group inline-flex items-center gap-3 bg-white px-7 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-black transition-all duration-200 hover:bg-neutral-200"
            >
              <span>Explore our ventures</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center border border-white/20 bg-[#0B0B0C] px-7 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-white transition-all duration-200 hover:border-white/60 hover:bg-white/5"
            >
              Build with us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

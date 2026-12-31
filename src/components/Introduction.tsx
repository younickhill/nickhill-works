export default function Introduction() {
  return (
    <section
      id="introduction"
      className="border-b border-white/10 bg-[#0A0A0B]"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10 lg:py-40">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Index & Headline */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-neutral-500">
              01 / Philosophy
            </p>
            <h2 className="mt-6 text-3xl font-light tracking-[-0.025em] text-white sm:text-5xl sm:leading-[1.08]">
              Not just technology.{" "}
              <span className="text-neutral-400">New possibilities.</span>
            </h2>
          </div>

          {/* Right Column: Editorial Narrative */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-7 lg:pl-8">
            <p className="text-lg leading-relaxed text-neutral-300 sm:text-xl sm:leading-relaxed">
              Artificial intelligence is reshaping how value is created, delivered,
              and scaled. Yet technology alone does not make a business.
            </p>
            <p className="text-base leading-relaxed text-neutral-400 sm:text-lg">
              At NICKHILL WORKS, we treat AI, software engineering, and intelligent
              automation as building blocks—not buzzwords. We start with clear
              real-world friction, apply sharp product thinking, and architect
              focused digital companies built for lasting commercial sustainability.
            </p>

            {/* Editorial Principles Strip */}
            <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-500">
                  Focus
                </p>
                <p className="mt-2 text-sm text-neutral-200">
                  Real-world problems over hype
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-500">
                  Craft
                </p>
                <p className="mt-2 text-sm text-neutral-200">
                  Software &amp; AI engineered to last
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-500">
                  Outcome
                </p>
                <p className="mt-2 text-sm text-neutral-200">
                  Commercially sustainable ventures
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

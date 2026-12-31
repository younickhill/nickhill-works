const steps = [
  {
    number: "01",
    title: "Discover",
    summary:
      "Identify meaningful real-world bottlenecks where AI and modern software can create a clear step-change in value.",
  },
  {
    number: "02",
    title: "Build",
    summary:
      "Design and engineer focused, resilient digital products—prioritizing clarity, speed, and practical utility.",
  },
  {
    number: "03",
    title: "Launch",
    summary:
      "Bring each venture to market with crisp positioning, real user feedback loops, and disciplined execution.",
  },
  {
    number: "04",
    title: "Scale",
    summary:
      "Refine unit economics, automate operations, and grow validated products into durable, independent businesses.",
  },
];

export default function Approach() {
  return (
    <section
      id="approach"
      className="border-b border-white/10 bg-[#050505]"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10 lg:py-40">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-neutral-500">
            04 / Our Approach
          </p>
          <h2 className="mt-6 text-3xl font-light tracking-[-0.025em] text-white sm:text-5xl">
            From first insight to commercial durability.
          </h2>
        </div>

        {/* Process Flow: Discover -> Build -> Launch -> Scale */}
        <div className="mt-16 grid gap-10 border-t border-white/15 pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="group relative flex flex-col">
              {/* Step Indicator & Directional Arrow */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.2em] text-neutral-500 transition-colors duration-300 group-hover:text-white">
                  {step.number}
                </span>
                {index < steps.length - 1 && (
                  <span
                    className="hidden font-mono text-xs text-neutral-600 lg:inline"
                    aria-hidden="true"
                  >
                    →
                  </span>
                )}
              </div>

              <h3 className="mt-6 text-2xl font-light tracking-tight text-white">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                {step.summary}
              </p>

              {/* Subtle bottom hairline accent on hover */}
              <div className="mt-8 h-px w-full bg-white/10 transition-colors duration-300 group-hover:bg-white/40" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

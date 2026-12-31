const capabilities = [
  {
    index: "01",
    title: "AI-powered products",
    description:
      "Purpose-built digital products where artificial intelligence does the heavy lifting—turning complex tasks into simple, dependable user experiences.",
  },
  {
    index: "02",
    title: "Intelligent automation",
    description:
      "Workflows and operational systems designed to remove repetitive manual effort, increase precision, and give lean teams outsized leverage.",
  },
  {
    index: "03",
    title: "Digital platforms",
    description:
      "Resilient, scalable web architectures engineered with modern software standards, editorial clarity, and long-term maintainability.",
  },
  {
    index: "04",
    title: "Venture creation",
    description:
      "End-to-end company building—from opportunity research and product design to market positioning and commercial launch.",
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="border-b border-white/10 bg-[#050505]"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10 lg:py-40">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-neutral-500">
              02 / Capabilities
            </p>
            <h2 className="mt-6 max-w-2xl text-3xl font-light tracking-[-0.025em] text-white sm:text-5xl">
              Four disciplines. One studio.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-400 sm:text-base">
            We combine product strategy, software engineering, and applied AI
            under one roof to move from insight to live business.
          </p>
        </div>

        {/* Hairline Architectural 4-Column Grid */}
        <div className="mt-16 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((item) => (
            <div
              key={item.index}
              className="group flex flex-col justify-between bg-[#080809] p-8 transition-colors duration-300 hover:bg-[#101012] sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-neutral-500 transition-colors duration-300 group-hover:text-white">
                    {item.index}
                  </span>
                  <span className="h-1.5 w-1.5 bg-white/20 transition-colors duration-300 group-hover:bg-white" />
                </div>
                <h3 className="mt-10 text-xl font-normal tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

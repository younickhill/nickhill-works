import Link from "next/link";

export default function Ventures() {
  return (
    <section
      id="ventures"
      className="border-b border-white/10 bg-[#0A0A0B]"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10 lg:py-40">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-neutral-500">
              03 / Ventures
            </p>
            <h2 className="mt-6 max-w-2xl text-3xl font-light tracking-[-0.025em] text-white sm:text-5xl">
              What we are building.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-400 sm:text-base">
            Every venture starts inside the studio as a focused hypothesis—shaped
            through research, software craft, and real-world validation.
          </p>
        </div>

        {/* Featured Emerging Venture Editorial Card */}
        <div className="mt-16 border border-white/15 bg-[#050505]">
          <div className="grid lg:grid-cols-12">
            {/* Left Content Column */}
            <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-8 lg:p-16">
              <div>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2 border border-white/25 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-200">
                    <span className="h-1.5 w-1.5 bg-white" />
                    Emerging Venture
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-500">
                    Venture 01 — In Development
                  </span>
                </div>

                <h3 className="mt-8 text-3xl font-light tracking-[-0.02em] text-white sm:text-4xl">
                  SiteBrief AI
                </h3>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                  Making professional website creation more accessible through
                  intelligent workflows.
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-400">
                  SiteBrief AI is our first planned studio product—currently in
                  active design and validation as we explore how structured AI
                  workflows can simplify the path from raw business idea to a
                  clear, high-craft web presence.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-white/10 pt-8">
                <Link
                  href="/sitebrief"
                  className="group inline-flex items-center gap-3 bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase text-black transition-all duration-200 hover:bg-neutral-200"
                >
                  <span>Try SiteBrief AI</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-neutral-400 transition-colors hover:text-white"
                >
                  <span>Follow progress or collaborate</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            </div>

            {/* Right Metadata Column */}
            <div className="flex flex-col justify-between border-t border-white/10 bg-[#080809] p-8 sm:p-12 lg:col-span-4 lg:border-l lg:border-t-0">
              <div className="space-y-8">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-500">
                    Status
                  </p>
                  <p className="mt-2 text-sm text-neutral-200">
                    Planned / Early Studio Concept
                  </p>
                </div>
                <div className="border-t border-white/10 pt-6">
                  <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-500">
                    Category
                  </p>
                  <p className="mt-2 text-sm text-neutral-200">
                    AI Workflows &amp; Digital Presence
                  </p>
                </div>
                <div className="border-t border-white/10 pt-6">
                  <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-500">
                    Origin
                  </p>
                  <p className="mt-2 text-sm text-neutral-200">
                    NICKHILL WORKS Studio
                  </p>
                </div>
              </div>

              <p className="mt-10 border-t border-white/10 pt-6 font-mono text-[11px] leading-relaxed text-neutral-500">
                * Currently an emerging studio initiative, not yet an
                established commercial release.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

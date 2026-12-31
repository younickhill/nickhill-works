export default function Contact() {
  return (
    <>
      <section
        id="contact"
        className="border-b border-white/10 bg-[#0A0A0B]"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10 lg:py-40">
          <div className="border border-white/15 bg-[#050505] p-8 sm:p-14 lg:p-20">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
              {/* Left Column: Headline & Copy */}
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-neutral-500">
                  05 / Contact
                </p>
                <h2 className="mt-6 text-3xl font-light tracking-[-0.025em] text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                  Have a problem worth solving?
                </h2>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
                  We partner with founders, operators, and organizations exploring
                  high-leverage AI products, intelligent workflows, and new digital
                  ventures.
                </p>
              </div>

              {/* Right Column: CTA & Direct Channels */}
              <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end">
                <a
                  href="mailto:nickzx07@gmail.com"
                  className="group inline-flex items-center gap-3 bg-white px-7 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-black transition-all duration-200 hover:bg-neutral-200"
                >
                  <span>Let&apos;s build something meaningful.</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </a>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.15em] text-neutral-400">
                  <a
                    href="mailto:nickzx07@gmail.com"
                    className="transition hover:text-white"
                  >
                    nickzx07@gmail.com
                  </a>
                  <span className="text-neutral-700" aria-hidden="true">
                    /
                  </span>
                  <a
                    href="https://instagram.com/nickhillworks"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-white"
                  >
                    Instagram
                  </a>
                  <span className="text-neutral-700" aria-hidden="true">
                    /
                  </span>
                  <a
                    href="https://x.com/younickhill"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-white"
                  >
                    X
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505]">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 sm:flex-row sm:items-center">
            <a
              href="#top"
              className="flex items-center gap-3"
              aria-label="Back to top"
            >
              <span className="flex h-5 w-5 items-center justify-center border border-white/30">
                <span className="h-1.5 w-1.5 bg-white" />
              </span>
              <span className="text-xs font-semibold tracking-[0.28em] uppercase text-white">
                NICKHILL WORKS
              </span>
            </a>

            <nav
              className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-400"
              aria-label="Footer Navigation"
            >
              <a href="#introduction" className="transition hover:text-white">
                Philosophy
              </a>
              <a href="#capabilities" className="transition hover:text-white">
                Capabilities
              </a>
              <a href="#ventures" className="transition hover:text-white">
                Ventures
              </a>
              <a href="#approach" className="transition hover:text-white">
                Approach
              </a>
            </nav>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-neutral-500 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.15em] uppercase text-neutral-400">
              <a
                href="mailto:nickzx07@gmail.com"
                className="transition hover:text-white"
              >
                Email
              </a>
              <a
                href="https://instagram.com/nickhillworks"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Instagram (@nickhillworks)
              </a>
              <a
                href="https://x.com/younickhill"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                X (@younickhill)
              </a>
            </div>
            <p>© 2027 NICKHILL WORKS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

"use client";

import { useState } from "react";

const navLinks = [
  { label: "Philosophy", href: "#introduction" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Ventures", href: "#ventures" },
  { label: "Approach", href: "#approach" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        {/* Brand Mark & Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="NICKHILL WORKS Home"
        >
          <span className="flex h-6 w-6 items-center justify-center border border-white/30 bg-white/[0.03] transition-colors duration-300 group-hover:border-white group-hover:bg-white">
            <span className="h-2 w-2 bg-white transition-colors duration-300 group-hover:bg-black" />
          </span>
          <span className="text-xs font-semibold tracking-[0.28em] uppercase text-white">
            NICKHILL WORKS
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-[0.18em] uppercase text-neutral-400 transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="border border-white/25 px-5 py-2.5 text-xs font-medium tracking-[0.18em] uppercase text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-black"
          >
            Build with us
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center border border-white/15 text-neutral-300 transition hover:border-white/40 hover:text-white md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <span className="text-lg leading-none">✕</span>
          ) : (
            <span className="flex flex-col gap-1.5">
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-4 bg-current" />
            </span>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-white/10 bg-[#0A0A0B] px-6 py-6 md:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col space-y-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-medium tracking-[0.2em] uppercase text-neutral-300 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-block border border-white/30 px-5 py-3 text-center text-xs font-medium tracking-[0.2em] uppercase text-white transition hover:bg-white hover:text-black"
            >
              Build with us
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

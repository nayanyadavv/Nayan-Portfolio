"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/lib/data";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — the mailto link still works.
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-4xl scroll-mt-24 px-6 py-28 sm:py-40">
      <div className="glass relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center sm:px-16 sm:py-20">
        {/* Gradient hairline on top */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-brand-gradient opacity-60"
        />

        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-gradient-brand">
            Contact
          </p>
          <h2 className="mt-6 text-4xl font-semibold tracking-tightest text-white sm:text-6xl">
            Let&apos;s build something.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-muted">
            Have an idea, a problem worth automating, or just want to talk
            products? My inbox is open.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={`mailto:${site.email}`}
              className="group rounded-full bg-white px-8 py-4 text-[15px] font-medium text-black transition-all duration-300 hover:scale-[1.04] hover:shadow-glow active:scale-[0.98]"
            >
              {site.email}
              <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="rounded-full border border-line px-6 py-4 text-[15px] font-medium text-white/85 transition-all duration-300 hover:border-white/25 hover:bg-white/5 active:scale-[0.98]"
            >
              {copied ? "Copied ✓" : "Copy email"}
            </button>
          </div>
        </Reveal>

        {/* Elegant placeholders for future social links */}
        <Reveal delay={0.25}>
          <div className="mt-14">
            <p className="text-xs uppercase tracking-[0.3em] text-white/30">
              Elsewhere — soon
            </p>
            <div className="mt-5 flex items-center justify-center gap-4">
              {["red", "yellow", "blue"].map((c) => (
                <span
                  key={c}
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-white/15 text-white/25 transition-colors duration-300 hover:border-white/30 hover:text-white/40"
                >
                  ·
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

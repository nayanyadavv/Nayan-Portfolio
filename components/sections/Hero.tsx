"use client";

import { motion } from "framer-motion";
import { site } from "@/lib/data";

const words: { text: string; gradient?: boolean }[] = [
  { text: "Building" },
  { text: "AI" },
  { text: "products" },
  { text: "that" },
  { text: "automate" },
  { text: "work" },
  { text: "and" },
  { text: "create" },
  { text: "meaningful" },
  { text: "impact.", gradient: true },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const BASE_DELAY = 2.2; // after preloader

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 pt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: BASE_DELAY, ease: EASE }}
        className="glass mb-10 flex items-center gap-2.5 rounded-full px-4 py-2"
      >
        <span className="h-2 w-2 rounded-full bg-accent-yellow animate-pulse-dot" />
        <span className="text-[13px] font-medium text-white/80">
          {site.role}
        </span>
      </motion.div>

      <h1 className="mx-auto max-w-5xl text-center text-5xl font-semibold leading-[1.05] tracking-tightest text-white sm:text-7xl lg:text-8xl">
        {words.map((word, i) => (
          <span key={i} className="inline-block overflow-hidden pb-1 align-top">
            <motion.span
              className={`inline-block ${
                word.gradient ? "text-gradient-brand" : ""
              }`}
              initial={{ y: "115%" }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.9,
                delay: BASE_DELAY + 0.15 + i * 0.06,
                ease: EASE,
              }}
            >
              {word.text}
            </motion.span>
            {i < words.length - 1 && <span>&nbsp;</span>}
          </span>
        ))}
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: BASE_DELAY + 0.9, ease: EASE }}
        className="mx-auto mt-8 max-w-xl text-center text-lg leading-relaxed text-muted"
      >
        I&apos;m {site.name} — an entrepreneur turning ambitious ideas into
        practical software with AI, automation, and product thinking.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: BASE_DELAY + 1.1, ease: EASE }}
        className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
      >
        <a
          href="#projects"
          className="group rounded-full bg-white px-7 py-3.5 text-[15px] font-medium text-black transition-all duration-300 hover:scale-[1.04] hover:shadow-glow active:scale-[0.98]"
        >
          View my work
          <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
        <a
          href="#contact"
          className="rounded-full border border-line px-7 py-3.5 text-[15px] font-medium text-white/85 transition-all duration-300 hover:border-white/25 hover:bg-white/5 active:scale-[0.98]"
        >
          Get in touch
        </a>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: BASE_DELAY + 1.6 }}
        className="absolute bottom-10 flex flex-col items-center gap-3 text-muted transition-colors hover:text-white"
      >
        <span className="text-[11px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="block h-8 w-px bg-gradient-to-b from-white/50 to-transparent"
        />
      </motion.a>
    </section>
  );
}

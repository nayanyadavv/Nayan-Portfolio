"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { timeline } from "@/lib/data";

const dotColor: Record<string, string> = {
  red: "bg-accent-red shadow-[0_0_16px_rgba(255,69,58,0.6)]",
  yellow: "bg-accent-yellow shadow-[0_0_16px_rgba(255,214,10,0.5)]",
  blue: "bg-accent-blue shadow-[0_0_16px_rgba(10,132,255,0.6)]",
};

export default function Timeline() {
  return (
    <section id="timeline" className="mx-auto max-w-4xl scroll-mt-24 px-6 py-28 sm:py-36">
      <SectionHeading
        eyebrow="Timeline"
        title="The journey so far."
        align="center"
      />

      <ol className="relative mx-auto mt-16 max-w-2xl">
        {/* Vertical gradient line */}
        <motion.div
          aria-hidden="true"
          className="absolute left-[7px] top-1 h-full w-px origin-top bg-gradient-to-b from-accent-red via-accent-yellow to-accent-blue opacity-40 sm:left-[11px]"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        />

        {timeline.map((entry, i) => (
          <li key={entry.year} className="relative pb-14 pl-12 last:pb-0 sm:pl-16">
            <motion.span
              aria-hidden="true"
              className={`absolute left-0 top-1.5 h-4 w-4 rounded-full sm:h-6 sm:w-6 sm:top-0.5 ${dotColor[entry.accent]} ring-4 ring-ink`}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "-72px" }}
              transition={{
                duration: 0.5,
                delay: 0.15 + i * 0.05,
                type: "spring",
                stiffness: 260,
                damping: 18,
              }}
            />
            <Reveal delay={0.1 + i * 0.05} y={20}>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/40">
                {entry.year}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {entry.title}
              </h3>
              <p className="mt-2.5 leading-relaxed text-muted">
                {entry.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

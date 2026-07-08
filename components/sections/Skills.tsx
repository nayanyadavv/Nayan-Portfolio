"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillGroups } from "@/lib/data";

const dotColor: Record<string, string> = {
  red: "bg-accent-red",
  yellow: "bg-accent-yellow",
  blue: "bg-accent-blue",
};

const glowColor: Record<string, string> = {
  red: "hover:shadow-[0_0_50px_-18px_rgba(255,69,58,0.5)]",
  yellow: "hover:shadow-[0_0_50px_-18px_rgba(255,214,10,0.4)]",
  blue: "hover:shadow-[0_0_50px_-18px_rgba(10,132,255,0.5)]",
};

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28 sm:py-36">
      <SectionHeading
        eyebrow="Skills"
        title="A full-stack toolkit."
        description="From automated funnels to shipped SaaS — the craft spans strategy, engineering, and everything between."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.title} delay={0.1 + gi * 0.12}>
            <div
              className={`glass h-full rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/15 ${glowColor[group.accent]}`}
            >
              <div className="flex items-center gap-3">
                <span className={`h-2.5 w-2.5 rounded-full ${dotColor[group.accent]}`} />
                <h3 className="text-lg font-semibold tracking-tight text-white">
                  {group.title}
                </h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {group.skills.map((skill, si) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.25 + gi * 0.1 + si * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="cursor-default rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm text-white/80 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

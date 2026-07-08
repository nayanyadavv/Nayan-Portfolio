"use client";

import { useRef } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects, type Project } from "@/lib/data";

const accentStyles: Record<Project["accent"], { glow: string; pill: string; ring: string }> = {
  blue: {
    glow: "rgba(10,132,255,0.14)",
    pill: "border-accent-blue/30 bg-accent-blue/10 text-accent-blue",
    ring: "group-hover:shadow-[0_0_90px_-25px_rgba(10,132,255,0.55)]",
  },
  red: {
    glow: "rgba(255,69,58,0.13)",
    pill: "border-accent-red/30 bg-accent-red/10 text-accent-red",
    ring: "group-hover:shadow-[0_0_90px_-25px_rgba(255,69,58,0.5)]",
  },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const styles = accentStyles[project.accent];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <Reveal delay={0.12 + index * 0.15}>
      <article
        className={`group relative h-full overflow-hidden rounded-[2rem] border border-line bg-surface/80 shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-white/15 ${styles.ring}`}
      >
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          className="relative flex h-full flex-col p-8 sm:p-10"
        >
          {/* Cursor-following glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: `radial-gradient(480px circle at var(--x, 50%) var(--y, 50%), ${styles.glow}, transparent 65%)`,
            }}
          />

          <div className="relative">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium ${styles.pill}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse-dot" />
              {project.status}
            </span>

            <h3 className="mt-7 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {project.name}
            </h3>
            <p className="mt-2 text-lg font-medium text-white/70">
              {project.description}
            </p>
            <p className="mt-5 leading-relaxed text-muted">{project.detail}</p>
          </div>

          <div className="relative mt-auto pt-8">
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-xs text-white/60"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <p className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-white/50 transition-colors duration-300 group-hover:text-white">
              Case study coming soon
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28 sm:py-36">
      <SectionHeading
        eyebrow="Current Projects"
        title="What I'm building."
        description="Two products, one thesis: AI should quietly do the work people shouldn't have to."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

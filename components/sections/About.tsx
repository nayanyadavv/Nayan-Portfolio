import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/lib/data";

const principles = [
  {
    title: "Save people time",
    text: "Automation should give hours back — to businesses and to people.",
    accent: "bg-accent-blue",
  },
  {
    title: "Solve real problems",
    text: "Every product starts from a problem worth solving, not a trend.",
    accent: "bg-accent-red",
  },
  {
    title: "Inspire builders",
    text: "Show the next generation that building beats consuming.",
    accent: "bg-accent-yellow",
  },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28 sm:py-36">
      <SectionHeading
        eyebrow="About"
        title="Software with a purpose."
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <Reveal delay={0.1}>
          <p className="text-xl leading-relaxed text-white/85 sm:text-2xl sm:leading-relaxed">
            {site.bio}
          </p>
        </Reveal>

        <div className="flex flex-col gap-4">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={0.15 + i * 0.1}>
              <div className="glass group rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/15">
                <div className="flex items-center gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${p.accent}`} />
                  <h3 className="text-base font-semibold text-white">
                    {p.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                  {p.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

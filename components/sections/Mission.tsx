import Reveal from "@/components/ui/Reveal";

export default function Mission() {
  return (
    <section id="mission" className="relative scroll-mt-24 px-6 py-28 sm:py-40">
      {/* Soft spotlight behind the statement */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_45%_at_50%_50%,rgba(10,132,255,0.08),transparent_70%)]"
      />

      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-gradient-brand">
            Mission
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <blockquote className="mt-8 text-3xl font-semibold leading-snug tracking-tightest text-white sm:text-5xl sm:leading-tight">
            Create technology that has a{" "}
            <span className="text-gradient-brand">lasting positive impact</span>{" "}
            on society — and motivates the next generation to{" "}
            <span className="text-gradient-blue">build useful products</span>.
          </blockquote>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted">
            Less consuming, more creating. Every product I ship is a small
            argument for that idea.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

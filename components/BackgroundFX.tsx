export default function BackgroundFX() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle grid, fading toward the bottom */}
      <div className="grid-mask absolute inset-0" />

      {/* Slow-drifting aurora orbs — GPU-composited transforms only */}
      <div className="absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-accent-blue/[0.10] blur-[120px] animate-orb-1" />
      <div className="absolute -right-48 top-1/3 h-[32rem] w-[32rem] rounded-full bg-accent-red/[0.07] blur-[130px] animate-orb-2" />
      <div className="absolute bottom-[-14rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-accent-yellow/[0.05] blur-[140px] animate-orb-3" />

      {/* Vignette to keep edges calm */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,#050506_100%)]" />
    </div>
  );
}

import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <Reveal className={centered ? "text-center" : ""}>
      <p className="text-sm font-medium uppercase tracking-[0.25em] text-gradient-brand">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-4xl font-semibold tracking-tightest text-white sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-6 max-w-2xl text-lg leading-relaxed text-muted ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

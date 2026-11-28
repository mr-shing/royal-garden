type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  tone?: "dark" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  tone = "dark",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <p
        className={`eyebrow ${centered ? "justify-center" : ""} ${
          tone === "light" ? "text-gold-soft" : "text-gold-ink"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-5 text-pretty text-[1.7rem] leading-[1.65] sm:text-4xl lg:text-[2.6rem] ${
          tone === "light" ? "text-ivory" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-sm leading-8 sm:text-[0.95rem] ${
            tone === "light" ? "text-ivory/65" : "text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

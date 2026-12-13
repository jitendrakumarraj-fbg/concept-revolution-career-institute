import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      data-reveal=""
      className={[
        centered ? "mx-auto max-w-2xl text-center" : "max-w-3xl",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <p className={tone === "dark" ? "eyebrow text-brand-gold" : "eyebrow"}>
        {eyebrow}
      </p>
      <h2
        className={[
          "mt-3 font-display text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.08] tracking-tight",
          tone === "dark" ? "text-white" : "text-brand-ink",
        ].join(" ")}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={[
            "mt-4 text-base leading-7 sm:text-lg sm:leading-8",
            tone === "dark" ? "text-white/70" : "text-brand-muted",
            centered ? "mx-auto" : "",
          ].join(" ")}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

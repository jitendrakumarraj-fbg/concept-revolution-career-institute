import { site } from "@/lib/site";

type HindiMessageProps = {
  className?: string;
  eyebrow?: string;
};

export function HindiMessage({
  className = "",
  eyebrow = "The message behind the institute",
}: HindiMessageProps) {
  return (
    <section className={`section ${className}`}>
      <div className="container-page">
        <div
          data-reveal=""
          className="hero-bg relative overflow-hidden rounded-[2.25rem] border border-brand-gold/25 px-6 py-11 shadow-lift sm:px-10 lg:px-14 lg:py-14"
        >
          <div
            className="ray-lines absolute inset-0 opacity-45"
            aria-hidden="true"
          />
          <div
            className="animate-drift absolute -right-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-brand-magenta/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-8 lg:grid-cols-[5rem_1fr] lg:gap-10">
            <div
              className="hidden font-display text-[7.5rem] leading-[0.7] text-brand-gold/35 lg:block"
              aria-hidden="true"
            >
              &ldquo;
            </div>
            <div>
              <h2 className="eyebrow text-brand-gold">{eyebrow}</h2>
              <p
                lang="hi"
                className="mt-5 max-w-4xl font-hindi text-[clamp(1.3rem,3.1vw,2.05rem)] leading-[1.85] text-white"
              >
                {site.hindiMessage}
              </p>
              <div
                className="mt-7 h-px w-20 bg-brand-gold/60"
                aria-hidden="true"
              />
              <p className="mt-5 max-w-3xl text-sm leading-7 text-white/65">
                <span className="font-semibold text-white/80">
                  English rendering:
                </span>{" "}
                &ldquo;{site.hindiMessageEnglish}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

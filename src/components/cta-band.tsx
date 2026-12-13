import { ButtonLink } from "./button-link";

type CtaBandProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  className?: string;
};

export function CtaBand({
  eyebrow = "Admissions",
  title,
  description,
  primaryHref = "/admission",
  primaryLabel = "Start Admission Enquiry",
  secondaryHref = "/contact",
  secondaryLabel = "Contact & Location",
  className = "",
}: CtaBandProps) {
  return (
    <section className={`section pt-0 ${className}`}>
      <div className="container-page">
        <div
          data-reveal=""
          className="hero-bg relative overflow-hidden rounded-[2rem] border border-brand-gold/25 px-6 py-11 shadow-lift sm:px-10 lg:px-14 lg:py-14"
        >
          <div
            className="ray-lines absolute inset-0 opacity-50"
            aria-hidden="true"
          />
          <div
            className="animate-drift absolute -right-16 -top-24 h-64 w-64 rounded-full bg-brand-magenta/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="animate-drift-late absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-brand-purple/30 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="eyebrow text-brand-gold">{eyebrow}</p>
              <h2 className="mt-3 max-w-2xl font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] text-white">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                {description}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <ButtonLink href={primaryHref} variant="primary">
                {primaryLabel}
              </ButtonLink>
              <ButtonLink
                href={secondaryHref}
                variant="outlineDark"
                withArrow={false}
              >
                {secondaryLabel}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

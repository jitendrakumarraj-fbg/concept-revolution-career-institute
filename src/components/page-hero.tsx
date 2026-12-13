import type { CSSProperties, ReactNode } from "react";
import { BrandMark } from "./brand-mark";
import { Breadcrumbs } from "./breadcrumbs";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  breadcrumb: string;
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-brand-purple/10 bg-brand-ivory">
      <div className="mesh-bg absolute inset-0" aria-hidden="true" />
      <div
        className="ray-lines absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div
        className="animate-drift absolute -right-24 top-6 h-64 w-64 rounded-full border border-brand-gold/25"
        aria-hidden="true"
      />
      <div
        className="animate-drift-late absolute -right-10 top-20 h-32 w-32 rounded-full border border-brand-purple/10"
        aria-hidden="true"
      />

      <div className="container-page relative py-10 sm:py-14 lg:py-16">
        <Breadcrumbs current={breadcrumb} />

        <div className="mt-8 flex items-end justify-between gap-10">
          <div className="hero-enter max-w-3xl">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.6rem)] leading-[1.02] tracking-tight text-brand-ink">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-brand-muted sm:text-lg sm:leading-8">
              {description}
            </p>
            {children ? <div className="mt-7">{children}</div> : null}
          </div>

          <div
            className="hero-enter-scale relative hidden h-44 w-44 shrink-0 place-items-center lg:grid"
            style={{ "--enter-delay": "140ms" } as CSSProperties}
            aria-hidden="true"
          >
            <div className="absolute inset-0 rounded-full border border-brand-gold/40" />
            <div className="absolute inset-3 rounded-full border border-dashed border-brand-purple/25" />
            <div className="absolute inset-7 rounded-full bg-white/70 shadow-soft" />
            <BrandMark
              className="relative h-24 w-24 drop-shadow-[0_12px_20px_rgba(43,13,78,0.18)]"
              idPrefix="page-seal"
            />
            <span className="absolute -bottom-1 rounded-full border border-brand-purple/10 bg-white px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-brand-muted shadow-sm">
              Supaul · Bihar
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

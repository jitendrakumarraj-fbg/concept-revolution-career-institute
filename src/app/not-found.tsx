import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="hero-bg relative overflow-hidden">
      <div className="ray-lines absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="container-page relative flex min-h-[62vh] flex-col items-center justify-center py-16 text-center sm:py-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
          <Icon name="compass" className="h-3.5 w-3.5" />
          404
        </span>
        <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02] text-white">
          This page has wandered off.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-white/70">
          The page you are looking for is not here. Return to the homepage or
          start an admission enquiry instead.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" variant="primary">
            Back to homepage
          </ButtonLink>
          <ButtonLink
            href="/admission"
            variant="outlineDark"
            withArrow={false}
          >
            Admission enquiry
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

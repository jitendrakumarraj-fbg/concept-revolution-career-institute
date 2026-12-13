"use client";

import { useEffect } from "react";
import { ButtonLink } from "@/components/button-link";
import { Icon } from "@/components/icons";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="hero-bg relative overflow-hidden">
      <div className="ray-lines absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="container-page relative flex min-h-[62vh] flex-col items-center justify-center py-16 text-center sm:py-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
          <Icon name="spark" className="h-3.5 w-3.5" />
          Something went wrong
        </span>
        <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02] text-white">
          Let&apos;s try that again.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-white/70">
          An unexpected error interrupted this page. Try again, or return to
          the homepage.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => retry()}
            className="btn-gold group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 text-sm font-bold"
          >
            Try again
            <Icon
              name="arrowRight"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            />
          </button>
          <ButtonLink
            href="/"
            variant="outlineDark"
            withArrow={false}
          >
            Back to homepage
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

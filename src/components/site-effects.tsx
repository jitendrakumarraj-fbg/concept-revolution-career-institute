"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One small client island for site-wide motion:
 *
 * 1. Adds `reveal-ready` only when JavaScript is available, so content is
 *    fully visible without JS.
 * 2. Uses IntersectionObserver to reveal `[data-reveal]` blocks once.
 * 3. Toggles the sticky-header shadow after a small scroll.
 *
 * No animation library is used and nothing here changes document layout.
 */
export function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("reveal-ready");

    const revealAll = () => {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)")
        .forEach((element) => element.classList.add("is-revealed"));
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let observer: IntersectionObserver | null = null;

    if (!reduceMotion) {
      try {
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                observer?.unobserve(entry.target);
              }
            }
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
        );

        document
          .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)")
          .forEach((element) => {
            const rect = element.getBoundingClientRect();
            const alreadyVisible =
              rect.top < window.innerHeight * 0.94 &&
              rect.bottom > window.innerHeight * 0.02;
            if (alreadyVisible) {
              element.classList.add("is-revealed");
            } else {
              observer?.observe(element);
            }
          });
      } catch {
        revealAll();
      }
    } else {
      revealAll();
    }

    let scrolled = window.scrollY > 8;
    root.classList.toggle("page-scrolled", scrolled);

    const onScroll = () => {
      const next = window.scrollY > 8;
      if (next !== scrolled) {
        scrolled = next;
        root.classList.toggle("page-scrolled", next);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}

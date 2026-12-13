import type { CSSProperties } from "react";

/**
 * Stagger a list of revealed cards without shipping an animation library.
 * The value is read by the `--reveal-delay` custom property in globals.css.
 */
export function revealDelay(index: number, step = 70): CSSProperties {
  return {
    "--reveal-delay": `${Math.min(index, 8) * step}ms`,
  } as CSSProperties;
}

/**
 * Stagger hero content on first paint using the `--enter-delay` property
 * consumed by `.hero-enter` and `.hero-enter-scale`.
 */
export function enterDelay(ms: number): CSSProperties {
  return { "--enter-delay": `${ms}ms` } as CSSProperties;
}

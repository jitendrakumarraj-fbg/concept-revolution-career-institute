import Link from "next/link";
import type { Programme, Tone } from "@/lib/site";
import { revealDelay } from "@/lib/reveal";
import { Icon } from "./icons";

const toneStyles: Record<
  Tone,
  { icon: string; glow: string; ring: string }
> = {
  violet: {
    icon: "bg-brand-purple text-white",
    glow: "bg-brand-purple/10",
    ring: "border-brand-purple/10",
  },
  magenta: {
    icon: "bg-brand-magenta text-white",
    glow: "bg-brand-magenta/10",
    ring: "border-brand-magenta/15",
  },
  gold: {
    icon: "bg-brand-gold text-brand-plum",
    glow: "bg-brand-gold/15",
    ring: "border-brand-gold/25",
  },
  plum: {
    icon: "bg-brand-plum text-white",
    glow: "bg-brand-plum/10",
    ring: "border-brand-plum/10",
  },
};

type ProgrammeCardProps = {
  programme: Programme;
  index: number;
};

export function ProgrammeCard({ programme, index }: ProgrammeCardProps) {
  const styles = toneStyles[programme.tone];

  return (
    <article
      data-reveal=""
      style={revealDelay(index)}
      className={`card-lift group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border bg-white p-6 shadow-soft sm:p-7 ${styles.ring}`}
    >
      <div
        className={`absolute -right-12 -top-12 h-36 w-36 rounded-full blur-2xl ${styles.glow}`}
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between">
        <span
          className={`grid h-12 w-12 place-items-center rounded-2xl shadow-sm transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 ${styles.icon}`}
        >
          <Icon name={programme.icon} className="h-6 w-6" />
        </span>
        <span
          aria-hidden="true"
          className="font-display text-3xl leading-none text-brand-purple/15"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <p className="relative mt-6 text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-magenta">
        {programme.kicker}
      </p>
      <h3 className="relative mt-2 font-display text-2xl leading-tight text-brand-ink">
        {programme.title}
      </h3>
      <p className="relative mt-3 text-sm leading-7 text-brand-muted">
        {programme.description}
      </p>

      <ul className="relative mt-5 flex flex-wrap gap-2">
        {programme.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-brand-purple/10 bg-brand-lilac/45 px-2.5 py-1 text-[11px] font-semibold text-brand-plum"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="relative mt-auto pt-6">
        <Link
          href={programme.href}
          className="inline-flex items-center gap-2 rounded-md text-sm font-bold text-brand-purple transition-colors hover:text-brand-magenta"
        >
          Explore pathway
          <Icon
            name="arrowRight"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}

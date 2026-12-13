import { testimonialPlaceholders } from "@/lib/site";
import { Icon } from "./icons";

type TestimonialPlaceholderProps = {
  compact?: boolean;
  className?: string;
};

export function TestimonialPlaceholder({
  compact = false,
  className = "",
}: TestimonialPlaceholderProps) {
  const items = compact
    ? testimonialPlaceholders.slice(0, 2)
    : testimonialPlaceholders;

  return (
    <article
      data-reveal=""
      className={`relative overflow-hidden rounded-[1.5rem] border border-dashed border-brand-purple/25 bg-brand-ivory/70 p-5 sm:p-6 ${className}`}
    >
      <span
        className="pointer-events-none absolute right-4 top-1 font-display text-[4.5rem] leading-none text-brand-gold-deep/20"
        aria-hidden="true"
      >
        &ldquo;
      </span>

      <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-magenta">
        <Icon name="message" className="h-3.5 w-3.5" />
        Testimonial placeholder
      </p>
      <h3 className="mt-3 max-w-md font-display text-xl leading-tight text-brand-ink">
        Student voices will appear here, with consent.
      </h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-brand-muted">
        No review, student name or photograph is shown until a real student or
        guardian supplies it and agrees to publication.
      </p>

      <ul className="mt-4 space-y-1.5">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-2 text-[11px] font-semibold text-brand-muted"
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold-deep/50"
              aria-hidden="true"
            />
            {item.label}
          </li>
        ))}
      </ul>
    </article>
  );
}

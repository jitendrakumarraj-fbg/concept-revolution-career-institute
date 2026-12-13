import type { IconName } from "./icons";
import { revealDelay } from "@/lib/reveal";
import { Icon } from "./icons";

type ValueCardProps = {
  title: string;
  description: string;
  icon: IconName;
  index?: number;
};

export function ValueCard({
  title,
  description,
  icon,
  index,
}: ValueCardProps) {
  return (
    <div
      data-reveal=""
      style={typeof index === "number" ? revealDelay(index) : undefined}
      className="card-lift group relative h-full rounded-[1.5rem] border border-brand-purple/10 bg-white p-6 shadow-soft"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-lilac text-brand-purple transition-colors duration-300 group-hover:bg-brand-purple group-hover:text-white">
          <Icon name={icon} className="h-5 w-5" />
        </span>
        {typeof index === "number" ? (
          <span
            aria-hidden="true"
            className="font-display text-2xl leading-none text-brand-purple/15"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        ) : null}
      </div>
      <h3 className="mt-5 font-display text-xl leading-tight text-brand-ink">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-7 text-brand-muted">{description}</p>
    </div>
  );
}

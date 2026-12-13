import type { ResultPlaceholder } from "@/lib/site";
import { revealDelay } from "@/lib/reveal";
import { Icon } from "./icons";

type ResultPlaceholderCardProps = {
  item: ResultPlaceholder;
  index: number;
  className?: string;
};

export function ResultPlaceholderCard({
  item,
  index,
  className = "",
}: ResultPlaceholderCardProps) {
  const onGold = item.tone === "gold";

  return (
    <article
      data-reveal=""
      style={revealDelay(index)}
      className={`art-${item.tone} art-sheen relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/15 p-5 shadow-lift sm:p-6 ${
        onGold ? "text-brand-plum" : "text-white"
      } ${className}`}
    >
      <div className="ray-lines absolute inset-0 opacity-30" aria-hidden="true" />
      <div
        className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-current opacity-15"
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between gap-3">
        <span
          className={`grid h-11 w-11 place-items-center rounded-xl border ${
            onGold
              ? "border-brand-plum/15 bg-brand-plum/10 text-brand-plum"
              : "border-white/20 bg-white/10 text-white"
          }`}
        >
          <Icon name={item.icon} className="h-5 w-5" />
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.14em] ${
            onGold
              ? "border-brand-plum/20 bg-white/45 text-brand-plum"
              : "border-white/20 bg-brand-plum/45 text-white"
          }`}
        >
          <Icon name="clock" className="h-3 w-3" />
          Placeholder
        </span>
      </div>

      <p
        className={`relative mt-5 text-[10px] font-extrabold uppercase tracking-[0.16em] ${
          onGold ? "text-brand-plum/75" : "text-brand-gold"
        }`}
      >
        {item.state}
      </p>
      <h3 className="relative mt-2 font-display text-2xl leading-tight">
        {item.title}
      </h3>
      <p
        className={`relative mt-2 flex-1 text-sm leading-6 ${
          onGold ? "text-brand-plum/80" : "text-white/75"
        }`}
      >
        {item.description}
      </p>
      <p
        className={`relative mt-4 flex items-center gap-2 border-t pt-3 text-[11px] font-bold ${
          onGold
            ? "border-brand-plum/15 text-brand-plum/75"
            : "border-white/15 text-white/65"
        }`}
      >
        <Icon name="shield" className="h-3.5 w-3.5" />
        Publication requires verification
      </p>
    </article>
  );
}

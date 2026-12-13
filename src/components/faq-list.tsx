import type { Faq } from "@/lib/site";
import { Icon } from "./icons";

type FaqListProps = {
  items: Faq[];
  className?: string;
};

export function FaqList({ items, className = "" }: FaqListProps) {
  return (
    <div
      data-reveal=""
      className={[
        "divide-y divide-brand-purple/10 overflow-hidden rounded-[1.5rem] border border-brand-purple/10 bg-white shadow-soft",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {items.map((item, index) => (
        <details key={item.question} className="faq-item group">
          <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 sm:px-7">
            <span className="w-6 shrink-0 font-display text-sm text-brand-magenta">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="flex-1 text-left text-[15px] font-bold leading-6 text-brand-ink">
              {item.question}
            </span>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-brand-purple/15 bg-brand-lilac/40 text-brand-purple transition-colors group-hover:border-brand-purple/30">
              <Icon name="plus" className="faq-icon h-4 w-4" />
            </span>
          </summary>
          <p className="px-5 pb-5 pl-[3.75rem] pr-10 text-sm leading-7 text-brand-muted sm:px-7 sm:pl-[4.25rem]">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

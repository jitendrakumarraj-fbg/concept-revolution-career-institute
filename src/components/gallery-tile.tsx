import type { Tone } from "@/lib/site";
import { revealDelay } from "@/lib/reveal";
import type { IconName } from "./icons";
import { Icon } from "./icons";

type GalleryTileProps = {
  title: string;
  caption: string;
  icon: IconName;
  tone: Tone;
  aspect: string;
  index?: number;
};

export function GalleryTile({
  title,
  caption,
  icon,
  tone,
  aspect,
  index,
}: GalleryTileProps) {
  const onGold = tone === "gold";

  return (
    <div
      data-reveal=""
      style={typeof index === "number" ? revealDelay(index) : undefined}
      className={`art-${tone} art-sheen group relative overflow-hidden rounded-[1.5rem] border border-white/15 p-5 shadow-lift transition-transform duration-300 hover:-translate-y-1 ${aspect} ${
        onGold ? "text-brand-plum" : "text-white"
      }`}
    >
      <div
        className="ray-lines absolute inset-0 opacity-35"
        aria-hidden="true"
      />
      <div
        className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-current opacity-15"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-12 -left-10 h-36 w-36 rounded-full border border-current opacity-10"
        aria-hidden="true"
      />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full border border-white/20 bg-brand-plum/60 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
            Photo placeholder
          </span>
          <Icon
            name={icon}
            className={`h-5 w-5 transition-transform duration-300 group-hover:scale-110 ${
              onGold ? "text-brand-plum/75" : "text-white/75"
            }`}
          />
        </div>
        <div>
          <h3 className="font-display text-2xl leading-tight">{title}</h3>
          <p
            className={`mt-1 text-[11px] leading-5 ${
              onGold ? "text-brand-plum/80" : "text-white/80"
            }`}
          >
            {caption}
          </p>
        </div>
      </div>
    </div>
  );
}

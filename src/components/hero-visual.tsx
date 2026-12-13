import { BrandMark } from "./brand-mark";
import { Icon, type IconName } from "./icons";

type FloatingCardProps = {
  className: string;
  icon: IconName;
  title: string;
  subtitle: string;
  animation: string;
};

function FloatingCard({
  className,
  icon,
  title,
  subtitle,
  animation,
}: FloatingCardProps) {
  return (
    <div
      className={`absolute hidden w-[10.5rem] items-center gap-2.5 rounded-2xl border border-white/15 bg-white/12 p-2.5 shadow-xl sm:flex ${className} ${animation}`}
    >
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/15 text-brand-gold-soft">
        <Icon name={icon} className="h-4 w-4" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[11px] font-bold leading-tight text-white">
          {title}
        </span>
        <span className="mt-0.5 block truncate text-[9px] leading-tight text-white/60">
          {subtitle}
        </span>
      </span>
    </div>
  );
}

export function HeroVisual() {
  return (
    <div
      className="relative mx-auto w-full max-w-[22rem] sm:max-w-[27rem] lg:max-w-[30rem]"
      aria-hidden="true"
    >
      <div className="absolute inset-[12%] rounded-full bg-brand-magenta/25 blur-3xl" />
      <div className="relative aspect-square">
        <div className="art-plum art-sheen absolute inset-[6%] rounded-full border border-brand-gold/30 shadow-[0_45px_100px_-28px_rgba(0,0,0,0.8)]" />
        <div className="absolute inset-[6%] rounded-full border border-brand-gold/40" />
        <div className="animate-spin-slow absolute inset-[12%] rounded-full border border-dashed border-white/20" />
        <div className="absolute inset-[19%] rounded-full border border-white/10" />
        <div className="absolute inset-[25%] rounded-full bg-brand-violet/40" />

        <div className="absolute inset-0 grid place-items-center">
          <BrandMark
            className="h-[40%] w-[40%] drop-shadow-[0_18px_30px_rgba(0,0,0,0.35)]"
            idPrefix="hero"
          />
        </div>

        <span className="absolute left-[18%] top-[10%] h-1.5 w-1.5 rounded-full bg-brand-gold" />
        <span className="absolute right-[16%] top-[20%] h-2 w-2 rounded-full bg-brand-magenta-bright/80" />
        <span className="absolute bottom-[14%] right-[20%] h-1.5 w-1.5 rounded-full bg-brand-gold-soft" />
        <span className="absolute bottom-[24%] left-[13%] h-2 w-2 rounded-full bg-white/40" />

        <FloatingCard
          className="left-0 top-[16%]"
          icon="book"
          title="School Education"
          subtitle="Classes VI–XII"
          animation="animate-float"
        />
        <FloatingCard
          className="right-0 top-[43%]"
          icon="shield"
          title="Government Exams"
          subtitle="SSC · Railway · BPSC"
          animation="animate-float-late"
        />
        <FloatingCard
          className="bottom-[7%] left-[7%]"
          icon="compass"
          title="Entrance Exams"
          subtitle="Olympiad · NTSE · Navodaya"
          animation="animate-float-later"
        />
      </div>
    </div>
  );
}

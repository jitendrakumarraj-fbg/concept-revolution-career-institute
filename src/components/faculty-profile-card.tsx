import type { FacultyProfile } from "@/lib/site";
import { revealDelay } from "@/lib/reveal";
import { Icon } from "./icons";

type FacultyProfileCardProps = {
  member: FacultyProfile;
  index: number;
};

export function FacultyProfileCard({
  member,
  index,
}: FacultyProfileCardProps) {
  const onGold = member.tone === "gold";

  return (
    <article
      data-reveal=""
      style={revealDelay(index)}
      className="card-lift group overflow-hidden rounded-[1.75rem] border border-brand-purple/10 bg-white shadow-soft"
    >
      <div
        className={`art-${member.tone} art-sheen relative aspect-[5/4] overflow-hidden p-5`}
      >
        <div
          className="ray-lines absolute inset-0 opacity-30"
          aria-hidden="true"
        />
        <div
          className="absolute -right-10 -top-12 h-40 w-40 rounded-full border border-white/15"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-16 -left-8 h-40 w-40 rounded-full border border-current opacity-15"
          aria-hidden="true"
        />

        <div className="relative flex items-start justify-between">
          <span className="rounded-full border border-white/20 bg-brand-plum/60 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
            Draft profile
          </span>
          <span
            aria-hidden="true"
            className={`font-display text-3xl leading-none ${
              onGold ? "text-brand-plum/25" : "text-white/25"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <svg
          viewBox="0 0 120 120"
          className={`absolute bottom-0 left-1/2 h-[70%] w-auto -translate-x-1/2 transition-transform duration-500 group-hover:scale-[1.03] ${
            onGold ? "text-brand-plum/70" : "text-white/85"
          }`}
          aria-hidden="true"
        >
          <circle cx="60" cy="43" r="19" fill="currentColor" opacity="0.9" />
          <path
            d="M22 112c3.5-23 17-36 38-36s34.5 13 38 36"
            fill="currentColor"
            opacity="0.9"
          />
          <circle
            cx="60"
            cy="43"
            r="25"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.35"
          />
        </svg>

        <span
          className={`absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white/95 font-display text-xs shadow-lg ${
            onGold ? "text-brand-plum" : "text-brand-purple"
          }`}
          aria-hidden="true"
        >
          {member.initials}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-magenta">
          <Icon name="badge" className="h-3.5 w-3.5" />
          {member.source}
        </p>
        <h3 className="mt-2 font-display text-xl leading-tight text-brand-ink">
          {member.name}
        </h3>
        <p className="mt-3 text-sm leading-6 text-brand-muted">{member.note}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-brand-purple/10 pt-4">
          {["Designation", "Subject", "Experience", "Photograph"].map(
            (item) => (
              <li
                key={item}
                className="rounded-full border border-brand-purple/10 bg-brand-ivory/70 px-2.5 py-1 text-[10px] font-semibold text-brand-muted"
              >
                {item} · pending
              </li>
            ),
          )}
        </ul>
      </div>
    </article>
  );
}

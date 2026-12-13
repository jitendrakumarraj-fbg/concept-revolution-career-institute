import type { CSSProperties } from "react";
import { draftFaculty } from "@/lib/site";
import { Icon } from "./icons";

const avatarText = {
  violet: "text-white",
  magenta: "text-white",
  gold: "text-brand-plum",
  plum: "text-white",
} as const;

const floatClass = [
  "animate-float-soft",
  "animate-float-soft-late",
  "animate-float-soft-later",
] as const;

export function HeroFacultyStrip() {
  return (
    <div
      className="hero-enter rounded-[1.35rem] border border-white/15 bg-white/[0.06] p-3.5 sm:p-4"
      style={{ "--enter-delay": "540ms" } as CSSProperties}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-gold">
          <Icon name="users" className="h-3.5 w-3.5" />
          Faculty names from the advertisement
        </p>
        <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white/60">
          Details pending verification
        </span>
      </div>

      <ul className="mt-3 grid gap-2 sm:grid-cols-3">
        {draftFaculty.map((member, index) => (
          <li
            key={member.name}
            className={`flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] p-2.5 ${floatClass[index]}`}
          >
            <span
              className={`art-${member.tone} grid h-9 w-9 shrink-0 place-items-center rounded-full font-display text-[11px] font-medium ${avatarText[member.tone]}`}
              aria-hidden="true"
            >
              {member.initials}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-bold text-white">
                {member.name}
              </span>
              <span className="block text-[9px] leading-4 text-white/55">
                Draft profile · photo pending
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

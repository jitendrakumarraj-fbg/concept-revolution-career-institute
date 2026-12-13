import Link from "next/link";
import { draftFaculty } from "@/lib/site";
import { revealDelay } from "@/lib/reveal";
import { ButtonLink } from "./button-link";
import { Icon } from "./icons";
import { SectionHeading } from "./section-heading";

const avatarText = {
  violet: "text-white",
  magenta: "text-white",
  gold: "text-brand-plum",
  plum: "text-white",
} as const;

export function FacultyPreview() {
  return (
    <section className="section border-y border-brand-purple/10 bg-white">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Faculty"
            title={
              <>
                Three names from the advertisement.{" "}
                <span className="text-brand-purple">
                  Details still being verified.
                </span>
              </>
            }
            description="The advertisement prints three faculty names. Their designations, subjects, experience and photographs will be published only after the institute confirms them."
          />
          <ButtonLink
            href="/faculty"
            variant="outline"
            className="shrink-0"
          >
            View faculty
          </ButtonLink>
        </div>

        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {draftFaculty.map((member, index) => (
            <li
              key={member.name}
              data-reveal=""
              style={revealDelay(index)}
              className="card-lift overflow-hidden rounded-[1.5rem] border border-brand-purple/10 bg-brand-ivory/50 shadow-soft"
            >
              <Link
                href="/faculty"
                className="group flex items-center gap-4 p-4 sm:p-5"
              >
                <span
                  className={`art-${member.tone} grid h-16 w-16 shrink-0 place-items-center rounded-2xl font-display text-lg shadow-sm ${avatarText[member.tone]}`}
                  aria-hidden="true"
                >
                  {member.initials}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[0.16em] text-brand-magenta">
                    <Icon name="badge" className="h-3 w-3" />
                    Draft profile
                  </span>
                  <span className="mt-1 block truncate font-display text-lg leading-tight text-brand-ink">
                    {member.name}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-brand-muted">
                    Name from advertisement · details pending
                  </span>
                </span>
                <Icon
                  name="arrowUpRight"
                  className="h-4 w-4 shrink-0 text-brand-purple transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-brand-muted">
          <Icon
            name="check"
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-gold-deep"
          />
          No photograph, qualification, designation or experience has been
          invented for these draft profiles.
        </p>
      </div>
    </section>
  );
}

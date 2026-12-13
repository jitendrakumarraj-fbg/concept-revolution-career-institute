import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { FacultyProfileCard } from "@/components/faculty-profile-card";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ValueCard } from "@/components/value-card";
import { revealDelay } from "@/lib/reveal";
import { pageMetadata } from "@/lib/seo";
import { draftFaculty } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Faculty",
  description:
    "Draft faculty profiles for Concept Revolution Career Institute, Simrahi Bazar, Supaul. Names are taken from the institute's advertisement; designations, subjects, experience and photographs await owner verification.",
  path: "/faculty",
  keywords: ["faculty Concept Revolution Career Institute"],
});

const pendingDetails = [
  {
    title: "Name spelling",
    text: "Each name is reproduced as printed in the advertisement and will be checked against the institute's records.",
    icon: "badge" as const,
  },
  {
    title: "Designation & subject",
    text: "No role, subject or class allocation is claimed until the institute confirms it.",
    icon: "book" as const,
  },
  {
    title: "Experience & qualifications",
    text: "Years of experience, degrees and certifications are not published without documentary confirmation.",
    icon: "award" as const,
  },
  {
    title: "Photograph & consent",
    text: "Official portraits and permission to publish them are still to be supplied by the institute.",
    icon: "camera" as const,
  },
];

const philosophy = [
  {
    title: "Clarity",
    description:
      "The approach this website frames starts with explaining the syllabus and exam expectations in plain terms.",
    icon: "target" as const,
  },
  {
    title: "Consistency",
    description:
      "Regular practice and revision matter more than last-minute preparation.",
    icon: "notebook" as const,
  },
  {
    title: "Confidence",
    description:
      "Students should feel able to ask questions and understand their own progress.",
    icon: "sun" as const,
  },
];

export default function FacultyPage() {
  return (
    <>
      <PageHero
        eyebrow="Faculty"
        title={
          <>
            The people behind{" "}
            <span className="text-brand-purple">the guidance.</span>
          </>
        }
        description="Three names appear in the institute's advertisement. They are shown here as draft profiles while the institute verifies spelling, designations, subjects, experience and photographs."
        breadcrumb="Faculty"
      />

      <section className="section">
        <div className="container-page">
          <div
            data-reveal=""
            className="flex flex-col gap-5 rounded-[1.75rem] border border-brand-gold/30 bg-brand-gold-soft/20 p-5 sm:flex-row sm:items-start sm:p-7"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-gold text-brand-plum">
              <Icon name="badge" className="h-6 w-6" />
            </span>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-gold-deep">
                Draft profiles · verification in progress
              </p>
              <h2 className="mt-2 font-display text-2xl leading-tight text-brand-ink">
                Names from the advertisement. Details still being verified.
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-brand-muted">
                The three names below are reproduced from the institute&apos;s
                advertisement. No photograph, qualification, designation,
                subject allocation or years of experience has been invented for
                this demo. Each field is marked pending until the owner confirms
                it.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {draftFaculty.map((member, index) => (
              <FacultyProfileCard
                key={member.name}
                member={member}
                index={index}
              />
            ))}
          </div>

          <p className="mt-6 flex items-start gap-2 text-xs leading-5 text-brand-muted">
            <Icon
              name="check"
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-gold-deep"
            />
            Faculty publication is gated on owner verification. The profiles
            will be expanded only after the institute supplies confirmed
            details and approved photographs.
          </p>
        </div>
      </section>

      <section className="section border-y border-brand-purple/10 bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
          <SectionHeading
            eyebrow="What is pending"
            title="A profile should be factual before it is polished."
            description="These are the four checks that must be completed before any faculty profile moves from draft to published."
          />

          <ul className="grid gap-4 sm:grid-cols-2">
            {pendingDetails.map((item, index) => (
              <li
                key={item.title}
                data-reveal=""
                style={revealDelay(index)}
                className="rounded-[1.5rem] border border-brand-purple/10 bg-brand-ivory/60 p-5"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-lilac text-brand-purple">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg leading-snug text-brand-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-brand-muted">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Teaching philosophy"
            title="What good guidance should feel like."
            description="These are the principles this website uses to frame the institute's teaching approach. They are not claims about specific faculty members."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {philosophy.map((item, index) => (
              <ValueCard
                key={item.title}
                title={item.title}
                description={item.description}
                icon={item.icon}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Ask about faculty"
        title="Want to know who teaches your course?"
        description="The institute can confirm the subject faculty and batch details for the class or exam you are considering."
        secondaryLabel="Explore programmes"
        secondaryHref="/#programmes"
      />
    </>
  );
}

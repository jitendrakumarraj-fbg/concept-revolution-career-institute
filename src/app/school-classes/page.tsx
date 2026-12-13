import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { pageMetadata } from "@/lib/seo";
import {
  schoolClasses,
  schoolFaqs,
  schoolStages,
} from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "School Classes VI–XII (All Subjects)",
  description:
    "School education for Classes VI to XII in all subjects at Concept Revolution Career Institute, Simrahi Bazar, Supaul.",
  path: "/school-classes",
  keywords: [
    "school classes VI to XII Supaul",
    "class 10 coaching Simrahi",
    "class 12 coaching Supaul",
  ],
});

const stageAccent = {
  violet: "bg-brand-purple text-white",
  magenta: "bg-brand-magenta text-white",
  gold: "bg-brand-gold text-brand-plum",
  plum: "bg-brand-plum text-white",
} as const;

export default function SchoolClassesPage() {
  return (
    <>
      <PageHero
        eyebrow="School education"
        title={
          <>
            Classes VI–XII.{" "}
            <span className="text-brand-purple">All subjects.</span>
          </>
        }
        description="A single school pathway from middle school to senior secondary, as offered in the institute's advertisement."
        breadcrumb="School Classes"
      >
        <div className="flex flex-wrap gap-2">
          {["Class VI to XII", "All subjects", "Simrahi Bazar"].map((item) => (
            <span
              key={item}
              className="rounded-full border border-brand-purple/15 bg-white/70 px-3 py-1.5 text-[11px] font-semibold text-brand-plum"
            >
              {item}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Choose a stage"
            title="A steady path through school."
            description="The advertisement lists all subjects for every class from VI to XII. The stage cards below group that offering into three simple phases."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {schoolStages.map((stage, index) => (
              <article
                key={stage.id}
                id={stage.id}
                className="card-lift scroll-mt-28 rounded-[1.5rem] border border-brand-purple/10 bg-white p-6 shadow-soft sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-2xl ${stageAccent[stage.tone]}`}
                  >
                    <Icon name={stage.icon} className="h-6 w-6" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-display text-3xl leading-none text-brand-purple/15"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-6 text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-magenta">
                  {stage.classes}
                </p>
                <h3 className="mt-2 font-display text-2xl text-brand-ink">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-brand-muted">
                  {stage.description}
                </p>
                <Link
                  href="/admission#enquiry-form"
                  className="group mt-5 inline-flex items-center gap-2 rounded-md text-sm font-bold text-brand-purple transition-colors hover:text-brand-magenta"
                >
                  Enquire about this stage
                  <Icon
                    name="arrowRight"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-brand-purple/10 bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Every class"
            title="Seven classes. One subject promise."
            description="Every class in the advertisement is listed with all subjects. Select a class to begin an enquiry."
          />

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {schoolClasses.map((className) => (
              <Link
                key={className}
                href="/admission#enquiry-form"
                className="group flex min-h-28 flex-col justify-between rounded-2xl border border-brand-purple/10 bg-brand-ivory/60 p-4 transition-colors hover:border-brand-purple/25 hover:bg-brand-lilac/50"
              >
                <span className="font-display text-xl text-brand-ink">
                  {className}
                </span>
                <span className="mt-4 flex items-center justify-between gap-2 text-[11px] font-semibold text-brand-muted">
                  All subjects
                  <Icon
                    name="arrowUpRight"
                    className="h-3.5 w-3.5 text-brand-purple transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}

            <div className="flex min-h-28 flex-col justify-between rounded-2xl border border-brand-gold/30 bg-brand-gold-soft/25 p-4">
              <span className="font-display text-xl text-brand-plum">
                Not sure?
              </span>
              <Link
                href="/admission#enquiry-form"
                className="mt-4 flex items-center justify-between gap-2 text-[11px] font-semibold text-brand-gold-deep"
              >
                Ask the institute
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="mt-8 rounded-[1.5rem] border border-brand-purple/10 bg-brand-lilac/30 p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-magenta">
                  The advertised school offering
                </p>
                <p className="mt-2 font-display text-xl leading-snug text-brand-ink sm:text-2xl">
                  School education for Classes VI to XII, in all subjects.
                </p>
              </div>
              <ButtonLink
                href="/admission#enquiry-form"
                variant="outline"
                className="shrink-0"
              >
                Start an enquiry
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Getting started"
            title="Three simple steps."
            description="A conversation is enough to begin. The institute can confirm the batch and subject details."
          />
          <ol className="mt-10 grid gap-5 lg:grid-cols-3">
            {[
              {
                title: "Tell us the class",
                text: "Share the student's current class and the subjects that need attention.",
              },
              {
                title: "Discuss the requirement",
                text: "The institute can explain the available batch and subject combination.",
              },
              {
                title: "Confirm the next step",
                text: "Once the details are confirmed, the admission process can move forward.",
              },
            ].map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-[1.5rem] border border-brand-purple/10 bg-white p-6 shadow-soft"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-4xl leading-none text-brand-gold/70"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-xl text-brand-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-brand-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section border-t border-brand-purple/10 bg-white">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="School FAQs"
            title="Questions about school classes."
          />
          <FaqList items={schoolFaqs} className="mx-auto mt-10 max-w-3xl" />
        </div>
      </section>

      <CtaBand
        title="Find the right class and batch."
        description="Share the student's class and subject requirement to begin."
      />
    </>
  );
}

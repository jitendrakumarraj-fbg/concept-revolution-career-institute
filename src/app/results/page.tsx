import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { ResultPlaceholderCard } from "@/components/result-placeholder-card";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialPlaceholder } from "@/components/testimonial-placeholder";
import { revealDelay } from "@/lib/reveal";
import { pageMetadata } from "@/lib/seo";
import { resultPlaceholders, resultsFaqs } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Results & Achievements",
  description:
    "Results and achievements for Concept Revolution Career Institute, Simrahi Bazar, Supaul. No verified selection counts, ranks, percentages or testimonials have been supplied, so this page uses clearly labelled placeholders.",
  path: "/results",
  keywords: [
    "Concept Revolution Career Institute results",
    "coaching results Simrahi Bazar",
  ],
});

const publicationSteps = [
  {
    title: "Evidence from the institute",
    text: "A selection list, scorecard or other verified record must be supplied before any achievement is shown.",
  },
  {
    title: "Consent to publish",
    text: "A student's name, photograph or result is published only with the student or guardian's permission.",
  },
  {
    title: "Exam, year and context",
    text: "Each card must name the examination and year so a result cannot be mistaken for a different exam or batch.",
  },
  {
    title: "Counters only when complete",
    text: "Totals, percentages and success rates are added only when the full underlying data is available and verified.",
  },
];

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Results & achievements"
        title={
          <>
            Outcomes worth showing.{" "}
            <span className="text-brand-purple">Evidence still required.</span>
          </>
        }
        description="No verified selection list, rank, percentage or student review has been supplied for this demo. Rather than invent achievement numbers, the page shows clearly labelled placeholders and explains what publication will require."
        breadcrumb="Results & Achievements"
      />

      <section className="section">
        <div className="container-page">
          <div
            data-reveal=""
            className="flex flex-col gap-5 rounded-[1.75rem] border border-brand-gold/30 bg-brand-gold-soft/20 p-5 sm:flex-row sm:items-start sm:p-7"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-gold text-brand-plum">
              <Icon name="shield" className="h-6 w-6" />
            </span>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-gold-deep">
                Content integrity notice
              </p>
              <h2 className="mt-2 font-display text-2xl leading-tight text-brand-ink">
                No result has been invented for this website.
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-brand-muted">
                Selection counts, ranks, percentages, toppers, awards and batch
                statistics are absent because the institute has not yet
                supplied verified data with permission to publish it. The cards
                below are placeholders, not claims.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {resultPlaceholders.map((item, index) => (
              <ResultPlaceholderCard
                key={item.title}
                item={item}
                index={index}
              />
            ))}
          </div>

          <p className="mt-6 flex items-start gap-2 text-xs leading-5 text-brand-muted">
            <Icon
              name="check"
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-gold-deep"
            />
            When verified information arrives, each placeholder will be
            replaced with a named examination, year, outcome and consent note.
            Nothing will be added from guesswork.
          </p>
        </div>
      </section>

      <section className="section border-y border-brand-purple/10 bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Publication standard"
              title="How a result earns its place here."
              description="This is the website's publication sequence. It protects students and keeps every future achievement card traceable to a real record."
            />
            <div className="mt-6 rounded-[1.5rem] border border-brand-purple/10 bg-brand-ivory/60 p-5">
              <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-magenta">
                <Icon name="clock" className="h-3.5 w-3.5" />
                Current status
              </p>
              <p className="mt-2 text-sm leading-7 text-brand-muted">
                Awaiting verified results, examination details and publication
                consent from the institute. No counter is active on this page.
              </p>
            </div>
          </div>

          <ol className="grid gap-4">
            {publicationSteps.map((step, index) => (
              <li
                key={step.title}
                data-reveal=""
                style={revealDelay(index)}
                className="flex gap-4 rounded-[1.5rem] border border-brand-purple/10 bg-white p-5 shadow-soft sm:p-6"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-brand-gold/40 bg-brand-gold-soft/25 font-display text-sm text-brand-gold-deep">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-display text-lg leading-snug text-brand-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-brand-muted">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Student voices"
              title="Testimonials will be real, or they will wait."
              description="A review is only useful if it is genuine. This area stays a labelled placeholder until a student or guardian supplies a quote and agrees to publication."
            />
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {[
                "Real student or guardian quote",
                "Name and photograph only with consent",
                "Course or exam context included",
                "No edited or invented praise",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-6 text-brand-muted"
                >
                  <Icon
                    name="check"
                    className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-gold-deep"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href="/admission" variant="outline" className="mt-7">
              Ask about the institute
            </ButtonLink>
          </div>

          <TestimonialPlaceholder />
        </div>
      </section>

      <section className="section border-t border-brand-purple/10 bg-white">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Results FAQs"
            title="What this page will and will not show."
            description="A short explanation of the placeholder state."
          />
          <FaqList items={resultsFaqs} className="mx-auto mt-10 max-w-3xl" />
        </div>
      </section>

      <CtaBand
        eyebrow="Next step"
        title="A result story begins with a conversation."
        description="If you are considering the institute, ask directly about the course, batch and outcomes that matter to you."
        primaryLabel="Start Admission Enquiry"
        secondaryLabel="Contact & Location"
      />
    </>
  );
}

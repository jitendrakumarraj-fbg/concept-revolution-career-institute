import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { FacultyPreview } from "@/components/faculty-preview";
import { FaqList } from "@/components/faq-list";
import { GalleryTile } from "@/components/gallery-tile";
import { HeroFacultyStrip } from "@/components/hero-faculty-strip";
import { HeroVisual } from "@/components/hero-visual";
import { HindiMessage } from "@/components/hindi-message";
import { Icon } from "@/components/icons";
import { ProgrammeCard } from "@/components/programme-card";
import { ResultPlaceholderCard } from "@/components/result-placeholder-card";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialPlaceholder } from "@/components/testimonial-placeholder";
import { ValueCard } from "@/components/value-card";
import { enterDelay, revealDelay } from "@/lib/reveal";
import { pageMetadata } from "@/lib/seo";
import {
  galleryGroups,
  homeFaqs,
  programmes,
  resultPlaceholders,
  site,
  whyUs,
} from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: `${site.name} | ${site.tagline}`,
  absoluteTitle: `${site.name} | ${site.tagline}`,
  description: site.description,
  path: "/",
});

const galleryPreviewItems = galleryGroups
  .flatMap((group) => group.items)
  .slice(0, 4);

const verificationNotes = [
  "Selection lists only after written confirmation",
  "No ranking, percentage or count is invented",
  "Testimonials require student or guardian consent",
  "Every figure is sourced before publication",
];

export default function HomePage() {
  return (
    <>
      <section className="hero-bg hero-animated relative overflow-hidden text-white">
        <div
          className="ray-lines absolute inset-0 opacity-50"
          aria-hidden="true"
        />
        <div
          className="animate-drift absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-brand-magenta/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="animate-drift-late absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-gold/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-page relative py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
            <div>
              <p
                className="hero-enter inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/80 sm:text-[11px]"
                style={enterDelay(0)}
              >
                <Icon
                  name="mapPin"
                  className="h-3.5 w-3.5 text-brand-gold"
                />
                Simrahi Bazar · Supaul · Bihar
              </p>

              <h1
                className="hero-enter mt-6 max-w-3xl font-display text-[clamp(2.85rem,7.2vw,5.25rem)] leading-[0.98] tracking-tight text-white"
                style={enterDelay(90)}
              >
                <span className="sr-only">{site.name} — </span>
                A Ray of <span className="gold-text">Shine</span>
                <br className="hidden sm:block" /> to Your Career
              </h1>

              <p
                lang="hi"
                className="hero-enter mt-5 max-w-xl font-hindi text-[15px] leading-8 text-brand-gold-soft/90 sm:text-base"
                style={enterDelay(180)}
              >
                नव विकसित भारत में अब शिक्षा के लिए पटना, कोटा एवं दिल्ली जाने
                की कोई आवश्यकता नहीं है।
              </p>

              <p
                className="hero-enter mt-3 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8"
                style={enterDelay(240)}
              >
                School education for Classes VI–XII, government exam
                preparation and entrance exam guidance — at one Simrahi Bazar
                address.
              </p>

              <div
                className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row"
                style={enterDelay(320)}
              >
                <ButtonLink href="/admission" size="lg">
                  Admission Enquiry
                </ButtonLink>
                <ButtonLink
                  href="#programmes"
                  variant="outlineDark"
                  size="lg"
                  withArrow={false}
                >
                  Explore Courses
                </ButtonLink>
              </div>

              <div
                className="hero-enter mt-8 flex flex-wrap gap-2"
                style={enterDelay(400)}
              >
                {[
                  "Classes VI–XII",
                  "All subjects",
                  "SSC · Railway · BPSC TRE",
                  "Olympiad · NTSE · Navodaya",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white/70 sm:text-[11px]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="hero-enter-scale relative lg:pl-2"
              style={enterDelay(200)}
            >
              <HeroVisual />
            </div>
          </div>

          <div className="mt-10 lg:mt-12">
            <HeroFacultyStrip />
          </div>
        </div>
      </section>

      <section className="section relative overflow-hidden">
        <div
          className="dot-grid absolute inset-y-0 left-0 hidden w-1/3 opacity-40 lg:block"
          aria-hidden="true"
        />
        <div className="container-page relative grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="The institute"
              title={
                <>
                  A local institute with a{" "}
                  <span className="text-brand-purple">wider horizon.</span>
                </>
              }
              description="Concept Revolution Career Institute brings three pathways together at Simrahi Bazar: school education, government exam preparation and entrance exam guidance."
            />
            <p className="mt-5 max-w-2xl text-base leading-7 text-brand-muted">
              The institute&apos;s advertisement carries a clear idea — ambitious
              preparation should not require leaving home. That idea shapes a
              straightforward, locally rooted place to begin the next academic
              or exam chapter.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="/about" variant="outline">
                Read the institute introduction
              </ButtonLink>
              <Link
                href="/why-choose-us"
                className="group inline-flex items-center gap-2 rounded-md px-1 py-2 text-sm font-bold text-brand-purple transition-colors hover:text-brand-magenta"
              >
                Why choose us
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          <div
            data-reveal="left"
            style={revealDelay(1)}
            className="relative"
          >
            <div
              className="absolute -inset-4 rounded-[2.25rem] bg-brand-lilac/70 blur-xl"
              aria-hidden="true"
            />
            <div className="relative rounded-[2rem] border border-brand-purple/10 bg-white p-6 shadow-lift sm:p-8">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-purple text-white shadow-sm">
                  <Icon name="mapPin" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-magenta">
                    Find us here
                  </p>
                  <p className="mt-2 text-lg font-bold leading-7 text-brand-ink">
                    {site.address.full}
                  </p>
                </div>
              </div>

              <dl className="mt-7 grid grid-cols-3 divide-x divide-brand-purple/10 rounded-2xl border border-brand-purple/10 bg-brand-ivory/70 py-4 text-center">
                <div className="px-2">
                  <dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-brand-muted">
                    School
                  </dt>
                  <dd className="mt-1 font-display text-xl text-brand-ink">
                    VI–XII
                  </dd>
                </div>
                <div className="px-2">
                  <dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-brand-muted">
                    Govt exams
                  </dt>
                  <dd className="mt-1 font-display text-xl text-brand-ink">
                    05
                  </dd>
                </div>
                <div className="px-2">
                  <dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-brand-muted">
                    Entrance
                  </dt>
                  <dd className="mt-1 font-display text-xl text-brand-ink">
                    07
                  </dd>
                </div>
              </dl>

              <p className="mt-5 text-xs leading-5 text-brand-muted">
                The institute&apos;s advertisement lists all three pathways at
                the same Simrahi Bazar address.
              </p>

              <Link
                href="/contact"
                className="group mt-4 inline-flex items-center gap-2 rounded-md text-sm font-bold text-brand-purple transition-colors hover:text-brand-magenta"
              >
                Contact &amp; location
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="programmes"
        className="section scroll-mt-24 border-y border-brand-purple/10 bg-white"
      >
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Academic pathways"
              title="One institute. Three directions."
              description="Whether a student is building school fundamentals, preparing for a government recruitment exam or aiming for a competitive entrance test, the institute's advertisement sets out a route."
            />
            <ButtonLink
              href="/admission"
              variant="outline"
              className="shrink-0"
            >
              Find your pathway
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {programmes.map((programme, index) => (
              <ProgrammeCard
                key={programme.title}
                programme={programme}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <HindiMessage />

      <FacultyPreview />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Results & voices"
              title={
                <>
                  Real outcomes,{" "}
                  <span className="text-brand-purple">
                    once they are verified.
                  </span>
                </>
              }
              description="This demo does not publish selection counts, ranks, percentages or student reviews without evidence and consent. The results page explains exactly what is still pending."
            />

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {verificationNotes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-2.5 text-sm leading-6 text-brand-muted"
                >
                  <Icon
                    name="check"
                    className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-gold-deep"
                  />
                  {note}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="/results" variant="outline">
                Visit Results &amp; Achievements
              </ButtonLink>
              <Link
                href="/admission"
                className="group inline-flex items-center gap-2 rounded-md px-1 py-2 text-sm font-bold text-brand-purple transition-colors hover:text-brand-magenta"
              >
                Ask about outcomes
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <ResultPlaceholderCard
              item={resultPlaceholders[0]}
              index={0}
            />
            <TestimonialPlaceholder compact className="sm:mt-6 lg:mt-0" />
          </div>
        </div>
      </section>

      <section className="section border-y border-brand-purple/10 bg-white">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Gallery"
              title="A look around, once the photographs arrive."
              description="Official institute, classroom and faculty photographs will replace these labelled frames. No stock or AI-generated campus image is used."
            />
            <ButtonLink href="/gallery" variant="outline" className="shrink-0">
              Open gallery
            </ButtonLink>
          </div>

          <div className="mt-10 columns-2 gap-3 sm:gap-4 lg:columns-4">
            {galleryPreviewItems.map((item, index) => (
              <div
                key={item.title}
                className="mb-3 break-inside-avoid sm:mb-4"
              >
                <GalleryTile
                  title={item.title}
                  caption={item.caption}
                  icon={item.icon}
                  tone={item.tone}
                  aspect={item.aspect}
                  index={index}
                />
              </div>
            ))}
          </div>

          <p className="mt-6 flex items-start gap-2 text-xs leading-5 text-brand-muted">
            <Icon
              name="camera"
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-gold-deep"
            />
            Faculty photographs are also pending. The gallery uses designed
            placeholders rather than invented or borrowed images.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Why Concept Revolution"
              title={
                <>
                  A wider horizon,{" "}
                  <span className="text-brand-purple">
                    without leaving home.
                  </span>
                </>
              }
              description="The institute's message is simple: quality learning should be within reach of students in Simrahi Bazar and the surrounding communities."
            />
            <ButtonLink
              href="/why-choose-us"
              variant="outline"
              className="mt-6"
            >
              See all six reasons
            </ButtonLink>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {whyUs.slice(0, 4).map((reason, index) => (
              <ValueCard
                key={reason.title}
                title={reason.title}
                description={reason.description}
                icon={reason.icon}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-brand-purple/10 bg-white">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Questions, answered"
            title="A few useful answers."
            description="The essentials about classes, exams, results and location."
          />
          <FaqList items={homeFaqs} className="mx-auto mt-10 max-w-3xl" />
          <div className="mt-7 text-center">
            <Link
              href="/admission"
              className="group inline-flex items-center gap-2 rounded-md text-sm font-bold text-brand-purple transition-colors hover:text-brand-magenta"
            >
              Still have a question? Start an enquiry
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Begin with a conversation."
        description="Share the class or exam goal that matters right now. The institute can guide the next step."
      />
    </>
  );
}

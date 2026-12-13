import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { HindiMessage } from "@/components/hindi-message";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ValueCard } from "@/components/value-card";
import { pageMetadata } from "@/lib/seo";
import { site, whyUs } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Why Choose Us",
  description:
    "Why choose Concept Revolution Career Institute: Classes VI–XII in all subjects, five government exam pathways, seven entrance exam pathways and one local address in Supaul.",
  path: "/why-choose-us",
  keywords: [
    "why choose Concept Revolution Career Institute",
    "coaching institute Simrahi Bazar",
  ],
});

export default function WhyChooseUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Why choose us"
        title={
          <>
            A local choice with a{" "}
            <span className="text-brand-purple">wider horizon.</span>
          </>
        }
        description="Six reasons drawn from what the institute's advertisement actually offers — no results, rankings or student-count claims."
        breadcrumb="Why Choose Us"
      >
        <div className="flex flex-wrap gap-2">
          {[
            "School + government + entrance",
            "Classes VI–XII",
            "Simrahi Bazar, Supaul",
          ].map((item) => (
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
            eyebrow="The reasons"
            title="Six practical reasons to start here."
            description="Each reason is grounded in the institute's advertised offering or its location. Nothing here is a performance guarantee."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((reason, index) => (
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

      <section className="section border-y border-brand-purple/10 bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Why local matters"
              title="Ambition should not need a one-way ticket."
              description="The institute's advertisement makes a direct case for learning close to home. These are the practical implications for a family."
            />
            <ul className="mt-8 space-y-4">
              {[
                {
                  title: "Less relocation",
                  text: "The core message is that students can prepare for their next milestone without moving to Patna, Kota or Delhi.",
                },
                {
                  title: "Multiple goals, one address",
                  text: "School education, government exams and entrance exams are listed together at the same Simrahi Bazar location.",
                },
                {
                  title: "A clearer first conversation",
                  text: "The admission page asks for the class or exam goal in one place, so the institute can respond with the right context.",
                },
              ].map((item, index) => (
                <li key={item.title} className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-brand-gold/40 bg-brand-gold-soft/25 font-display text-sm text-brand-gold-deep">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg leading-snug text-brand-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-brand-muted">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.mapsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-2 rounded-md text-sm font-bold text-brand-purple transition-colors hover:text-brand-magenta"
            >
              <Icon name="mapPin" className="h-4 w-4" />
              Open the address in Google Maps
              <Icon
                name="arrowUpRight"
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <div className="relative">
            <div
              className="absolute -inset-4 rounded-[2.25rem] bg-brand-lilac/70 blur-xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-brand-purple/10 bg-white p-6 shadow-lift sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-purple text-white">
                  <Icon name="building" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-magenta">
                    The institute
                  </p>
                  <p className="mt-1 font-display text-xl text-brand-ink">
                    {site.shortName}
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-7 text-brand-muted">
                {site.address.full}
              </p>
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-brand-purple/10 pt-5 text-center">
                <div>
                  <p className="font-display text-2xl text-brand-ink">05</p>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-brand-muted">
                    Govt exams
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl text-brand-ink">07</p>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-brand-muted">
                    Entrance
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl text-brand-ink">VI–XII</p>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-brand-muted">
                    School
                  </p>
                </div>
              </div>
              <p className="mt-5 text-xs leading-5 text-brand-muted">
                The counts refer to the examination pathways named in the
                institute&apos;s advertisement, not student numbers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <HindiMessage eyebrow="The idea in the institute's own words" />

      <CtaBand
        title="See if the institute fits the goal."
        description="Start with the class or examination that is relevant right now."
        secondaryLabel="Read about the institute"
        secondaryHref="/about"
      />
    </>
  );
}

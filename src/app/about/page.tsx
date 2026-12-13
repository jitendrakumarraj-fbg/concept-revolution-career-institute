import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { HindiMessage } from "@/components/hindi-message";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ValueCard } from "@/components/value-card";
import { pageMetadata } from "@/lib/seo";
import { site, values } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Institute Introduction",
  description:
    "Learn about Concept Revolution Career Institute in Simrahi Bazar, Supaul — school education for Classes VI–XII, government exam preparation and entrance exam guidance.",
  path: "/about",
  keywords: [
    "about Concept Revolution Career Institute",
    "coaching institute Supaul Bihar",
  ],
});

const facts = [
  {
    icon: "mapPin" as const,
    label: "Location",
    value: site.address.full,
  },
  {
    icon: "book" as const,
    label: "School education",
    value: "Classes VI–XII · All subjects",
  },
  {
    icon: "shield" as const,
    label: "Government exams",
    value: "SSC · Railway · BPSC TRE · Bihar Daroga · Bihar Police",
  },
  {
    icon: "compass" as const,
    label: "Entrance exams",
    value:
      "Olympiad · NTSE · Polytechnic · Paramedical · Sainik School · Navodaya · Simultala",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Institute introduction"
        title={
          <>
            Rooted in Simrahi. Ready for{" "}
            <span className="text-brand-purple">what comes next.</span>
          </>
        }
        description="Concept Revolution Career Institute brings school education, government exam preparation and entrance exam guidance together in Simrahi Bazar, Supaul."
        breadcrumb="Institute Introduction"
      >
        <div className="flex flex-wrap gap-2">
          {["Classes VI–XII", "All subjects", "Supaul, Bihar"].map((item) => (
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
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="The story"
              title="A local institute with a clear purpose."
            />
            <div className="mt-6 space-y-5 text-base leading-8 text-brand-muted">
              <p>
                Concept Revolution Career Institute is a coaching institute at
                NH-57, Machhli Market, Simrahi Bazar, Supaul, Bihar. Its
                advertisement describes three broad pathways: school education
                for Classes VI to XII in all subjects, preparation for
                government job examinations, and preparation for entrance
                examinations.
              </p>
              <p>
                The institute&apos;s message reflects a simple conviction:
                students should not have to leave their home region simply to
                find good teaching. The website is built around that idea —
                clear pathways, local access and a direct way to enquire.
              </p>
              <p>
                School, government exam and entrance exam preparation share one
                address. That breadth is the institute&apos;s defining idea and
                the starting point for every page on this website.
              </p>
            </div>

            <div className="mt-8 rounded-[1.5rem] border border-brand-gold/30 bg-brand-gold-soft/20 p-5 sm:p-6">
              <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-gold-deep">
                <Icon name="star" className="h-3.5 w-3.5" />
                A note on this website
              </p>
              <p className="mt-2 text-sm leading-7 text-brand-muted">
                This website presents information from the institute&apos;s
                advertisement. Faculty profiles, batch schedules, fees and
                contact actions are being confirmed with the institute before
                final publication.
              </p>
            </div>
          </div>

          <div className="relative">
            <div
              className="absolute -inset-4 rounded-[2.25rem] bg-brand-lilac/70 blur-xl"
              aria-hidden="true"
            />
            <div className="relative rounded-[2rem] border border-brand-purple/10 bg-white p-6 shadow-lift sm:p-8">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-magenta">
                At a glance
              </p>
              <dl className="mt-5 space-y-5">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-lilac text-brand-purple">
                      <Icon name={fact.icon} className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-muted">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold leading-6 text-brand-ink">
                        {fact.value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
              <ButtonLink
                href="/admission"
                variant="outline"
                className="mt-7 w-full"
              >
                Start an admission enquiry
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-brand-purple/10 bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we stand for"
            title="Four ideas that shape the institute."
            description="These values describe the intent behind the institute's advertised offering. They are not performance claims or result guarantees."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <ValueCard
                key={value.title}
                title={value.title}
                description={value.description}
                icon={value.icon}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <HindiMessage />

      <CtaBand
        title="Get to know the institute."
        description="Explore the three pathways or begin an admission conversation."
        secondaryLabel="Explore programmes"
        secondaryHref="/#programmes"
      />
    </>
  );
}

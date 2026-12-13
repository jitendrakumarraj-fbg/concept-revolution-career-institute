import type { Metadata } from "next";
import Link from "next/link";
import { CourseCard } from "@/components/course-card";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { pageMetadata } from "@/lib/seo";
import { governmentExams, governmentFaqs } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Government Exam Preparation",
  description:
    "Government exam preparation for SSC, Railway, BPSC TRE, Bihar Daroga and Bihar Police at Concept Revolution Career Institute, Simrahi Bazar, Supaul.",
  path: "/government-exams",
  keywords: [
    "SSC coaching Supaul",
    "Railway exam coaching Simrahi",
    "BPSC TRE preparation",
    "Bihar Daroga coaching",
    "Bihar Police coaching",
  ],
});

export default function GovernmentExamsPage() {
  return (
    <>
      <PageHero
        eyebrow="Government exam preparation"
        title={
          <>
            Prepare for the exam.{" "}
            <span className="text-brand-purple">Stay rooted in Supaul.</span>
          </>
        }
        description="The institute's advertisement lists preparation for five government examination pathways — from staff selection and railways to teaching and police recruitment."
        breadcrumb="Government Exam Courses"
      >
        <div className="flex flex-wrap gap-2">
          {["SSC", "Railway", "BPSC TRE", "Bihar Daroga", "Bihar Police"].map(
            (item) => (
              <span
                key={item}
                className="rounded-full border border-brand-purple/15 bg-white/70 px-3 py-1.5 text-[11px] font-semibold text-brand-plum"
              >
                {item}
              </span>
            ),
          )}
        </div>
      </PageHero>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="The pathways"
            title="Five government exam routes."
            description="Each course below is named in the institute's advertisement. Batch schedules, syllabus coverage and current eligibility details can be confirmed with the institute."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {governmentExams.map((course, index) => (
              <CourseCard
                key={course.name}
                course={course}
                index={index}
              />
            ))}

            <div className="flex flex-col justify-between rounded-[1.5rem] border border-brand-gold/30 bg-brand-gold-soft/25 p-6">
              <div>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gold text-brand-plum">
                  <Icon name="message" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl text-brand-plum">
                  Not sure which exam to start with?
                </h3>
                <p className="mt-2 text-sm leading-7 text-brand-plum/70">
                  Share the recruitment you are targeting and your current
                  preparation stage.
                </p>
              </div>
              <Link
                href="/admission#enquiry-form"
                className="group mt-5 inline-flex items-center gap-2 self-start rounded-md text-[13px] font-bold text-brand-gold-deep transition-colors hover:text-brand-plum"
              >
                Ask the institute
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-brand-purple/10 bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <SectionHeading
            eyebrow="Before you choose"
            title="Start with the right questions."
            description="A clear starting point makes the preparation conversation more useful. Keep these three questions in mind."
          />

          <ol className="grid gap-4">
            {[
              {
                title: "Which recruitment are you targeting?",
                text: "SSC, Railway, BPSC TRE, Bihar Daroga and Bihar Police each have a different examination pattern.",
              },
              {
                title: "What does the current notification say?",
                text: "Eligibility, dates and selection stages can change. Confirm the latest official notification before applying.",
              },
              {
                title: "Where are you in your preparation?",
                text: "A beginner, a repeat aspirant and a working professional may need different batch conversations.",
              },
            ].map((item, index) => (
              <li
                key={item.title}
                className="flex gap-4 rounded-[1.5rem] border border-brand-purple/10 bg-brand-ivory/60 p-5"
              >
                <span className="font-display text-2xl leading-none text-brand-gold-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg leading-snug text-brand-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-brand-muted">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-3xl rounded-[1.5rem] border border-brand-purple/10 bg-white p-6 shadow-soft sm:p-7">
            <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-magenta">
              <Icon name="check" className="h-3.5 w-3.5" />
              Please note
            </p>
            <p className="mt-2 text-sm leading-7 text-brand-muted">
              This website does not publish eligibility rules, examination
              dates, batch timings or fees. Those details should be confirmed
              directly with the institute and the relevant official
              examination authority.
            </p>
          </div>

          <SectionHeading
            align="center"
            eyebrow="Government exam FAQs"
            title="Questions about exam preparation."
            className="mt-14"
          />
          <FaqList items={governmentFaqs} className="mx-auto mt-10 max-w-3xl" />
        </div>
      </section>

      <CtaBand
        title="Turn an exam goal into a plan."
        description="Tell the institute which recruitment you are targeting and where you are starting from."
      />
    </>
  );
}

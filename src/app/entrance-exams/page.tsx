import type { Metadata } from "next";
import Link from "next/link";
import { CourseCard } from "@/components/course-card";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { pageMetadata } from "@/lib/seo";
import { entranceExams, entranceFaqs } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Entrance Exam Preparation",
  description:
    "Entrance exam preparation for Olympiad, NTSE, Polytechnic, Paramedical, Sainik School, Navodaya and Simultala at Concept Revolution Career Institute, Supaul.",
  path: "/entrance-exams",
  keywords: [
    "Olympiad coaching Supaul",
    "NTSE preparation Simrahi",
    "Navodaya coaching Supaul",
    "Simultala entrance preparation",
    "Sainik School coaching",
  ],
});

export default function EntranceExamsPage() {
  return (
    <>
      <PageHero
        eyebrow="Entrance exam preparation"
        title={
          <>
            Aim higher.{" "}
            <span className="text-brand-purple">Begin closer to home.</span>
          </>
        }
        description="Seven entrance pathways from the institute's advertisement — spanning school competitions, polytechnic and paramedical courses, and residential school selection."
        breadcrumb="Entrance Exam Courses"
      >
        <div className="flex flex-wrap gap-2">
          {[
            "Olympiad",
            "NTSE",
            "Polytechnic",
            "Paramedical",
            "Sainik School",
            "Navodaya",
            "Simultala",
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
            eyebrow="The pathways"
            title="Seven entrance exam routes."
            description="Each course below is named in the institute's advertisement. Eligibility, age limits and current exam patterns should be confirmed before applying."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {entranceExams.map((course, index) => (
              <CourseCard
                key={course.name}
                course={course}
                index={index}
              />
            ))}

            <div className="flex flex-col justify-between rounded-[1.5rem] border border-brand-gold/30 bg-brand-gold-soft/25 p-6">
              <div>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gold text-brand-plum">
                  <Icon name="spark" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl text-brand-plum">
                  Two pathways, one conversation.
                </h3>
                <p className="mt-2 text-sm leading-7 text-brand-plum/70">
                  School classes and entrance preparation can be discussed
                  together for the same student.
                </p>
              </div>
              <Link
                href="/admission#enquiry-form"
                className="group mt-5 inline-flex items-center gap-2 self-start rounded-md text-[13px] font-bold text-brand-gold-deep transition-colors hover:text-brand-plum"
              >
                Start an enquiry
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
            eyebrow="A useful reminder"
            title="Eligibility changes. Verify before you apply."
            description="Entrance examinations can revise age limits, eligibility and selection stages. This website does not replace the official notification."
          />

          <div className="grid gap-4">
            {[
              {
                icon: "check" as const,
                title: "Check the current notification",
                text: "Use the official examination authority's latest notification for dates, eligibility and selection stages.",
              },
              {
                icon: "target" as const,
                title: "Match the exam to the student",
                text: "Class level, age and academic goal determine which entrance pathway is appropriate.",
              },
              {
                icon: "message" as const,
                title: "Confirm the batch with the institute",
                text: "Batch availability, subject coverage and schedules should be confirmed directly with the institute.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-[1.5rem] border border-brand-purple/10 bg-brand-ivory/60 p-5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-lilac text-brand-purple">
                  <Icon name={item.icon} className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h3 className="font-display text-lg leading-snug text-brand-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-brand-muted">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Entrance exam FAQs"
            title="Questions about entrance preparation."
          />
          <FaqList items={entranceFaqs} className="mx-auto mt-10 max-w-3xl" />
        </div>
      </section>

      <CtaBand
        title="Give the next milestone a direction."
        description="Share the student's class and the entrance exam of interest to start the conversation."
      />
    </>
  );
}

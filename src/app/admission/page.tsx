import type { Metadata } from "next";
import Link from "next/link";
import { AdmissionForm } from "@/components/admission-form";
import { FaqList } from "@/components/faq-list";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { pageMetadata } from "@/lib/seo";
import {
  admissionFaqs,
  formatPhone,
  site,
  telHref,
} from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Admission Enquiry",
  description:
    "Start an admission enquiry for school classes, government exam preparation or entrance exam guidance at Concept Revolution Career Institute, Simrahi Bazar, Supaul.",
  path: "/admission",
  keywords: ["admission enquiry Concept Revolution Career Institute"],
});

const steps = [
  {
    title: "Share the details",
    text: "Add the student's name, current class and the course or exam pathway of interest.",
  },
  {
    title: "Discuss the requirement",
    text: "The institute can respond with the relevant course and batch information.",
  },
  {
    title: "Confirm the next step",
    text: "Once the details are clear, the admission process can move forward.",
  },
];

export default function AdmissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Admission enquiry"
        title={
          <>
            Let&apos;s find the{" "}
            <span className="text-brand-purple">right starting point.</span>
          </>
        }
        description="Share the student's name, current class and the course or exam pathway you are interested in. The institute can then follow up with the relevant information."
        breadcrumb="Admission Enquiry"
      >
        <div className="flex flex-wrap gap-2">
          {["School classes", "Government exams", "Entrance exams"].map(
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
        <div className="container-page grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-10">
          <div className="space-y-5">
            <div className="rounded-[1.5rem] border border-brand-purple/10 bg-white p-5 shadow-soft sm:p-6">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-magenta">
                What happens next
              </p>
              <ol className="mt-5 space-y-5">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-3.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-brand-gold/40 bg-brand-gold-soft/25 font-display text-sm text-brand-gold-deep">
                      {index + 1}
                    </span>
                    <div>
                      <h2 className="font-display text-lg leading-snug text-brand-ink">
                        {step.title}
                      </h2>
                      <p className="mt-1 text-sm leading-6 text-brand-muted">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-[1.5rem] border border-brand-purple/10 bg-white p-5 shadow-soft sm:p-6">
              <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-magenta">
                <Icon name="notebook" className="h-3.5 w-3.5" />
                Helpful details
              </p>
              <ul className="mt-4 space-y-2.5">
                {[
                  "The student's full name",
                  "Parent or guardian name (optional)",
                  "The student's current class",
                  "The course or exam pathway of interest",
                  "A mobile number the institute can use to respond",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-6 text-brand-muted"
                  >
                    <Icon
                      name="check"
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-purple"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.5rem] border border-brand-gold/30 bg-brand-gold-soft/20 p-5 sm:p-6">
              <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-gold-deep">
                <Icon name="phone" className="h-3.5 w-3.5" />
                Prefer to speak?
              </p>
              <div className="mt-3 space-y-1.5">
                {site.phones.map((phone) =>
                  site.contactVerified ? (
                    <a
                      key={phone}
                      href={telHref(phone)}
                      className="block text-base font-bold text-brand-plum transition-colors hover:text-brand-magenta"
                    >
                      {formatPhone(phone)}
                    </a>
                  ) : (
                    <p
                      key={phone}
                      className="text-base font-bold text-brand-plum"
                    >
                      {formatPhone(phone)}
                    </p>
                  ),
                )}
              </div>
              <p className="mt-3 text-xs leading-5 text-brand-muted">
                {site.contactVerified
                  ? "Call the institute to discuss the enquiry directly."
                  : "The numbers are from the institute's advertisement. Call and WhatsApp actions will be enabled after owner verification."}
              </p>
              <Link
                href="/contact"
                className="group mt-3 inline-flex items-center gap-2 rounded-md text-sm font-bold text-brand-purple transition-colors hover:text-brand-magenta"
              >
                Contact &amp; location
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          <div
            id="enquiry-form"
            className="order-first scroll-mt-28 rounded-[1.75rem] border border-brand-purple/10 bg-white p-5 shadow-lift sm:p-7 lg:order-none"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-brand-purple/10 pb-5">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-magenta">
                  Admission enquiry form
                </p>
                <h2 className="mt-2 font-display text-[clamp(1.8rem,3.5vw,2.4rem)] leading-tight text-brand-ink">
                  Tell us where to begin.
                </h2>
              </div>
              <span className="rounded-full border border-brand-gold/40 bg-brand-gold-soft/25 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-brand-gold-deep">
                Demo form
              </span>
            </div>

            <p className="mt-5 text-sm leading-7 text-brand-muted">
              Use this form to preview the admission journey. It validates your
              details in the browser but does not transmit them yet.
            </p>

            <div className="mt-6">
              <AdmissionForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-brand-purple/10 bg-white">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Admission FAQs"
            title="Before you begin."
            description="A few practical answers about the enquiry process."
          />
          <FaqList items={admissionFaqs} className="mx-auto mt-10 max-w-3xl" />
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-6 text-brand-muted">
            Need the address or contact details?{" "}
            <Link
              href="/contact"
              className="font-bold text-brand-purple underline decoration-brand-gold/60 decoration-2 underline-offset-4 transition-colors hover:text-brand-magenta"
            >
              Visit the contact page
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}

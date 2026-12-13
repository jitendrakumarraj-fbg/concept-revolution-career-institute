import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { GalleryTile } from "@/components/gallery-tile";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { revealDelay } from "@/lib/reveal";
import { pageMetadata } from "@/lib/seo";
import { facultyGalleryItems, galleryGroups } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Institute Gallery",
  description:
    "The Concept Revolution Career Institute gallery will feature official institute, classroom and faculty photographs. This demo uses clearly labelled placeholders instead of stock or AI images.",
  path: "/gallery",
  keywords: ["Concept Revolution Career Institute photos"],
});

const gallerySections = [
  ...galleryGroups,
  {
    id: "faculty",
    title: "Faculty gallery",
    description:
      "Portraits of the three faculty members named in the advertisement will appear here once official photographs and publication permission are supplied.",
    items: facultyGalleryItems,
  },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Institute gallery"
        title={
          <>
            A glimpse of{" "}
            <span className="text-brand-purple">what&apos;s to come.</span>
          </>
        }
        description="Official institute, classroom and faculty photographs will be added here. This demo uses designed placeholders rather than stock or AI-generated images."
        breadcrumb="Institute Gallery"
      />

      <section className="section">
        <div className="container-page">
          <div
            data-reveal=""
            className="flex flex-col gap-5 rounded-[1.75rem] border border-brand-purple/10 bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-6"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-lilac text-brand-purple">
                <Icon name="camera" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-magenta">
                  Photo policy
                </p>
                <p className="mt-1 max-w-2xl text-sm leading-7 text-brand-muted">
                  No stock photograph or AI-generated scene is used to
                  represent the campus. Each frame below is a labelled
                  placeholder for an official institute photograph.
                </p>
              </div>
            </div>
            <ButtonLink
              href="/contact"
              variant="outline"
              className="shrink-0"
              withArrow={false}
            >
              Contact the institute
            </ButtonLink>
          </div>

          <h2 className="sr-only">Institute photo placeholders</h2>

          <div className="mt-12 space-y-14">
            {gallerySections.map((group) => (
              <section key={group.id} aria-labelledby={`gallery-${group.id}`}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div data-reveal="" className="max-w-2xl">
                    <p className="eyebrow">Photo placeholders</p>
                    <h2
                      id={`gallery-${group.id}`}
                      className="mt-3 font-display text-[clamp(1.7rem,3.5vw,2.5rem)] leading-tight text-brand-ink"
                    >
                      {group.title}
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-brand-muted">
                      {group.description}
                    </p>
                  </div>
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-brand-purple/10 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-muted">
                    <Icon name="camera" className="h-3.5 w-3.5" />
                    {group.items.length} placeholder
                    {group.items.length === 1 ? "" : "s"}
                  </span>
                </div>

                <div className="mt-6 columns-1 gap-3 sm:columns-2 sm:gap-4 lg:columns-3">
                  {group.items.map((item, index) => (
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
              </section>
            ))}
          </div>

          <div
            data-reveal=""
            className="mt-12 flex flex-col gap-4 rounded-[1.5rem] border border-brand-gold/30 bg-brand-gold-soft/20 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
          >
            <p className="max-w-2xl text-sm leading-7 text-brand-muted">
              Faculty portraits remain in the{" "}
              <span className="font-bold text-brand-ink">draft</span> stage.
              Visit the faculty page to see the names supplied by the
              advertisement and the details still awaiting verification.
            </p>
            <ButtonLink
              href="/faculty"
              variant="outline"
              className="shrink-0"
              withArrow={false}
            >
              View draft faculty
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section border-y border-brand-purple/10 bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
          <SectionHeading
            eyebrow="What will be added"
            title="Real photographs, with context."
            description="Once the institute supplies its official photographs, each placeholder will be replaced with a captioned image from the campus."
          />
          <ul className="grid gap-4">
            {[
              {
                title: "Institute gallery",
                text: "The building, entrance and study spaces, so visitors can recognise the Simrahi Bazar location.",
              },
              {
                title: "Classroom gallery",
                text: "Where school and exam batches actually meet, photographed with permission.",
              },
              {
                title: "Faculty gallery",
                text: "Official portraits of the faculty, published only after spelling and profile details are confirmed.",
              },
            ].map((item, index) => (
              <li
                key={item.title}
                data-reveal=""
                style={revealDelay(index)}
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
          </ul>
        </div>
      </section>

      <CtaBand
        eyebrow="Visit"
        title="See the institute for yourself."
        description="Confirm the visit timing with the institute, then use the address to find the campus in Simrahi Bazar."
        primaryLabel="Contact & Location"
        primaryHref="/contact"
        secondaryLabel="Admission Enquiry"
        secondaryHref="/admission"
      />
    </>
  );
}

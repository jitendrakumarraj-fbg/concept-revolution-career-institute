import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icons";
import { MapPreview } from "@/components/map-preview";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { revealDelay } from "@/lib/reveal";
import { pageMetadata } from "@/lib/seo";
import {
  formatPhone,
  mapsHref,
  site,
  telHref,
  whatsappHref,
} from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Location",
  description:
    "Contact Concept Revolution Career Institute at NH-57, Machhli Market, Simrahi Bazar, Supaul, Bihar. View the advertisement's phone numbers and location details.",
  path: "/contact",
  keywords: [
    "Concept Revolution Career Institute contact",
    "coaching institute Simrahi Bazar address",
  ],
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & location"
        title={
          <>
            Find us in{" "}
            <span className="text-brand-purple">Simrahi Bazar.</span>
          </>
        }
        description="The institute is on NH-57 at Machhli Market, Simrahi Bazar, Supaul, Bihar. Use the address below or open the location search to plan a visit."
        breadcrumb="Contact & Location"
      >
        <div className="flex flex-wrap gap-2">
          {["NH-57", "Machhli Market", "Simrahi Bazar", "Supaul"].map(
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
          <div className="grid gap-4 lg:grid-cols-3">
            <article
              data-reveal=""
              style={revealDelay(0)}
              className="card-lift flex h-full flex-col rounded-[1.5rem] border border-brand-purple/10 bg-white p-6 shadow-soft"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-lilac text-brand-purple">
                <Icon name="mapPin" className="h-5 w-5" />
              </span>
              <h2 className="mt-5 font-display text-2xl text-brand-ink">
                Visit the institute
              </h2>
              <address className="mt-3 flex-1 not-italic">
                <p className="text-sm leading-7 text-brand-muted">
                  {site.address.full}
                </p>
                <p className="mt-2 text-xs font-semibold text-brand-muted">
                  Landmark: Machhli Market
                </p>
              </address>
              <a
                href={mapsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex items-center gap-2 self-start rounded-md text-sm font-bold text-brand-purple transition-colors hover:text-brand-magenta"
              >
                Open in Google Maps
                <Icon
                  name="arrowUpRight"
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </article>

            <article
              data-reveal=""
              style={revealDelay(1)}
              className="card-lift flex h-full flex-col rounded-[1.5rem] border border-brand-purple/10 bg-white p-6 shadow-soft"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-lilac text-brand-purple">
                  <Icon name="phone" className="h-5 w-5" />
                </span>
                {!site.contactVerified ? (
                  <span className="rounded-full border border-brand-gold/40 bg-brand-gold-soft/25 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.12em] text-brand-gold-deep">
                    Verification pending
                  </span>
                ) : null}
              </div>
              <h2 className="mt-5 font-display text-2xl text-brand-ink">
                Call the institute
              </h2>
              <p className="mt-2 text-sm leading-7 text-brand-muted">
                The contact numbers shown in the institute&apos;s advertisement.
              </p>
              <div className="mt-4 flex-1 space-y-2">
                {site.phones.map((phone) =>
                  site.contactVerified ? (
                    <a
                      key={phone}
                      href={telHref(phone)}
                      className="flex items-center justify-between gap-3 rounded-xl border border-brand-purple/10 bg-brand-ivory/60 px-4 py-3 text-sm font-bold text-brand-plum transition-colors hover:border-brand-purple/25 hover:bg-brand-lilac/50"
                    >
                      {formatPhone(phone)}
                      <Icon name="phone" className="h-4 w-4 text-brand-purple" />
                    </a>
                  ) : (
                    <p
                      key={phone}
                      className="rounded-xl border border-brand-purple/10 bg-brand-ivory/60 px-4 py-3 text-sm font-bold text-brand-plum"
                    >
                      {formatPhone(phone)}
                    </p>
                  ),
                )}
              </div>
              {!site.contactVerified ? (
                <p className="mt-3 text-xs leading-5 text-brand-muted">
                  Call actions will be enabled after the institute verifies
                  these numbers.
                </p>
              ) : null}
            </article>

            <article
              data-reveal=""
              style={revealDelay(2)}
              className="card-lift flex h-full flex-col rounded-[1.5rem] border border-brand-purple/10 bg-white p-6 shadow-soft"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gold-soft/50 text-brand-gold-deep">
                  <Icon name="whatsapp" className="h-5 w-5" />
                </span>
                {!site.contactVerified ? (
                  <span className="rounded-full border border-brand-gold/40 bg-brand-gold-soft/25 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.12em] text-brand-gold-deep">
                    Verification pending
                  </span>
                ) : null}
              </div>
              <h2 className="mt-5 font-display text-2xl text-brand-ink">
                WhatsApp
              </h2>
              <p className="mt-2 text-sm leading-7 text-brand-muted">
                {site.contactVerified
                  ? "Start a WhatsApp conversation with the institute."
                  : "WhatsApp links will be added once the institute confirms which numbers are WhatsApp-enabled."}
              </p>
              <div className="mt-4 flex-1 space-y-2">
                {site.phones.map((phone) =>
                  site.contactVerified ? (
                    <a
                      key={phone}
                      href={whatsappHref(phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-xl border border-brand-gold/30 bg-brand-gold-soft/20 px-4 py-3 text-sm font-bold text-brand-plum transition-colors hover:border-brand-gold/60 hover:bg-brand-gold-soft/40"
                    >
                      {formatPhone(phone)}
                      <Icon
                        name="whatsapp"
                        className="h-4 w-4 text-brand-gold-deep"
                      />
                    </a>
                  ) : (
                    <p
                      key={phone}
                      className="rounded-xl border border-brand-purple/10 bg-brand-ivory/60 px-4 py-3 text-sm font-bold text-brand-plum"
                    >
                      {formatPhone(phone)}
                    </p>
                  ),
                )}
              </div>
              {!site.contactVerified ? (
                <p className="mt-3 text-xs leading-5 text-brand-muted">
                  No WhatsApp action is enabled until the owner confirms the
                  number.
                </p>
              ) : null}
            </article>
          </div>
        </div>
      </section>

      <section className="section border-y border-brand-purple/10 bg-white">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Location"
              title="Plan the visit."
              description="The address is listed in the institute's advertisement. Exact map coordinates and visit hours are still to be confirmed."
            />
            <ButtonLink
              href={mapsHref()}
              external
              variant="outline"
              className="shrink-0"
            >
              Open location search
            </ButtonLink>
          </div>

          <div
            data-reveal=""
            className="mt-10 overflow-hidden rounded-[2rem] border border-brand-purple/10 shadow-lift"
          >
            <MapPreview />
          </div>

          <div className="mt-6 rounded-[1.5rem] border border-brand-purple/10 bg-brand-ivory/60 p-5 sm:p-6">
            <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-magenta">
              <Icon name="clock" className="h-3.5 w-3.5" />
              Before you visit
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-brand-muted">
              Visit hours are not published in the advertisement. Please
              confirm the timing with the institute before travelling. The
              address above is the authoritative location information available
              for this demo.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Admission"
        title="Ready to begin the conversation?"
        description="Share the student's class or exam goal and let the institute guide the next step."
        primaryLabel="Start Admission Enquiry"
        primaryHref="/admission"
        secondaryLabel="Read about the institute"
        secondaryHref="/about"
      />
    </>
  );
}

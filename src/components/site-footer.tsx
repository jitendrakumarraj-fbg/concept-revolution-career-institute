import Link from "next/link";
import { cacheLife } from "next/cache";
import {
  courseNavLinks,
  formatPhone,
  navLinks,
  site,
  telHref,
  whatsappHref,
} from "@/lib/site";
import { BrandMark } from "./brand-mark";
import { Icon } from "./icons";

const exploreLinks = navLinks.filter((link) =>
  ["/about", "/results", "/faculty", "/gallery", "/why-choose-us"].includes(
    link.href,
  ),
);

const programmeLinks = courseNavLinks;

export async function SiteFooter() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="hero-bg relative overflow-hidden text-white">
      <div className="ray-lines absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-brand-purple/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-brand-magenta/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-gold/60 to-transparent" />

        <div className="container-page py-12 sm:py-16">
          <div
            className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.2fr] lg:gap-8"
            data-reveal=""
          >
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-3 rounded-lg"
                aria-label={`${site.name} — home`}
              >
                <BrandMark
                  className="h-12 w-12 shrink-0"
                  idPrefix="footer"
                />
                <span>
                  <span className="block font-display text-lg leading-none tracking-tight text-white">
                    Concept Revolution
                  </span>
                  <span className="mt-1 block text-[9px] font-extrabold uppercase tracking-[0.24em] text-white/60">
                    Career Institute
                  </span>
                </span>
              </Link>
              <p className="mt-5 max-w-sm font-display text-xl leading-snug text-brand-gold-soft">
                {site.tagline}
              </p>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/60">
                School education for Classes VI–XII, government exam
                preparation and entrance exam guidance in Simrahi Bazar,
                Supaul.
              </p>
            </div>

            <FooterColumn title="Explore" links={exploreLinks} />
            <FooterColumn title="Programmes" links={programmeLinks} />

            <div>
              <h2 className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-brand-gold">
                Visit &amp; enquire
              </h2>
              <address className="mt-5 not-italic">
                <p className="flex gap-2.5 text-sm leading-6 text-white/70">
                  <Icon
                    name="mapPin"
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold"
                  />
                  <span>{site.address.full}</span>
                </p>
              </address>

              <div className="mt-4 space-y-2">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                  <Icon name="phone" className="h-3.5 w-3.5" />
                  Contact numbers
                </p>
                {site.phones.map((phone) =>
                  site.contactVerified ? (
                    <div
                      key={phone}
                      className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm"
                    >
                      <a
                        href={telHref(phone)}
                        className="font-semibold text-white transition-colors hover:text-brand-gold"
                      >
                        {formatPhone(phone)}
                      </a>
                      <a
                        href={whatsappHref(phone)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-gold transition-colors hover:text-brand-gold-soft"
                      >
                        <Icon name="whatsapp" className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    </div>
                  ) : (
                    <p
                      key={phone}
                      className="text-sm font-semibold text-white/75"
                    >
                      {formatPhone(phone)}
                    </p>
                  ),
                )}
                {!site.contactVerified ? (
                  <p className="text-[11px] leading-5 text-white/60">
                    Call and WhatsApp actions will be enabled after owner
                    verification.
                  </p>
                ) : null}
              </div>

              <Link
                href="/admission"
                className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-gold transition-colors hover:text-brand-gold-soft"
              >
                Admission enquiry
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="container-page flex flex-col gap-3 py-5 text-[11px] leading-5 text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {currentYear} {site.name}. All rights reserved.
            </p>
            <p className="text-white/55">
              Website demo by {site.developmentBrand}.
            </p>
          </div>
          <div className="container-page pb-5 text-[11px] leading-5 text-white/60">
            <p className="max-w-3xl">
              Information is based on the institute&apos;s advertisement.
              Course details, faculty profiles, results and contact actions are
              subject to confirmation by the institute.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ href: string; label: string }>;
}) {
  return (
    <div>
      <h2 className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-brand-gold">
        {title}
      </h2>
      <ul className="mt-4 space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex min-h-9 items-center text-sm text-white/65 transition-all duration-200 hover:translate-x-0.5 hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

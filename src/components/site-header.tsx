import Link from "next/link";
import { courseNavLinks, primaryNavLinks, site } from "@/lib/site";
import { BrandMark } from "./brand-mark";
import { ButtonLink } from "./button-link";
import { Icon } from "./icons";
import { MobileNav } from "./mobile-nav";

const courseTone = {
  violet: "bg-brand-purple text-white",
  magenta: "bg-brand-magenta text-white",
  gold: "bg-brand-gold text-brand-plum",
} as const;

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="nav-link rounded-md px-2.5 py-2 text-[13px] font-semibold text-brand-ink/75 transition-colors hover:text-brand-purple"
    >
      {label}
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-50 border-b border-brand-purple/10 bg-brand-ivory/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-3 sm:h-[4.5rem] lg:h-20">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 rounded-lg sm:gap-3"
          aria-label={`${site.name} — home`}
        >
          <BrandMark className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
          <span className="min-w-0">
            <span className="block truncate font-display text-[15px] leading-none tracking-tight text-brand-ink sm:text-[17px] lg:text-lg">
              Concept Revolution
            </span>
            <span className="mt-1 block text-[8px] font-extrabold uppercase tracking-[0.24em] text-brand-muted sm:text-[9px]">
              Career Institute
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <NavLink href="/" label="Home" />
          <NavLink href="/about" label="About Us" />

          <div className="group relative">
            <Link
              href="/#programmes"
              className="nav-link inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-[13px] font-semibold text-brand-ink/75 transition-colors hover:text-brand-purple"
            >
              Courses
              <Icon
                name="chevronRight"
                className="h-3 w-3 rotate-90 text-brand-muted transition-transform duration-200 group-hover:-rotate-90 group-hover:text-brand-purple"
              />
            </Link>

            <div className="invisible absolute left-1/2 top-full z-50 w-[21.5rem] -translate-x-1/2 pt-2 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="rounded-[1.35rem] border border-brand-purple/10 bg-white p-2 shadow-lift">
                <p className="px-3 pb-1 pt-2 text-[9px] font-extrabold uppercase tracking-[0.2em] text-brand-muted">
                  Course pathways
                </p>
                {courseNavLinks.map((course) => (
                  <Link
                    key={course.href}
                    href={course.href}
                    className="group/item flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-brand-lilac/60"
                  >
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${courseTone[course.tone]}`}
                    >
                      <Icon name={course.icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] font-bold leading-snug text-brand-ink group-hover/item:text-brand-purple">
                        {course.shortLabel}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-5 text-brand-muted">
                        {course.description}
                      </span>
                    </span>
                  </Link>
                ))}
                <Link
                  href="/#programmes"
                  className="group/all mt-1 flex items-center justify-between rounded-xl border-t border-brand-purple/10 px-3 py-3 text-[12px] font-bold text-brand-purple transition-colors hover:bg-brand-lilac/40"
                >
                  Compare all programmes
                  <Icon
                    name="arrowRight"
                    className="h-3.5 w-3.5 transition-transform group-hover/all:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>

          {primaryNavLinks.slice(2).map((link) => (
            <NavLink key={link.href} href={link.href} label={link.shortLabel} />
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink href="/admission" size="sm">
              Admission Enquiry
            </ButtonLink>
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

import Link from "next/link";
import { Icon } from "./icons";

export function MobileCtaBar() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-purple/10 bg-brand-ivory/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_30px_-18px_rgba(43,13,78,0.25)] backdrop-blur-md lg:hidden"
      aria-label="Quick actions"
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-3">
        <Link
          href="/contact"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand-purple/20 bg-white px-4 text-sm font-bold text-brand-purple transition-colors hover:bg-brand-lilac/60"
        >
          <Icon name="phone" className="h-4 w-4" />
          Contact
        </Link>
        <Link
          href="/admission"
          className="btn-gold group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-4 text-sm font-bold"
        >
          Admission
          <Icon
            name="arrowRight"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </nav>
  );
}

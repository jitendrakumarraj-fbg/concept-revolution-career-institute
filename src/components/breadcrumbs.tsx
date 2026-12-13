import Link from "next/link";
import { Icon } from "./icons";

type BreadcrumbsProps = {
  current: string;
};

export function Breadcrumbs({ current }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-brand-muted"
    >
      <Link
        href="/"
        className="rounded-sm transition-colors hover:text-brand-purple"
      >
        Home
      </Link>
      <Icon name="chevronRight" className="h-3.5 w-3.5 text-brand-gold-deep" />
      <span aria-current="page" className="text-brand-ink">
        {current}
      </span>
    </nav>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./icons";

type Variant = "primary" | "outline" | "outlineDark" | "ghost";
type Size = "sm" | "md" | "lg";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  withArrow?: boolean;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
};

const variantClasses: Record<Variant, string> = {
  primary: "btn-gold border text-brand-plum",
  outline:
    "border border-brand-purple/20 bg-white text-brand-purple hover:border-brand-purple/35 hover:bg-brand-lilac/60",
  outlineDark:
    "border border-white/25 bg-white/5 text-white hover:border-white/45 hover:bg-white/10",
  ghost: "border border-transparent text-brand-purple hover:bg-brand-lilac/70",
};

const sizeClasses: Record<Size, string> = {
  sm: "min-h-11 px-4 text-[13px]",
  md: "min-h-12 px-6 text-sm",
  lg: "min-h-14 px-7 text-base",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  withArrow = true,
  className = "",
  external = false,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = [
    "group inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-tight transition duration-200",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {icon ? <Icon name={icon} className="h-4 w-4" /> : null}
      <span>{children}</span>
      {withArrow ? (
        <Icon
          name="arrowRight"
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      ) : null}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}

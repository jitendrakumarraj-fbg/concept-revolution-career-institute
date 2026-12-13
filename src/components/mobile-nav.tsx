"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  courseNavLinks,
  formatPhone,
  primaryNavLinks,
  site,
} from "@/lib/site";
import { BrandMark } from "./brand-mark";
import { Icon } from "./icons";

export function MobileNav() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimer = useRef<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    return () => {
      if (closeTimer.current !== null) {
        window.clearTimeout(closeTimer.current);
      }
    };
  }, []);

  function openMenu() {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setIsClosing(false);
    if (dialogRef.current) {
      if (!dialogRef.current.open) {
        dialogRef.current.showModal();
      }
      setIsOpen(true);
    }
  }

  function closeMenu() {
    if (!dialogRef.current?.open) {
      setIsOpen(false);
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      dialogRef.current.close();
      setIsOpen(false);
      return;
    }

    if (closeTimer.current !== null) {
      return;
    }

    setIsOpen(false);
    setIsClosing(true);
    closeTimer.current = window.setTimeout(() => {
      dialogRef.current?.close();
      closeTimer.current = null;
    }, 220);
  }

  return (
    <>
      <button
        type="button"
        onClick={openMenu}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        className="grid h-11 w-11 place-items-center rounded-full border border-brand-purple/15 bg-white text-brand-purple transition-colors hover:border-brand-purple/30 hover:bg-brand-lilac/60 lg:hidden"
      >
        <Icon name="menu" className="h-5 w-5" />
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        className="mobile-menu lg:hidden"
        aria-labelledby="mobile-menu-title"
        data-closing={isClosing ? "true" : undefined}
        onClose={() => {
          setIsOpen(false);
          setIsClosing(false);
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeMenu();
          }
        }}
      >
        <div className="mobile-menu-panel ml-auto flex h-full w-[min(92vw,26rem)] flex-col overflow-y-auto bg-brand-ivory px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 shadow-2xl">
          <h2 id="mobile-menu-title" className="sr-only">
            Site navigation
          </h2>

          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              onClick={closeMenu}
              className="flex min-w-0 items-center gap-2.5 rounded-lg"
              aria-label={`${site.name} — home`}
            >
              <BrandMark className="h-10 w-10 shrink-0" idPrefix="menu" />
              <span className="min-w-0">
                <span className="block truncate font-display text-[15px] leading-none text-brand-ink">
                  Concept Revolution
                </span>
                <span className="mt-1 block text-[8px] font-extrabold uppercase tracking-[0.24em] text-brand-muted">
                  Career Institute
                </span>
              </span>
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-brand-purple/15 bg-white text-brand-purple transition-colors hover:bg-brand-lilac"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>

          <div
            className="mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-brand-magenta-bright via-brand-purple-light to-brand-gold"
            aria-hidden="true"
          />

          <nav aria-label="Mobile navigation" className="mt-5">
            <ul className="space-y-1">
              {primaryNavLinks.slice(0, 2).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="flex min-h-12 items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold text-brand-ink transition-colors hover:bg-brand-lilac/70 hover:text-brand-purple"
                  >
                    <span>{link.label}</span>
                    <Icon
                      name="chevronRight"
                      className="h-4 w-4 text-brand-muted"
                    />
                  </Link>
                </li>
              ))}

              <li>
                <p className="px-3 pb-1 pt-4 text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-magenta">
                  Courses
                </p>
                <ul className="space-y-1">
                  {courseNavLinks.map((course) => (
                    <li key={course.href}>
                      <Link
                        href={course.href}
                        onClick={closeMenu}
                        className="flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-semibold text-brand-ink transition-colors hover:bg-brand-lilac/70 hover:text-brand-purple"
                      >
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-lilac text-brand-purple">
                          <Icon name={course.icon} className="h-4 w-4" />
                        </span>
                        <span className="flex-1">{course.shortLabel}</span>
                        <Icon
                          name="chevronRight"
                          className="h-4 w-4 text-brand-muted"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/#programmes"
                  onClick={closeMenu}
                  className="mt-1 flex min-h-11 items-center gap-2 rounded-xl px-3 text-[12px] font-bold text-brand-purple transition-colors hover:bg-brand-lilac/50"
                >
                  Compare all programmes
                  <Icon name="arrowRight" className="h-3.5 w-3.5" />
                </Link>
              </li>

              {primaryNavLinks.slice(2).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="flex min-h-12 items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold text-brand-ink transition-colors hover:bg-brand-lilac/70 hover:text-brand-purple"
                  >
                    <span>{link.label}</span>
                    <Icon
                      name="chevronRight"
                      className="h-4 w-4 text-brand-muted"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto space-y-3 border-t border-brand-purple/10 pt-6">
            <Link
              href="/admission"
              onClick={closeMenu}
              className="btn-gold group flex min-h-12 w-full items-center justify-center gap-2 rounded-full border px-5 text-sm font-bold"
            >
              Admission Enquiry
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>

            <div className="rounded-2xl border border-brand-purple/10 bg-white p-4">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-magenta">
                <Icon name="mapPin" className="h-3.5 w-3.5" />
                Visit the institute
              </p>
              <p className="mt-2 text-sm leading-6 text-brand-muted">
                {site.address.full}
              </p>
            </div>

            <p className="px-1 text-xs leading-5 text-brand-muted">
              {site.phones.map(formatPhone).join(" · ")}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}

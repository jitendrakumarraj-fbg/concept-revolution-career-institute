"use client";

import { useState } from "react";
import { mapsHref, site } from "@/lib/site";
import { Icon } from "./icons";

/**
 * A click-to-load map preview. The iframe is only requested after the visitor
 * opts in, which keeps the initial page light and avoids third-party requests
 * on page load. The search query uses the advertised address only - no
 * coordinates are invented or embedded.
 */
export function MapPreview() {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    site.address.mapsQuery,
  )}&output=embed`;

  return (
    <div className="map-grid relative min-h-[26rem] overflow-hidden sm:min-h-[28rem]">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(232,62,145,0.12),transparent_55%)]"
        aria-hidden="true"
      />

      {!loaded ? (
        <>
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 900 520"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <path
              d="M-40 400C120 340 230 300 390 286s310-40 550-170"
              fill="none"
              stroke="#ffffff"
              strokeWidth="30"
              opacity="0.9"
            />
            <path
              d="M-40 400C120 340 230 300 390 286s310-40 550-170"
              fill="none"
              stroke="#d8c8f3"
              strokeWidth="2"
              strokeDasharray="12 14"
            />
            <path
              d="M150-30c30 150 90 240 230 310s180 150 190 270"
              fill="none"
              stroke="#ffffff"
              strokeWidth="18"
              opacity="0.8"
            />
            <path
              d="M720-30c-70 140-140 210-260 280"
              fill="none"
              stroke="#ffffff"
              strokeWidth="12"
              opacity="0.7"
            />
            <circle cx="430" cy="285" r="36" fill="#E83E91" opacity="0.12" />
            <circle cx="430" cy="285" r="18" fill="#E83E91" opacity="0.18" />
          </svg>

          <div className="relative flex min-h-[26rem] items-center justify-center p-4 sm:min-h-[28rem] sm:p-7">
            <div className="w-full max-w-md rounded-[1.5rem] border border-brand-purple/10 bg-white/95 p-5 text-center shadow-lift backdrop-blur sm:p-7">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-lilac text-brand-purple">
                <Icon name="mapPin" className="h-6 w-6" />
              </span>
              <p className="mt-4 text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-magenta">
                Map preview
              </p>
              <p className="mt-2 text-base font-bold leading-7 text-brand-ink">
                {site.address.full}
              </p>
              <p className="mt-2 text-xs leading-5 text-brand-muted">
                The map loads only when you ask for it and uses the advertised
                address as a search query. Exact coordinates, the map pin and
                visit hours are still to be confirmed by the institute.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFailed(false);
                  setLoaded(true);
                }}
                className="btn-gold group mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 text-sm font-bold"
              >
                Load map preview
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </button>
              <p className="mt-3 text-[10px] leading-5 text-brand-muted">
                Loading the preview may send a request to Google Maps.
              </p>
            </div>
          </div>
        </>
      ) : (
        <div className="relative min-h-[26rem] sm:min-h-[28rem]">
          {failed ? (
            <div className="flex min-h-[26rem] items-center justify-center p-5 sm:min-h-[28rem]">
              <div className="w-full max-w-md rounded-[1.5rem] border border-brand-purple/10 bg-white p-6 text-center shadow-lift">
                <p className="text-base font-bold text-brand-ink">
                  The embedded map could not load.
                </p>
                <p className="mt-2 text-sm leading-6 text-brand-muted">
                  This can happen when third-party embeds are blocked. Use the
                  location search link instead.
                </p>
                <a
                  href={mapsHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-purple/20 bg-white px-5 text-sm font-bold text-brand-purple transition-colors hover:bg-brand-lilac/60"
                >
                  Open location search
                  <Icon name="arrowUpRight" className="h-4 w-4" />
                </a>
              </div>
            </div>
          ) : (
            <iframe
              title={`Map preview for ${site.name}`}
              src={embedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              onError={() => setFailed(true)}
              className="h-[26rem] w-full border-0 sm:h-[28rem]"
            />
          )}

          <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-brand-purple/10 bg-white/95 px-4 py-3 shadow-lift backdrop-blur sm:inset-x-5 sm:bottom-5">
            <p className="text-[11px] font-semibold leading-5 text-brand-muted">
              Search based on the advertised address. Pin pending confirmation.
            </p>
            <div className="flex items-center gap-2">
              <a
                href={mapsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-brand-purple/15 px-3 text-[11px] font-bold text-brand-purple transition-colors hover:bg-brand-lilac/60"
              >
                Open search
                <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setLoaded(false)}
                className="inline-flex min-h-11 items-center rounded-full px-3 text-[11px] font-bold text-brand-muted transition-colors hover:bg-brand-lilac/60 hover:text-brand-purple"
              >
                Hide map
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

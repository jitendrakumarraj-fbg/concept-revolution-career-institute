import type { Metadata } from "next";
import { site } from "./site";

const baseKeywords = [
  "Concept Revolution Career Institute",
  "coaching institute Simrahi Bazar",
  "coaching institute Supaul",
  "school classes VI to XII Supaul",
  "SSC preparation Supaul",
  "Railway exam preparation Supaul",
  "BPSC TRE preparation",
  "Bihar Daroga coaching",
  "Bihar Police coaching",
  "Olympiad preparation",
  "NTSE preparation",
  "Navodaya coaching",
  "Simultala coaching",
  "Sainik School preparation",
];

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  absoluteTitle?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
  absoluteTitle,
}: PageMetadataInput): Metadata {
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    keywords: [...baseKeywords, ...keywords],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      url: path,
      siteName: site.name,
      title: absoluteTitle ?? `${title} | ${site.name}`,
      description,
      images: [
        {
          url: "/brand/og-image.png",
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.tagline}`,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ?? `${title} | ${site.name}`,
      description,
      images: ["/brand/og-image.png"],
    },
  };
}

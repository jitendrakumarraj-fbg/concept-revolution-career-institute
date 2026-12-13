import type { Metadata, Viewport } from "next";
import {
  Manrope,
  Noto_Serif_Devanagari,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SiteEffects } from "@/components/site-effects";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  entranceExams,
  governmentExams,
  site,
} from "@/lib/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const notoDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Concept Revolution Career Institute",
    "coaching institute Simrahi Bazar",
    "coaching centre in Simrahi",
    "coaching institute Supaul",
    "SSC coaching in Supaul",
    "Railway coaching in Supaul",
    "Bihar Police coaching in Supaul",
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
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "education",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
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
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: ["/brand/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/brand/icon.svg", type: "image/svg+xml" }],
    shortcut: "/brand/icon.svg",
    apple: "/brand/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#241052",
  colorScheme: "light",
};

const courseItems = [
  {
    "@type": "Course",
    name: "School Education — Classes VI to XII (All Subjects)",
    description:
      "School education for Classes VI to XII in all subjects, as listed in the institute's advertisement.",
    provider: { "@id": `${site.url}/#organization` },
  },
  ...governmentExams.map((exam) => ({
    "@type": "Course",
    name: `Government Exam Preparation — ${exam.name}`,
    description: exam.description,
    provider: { "@id": `${site.url}/#organization` },
  })),
  ...entranceExams.map((exam) => ({
    "@type": "Course",
    name: `Entrance Exam Preparation — ${exam.name}`,
    description: exam.description,
    provider: { "@id": `${site.url}/#organization` },
  })),
];

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: site.shortName,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: `${site.url}/brand/icon-512.png`,
  ...(site.contactVerified
    ? { telephone: site.phones.map((phone) => `+91${phone}`) }
    : {}),
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.countryCode,
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Supaul, Bihar",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Programmes",
    itemListElement: courseItems.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: course,
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${playfair.variable} ${notoDevanagari.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-brand-ivory pb-[calc(4.75rem_+_env(safe-area-inset-bottom))] text-brand-ink antialiased lg:pb-0">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-brand-plum px-5 py-3 text-sm font-bold text-white shadow-lg transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>

        <SiteEffects />

        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileCtaBar />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </body>
    </html>
  );
}

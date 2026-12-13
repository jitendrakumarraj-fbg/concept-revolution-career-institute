# Concept Revolution Career Institute — website demo

> **Demo / concept project:** This repository contains an independently prepared website demo for **Concept Revolution Career Institute**, Simrahi Bazar, Supaul, Bihar. It is **not an official, authorised or endorsed institute website** and must not be presented as one. Contact actions, faculty details, results, photographs, the exact location and the admission channel require the institute owner's verification before any public launch.

A premium, mobile-first education website built from the advertisement and verified text supplied for the project.

The tagline **“A Ray of Shine to Your Career”** and the Hindi message from the advertisement are reproduced verbatim.

## Technology stack

- Next.js 16.5.1 (App Router, Cache Components, Webpack build)
- React 19.3.1
- Tailwind CSS 4.3.3
- Self-hosted Google fonts via `next/font` (Playfair Display, Manrope, Noto Serif Devanagari)
- CSS and a small IntersectionObserver island for motion; no animation library

## Features

- Responsive design built mobile-first for phones, tablets and desktop.
- Deep Purple, Royal Purple, Electric Violet, Magenta, Sunshine Yellow, white and light lavender visual system.
- Sticky header with accessible course dropdown and animated mobile navigation dialog.
- Animated hero with Hindi and English introduction, programme pathways and faculty placeholders.
- Dedicated pages for school classes, government exams, entrance exams, faculty, results, gallery, admission and contact.
- Scroll-reveal motion with `prefers-reduced-motion` support and no scroll blocking.
- Draft faculty profiles using only the names printed in the advertisement.
- Labelled placeholders for results, testimonials, photographs and the exact map pin; no invented achievements or reviews.
- Accessible admission enquiry demo with local validation and clear disclosure that nothing is transmitted or stored.
- Per-page metadata, Open Graph image, sitemap, robots file, web manifest and custom favicon.
- Gated phone/WhatsApp actions until the owner verifies the contact numbers.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Homepage: hero, pathways, draft faculty, results/testimonial placeholders, gallery preview |
| `/about` | Institute introduction |
| `/school-classes` | Classes VI–XII, all subjects |
| `/government-exams` | SSC, Railway, BPSC TRE, Bihar Daroga, Bihar Police |
| `/entrance-exams` | Olympiad, NTSE, Polytechnic, Paramedical, Sainik School, Navodaya, Simultala |
| `/faculty` | Draft faculty profiles using the three names printed in the advertisement |
| `/results` | Results, achievements and testimonial placeholders pending verified data |
| `/why-choose-us` | Reasons grounded in the advertised offering |
| `/gallery` | Institute, classroom and faculty photo placeholders |
| `/admission` | Demo admission enquiry form with accessible client-side validation |
| `/contact` | Address, gated contact actions and a click-to-load map preview |

## Content policy

- Only advertised facts are stated: tagline, address, two phone numbers, the three faculty names, and the listed classes and exams.
- No selection results, testimonials, student counts, rankings, achievements, fees or facilities are invented.
- Faculty names come from the advertisement. Designations, subjects, experience and photographs are **not** invented and remain marked pending.
- The gallery uses labelled CSS/SVG placeholders instead of stock or AI-generated campus imagery.
- The map preview is opt-in, uses the advertised address as a search query, and publishes no coordinates. The exact pin and visit hours still require confirmation.
- The admission form validates locally and **does not transmit or store anything**. It is explicitly labelled as a demo.
- Phone and WhatsApp actions are disabled until owner verification.

## Motion and accessibility

- Hero content enters with a CSS stagger; decorative shapes drift slowly.
- Sections reveal once with IntersectionObserver. Without JavaScript, all content stays visible.
- `prefers-reduced-motion: reduce` disables entrance, float and drift animations.
- Sticky header, mobile dialog navigation, visible focus states, skip link and reduced-motion support are included.

## Local development

Requirements: Node.js 20+ and npm. The project is currently developed and built on Termux/Android ARM64 with Webpack.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build and preview:

```bash
npm run build
npm run start
```

Quality checks:

```bash
npx tsc --noEmit
npm run lint
```

## Environment variables

Copy `.env.example` to `.env.local` when configuring a deployment.

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Live origin for canonical links, sitemap, robots and JSON-LD. Inlined at build time. |
| `NEXT_PUBLIC_CONTACT_VERIFIED` | `false` | Enables `tel:` and WhatsApp links after owner confirmation. |

With `NEXT_PUBLIC_CONTACT_VERIFIED=false`, the advertisement's numbers are displayed as plain text with a verification note, and no telephone value is emitted in structured data.

## Deployment overview

The application builds as a standard Next.js site and can be deployed to a Next.js-compatible host such as Vercel or a Node.js server.

1. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin.
2. Keep `NEXT_PUBLIC_CONTACT_VERIFIED=false` until both phone numbers and WhatsApp support are confirmed.
3. Run `npm run build` and deploy using the platform's Next.js preset.
4. Rebuild after changing either environment variable, because both are inlined at build time.
5. Complete browser, performance, form and map testing against the deployed site before publishing it as an official institute website.

This repository is a demo/concept delivery. Deployment does not itself constitute institute approval or authorisation.

## Owner verification required before launch

1. Confirm both phone numbers: `9591217463` and `7676235524`.
2. Confirm which number(s) support WhatsApp.
3. Confirm the spelling and full profile details (designation, subjects, experience) for the three faculty names, and supply approved photographs.
4. Supply official institute and classroom photographs for the gallery.
5. Confirm the exact map pin or share map coordinates, plus visit hours.
6. Choose and connect a real admission enquiry channel (email, form service or CRM).
7. Confirm the production domain for canonicals, sitemap and Open Graph URLs.
8. Confirm any batch, syllabus or result information before it is published.

## Delivery report

A separate delivery report is provided to the project owner. Internal audit reports and development notes are intentionally not part of this public website repository.

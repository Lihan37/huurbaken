# HUURBAKEN

A complete bilingual property acquisition website built for the Marstark Senior Web Developer — AI-Native Builder hiring challenge. HUURBAKEN is a fictional German company. No real acquisitions, staff, testimonials or business registrations are claimed.

## Submission quick links

- Live Dutch website: https://huurbaken-three.vercel.app/nl
- Live English website: https://huurbaken-three.vercel.app/en
- Source: https://github.com/Lihan37/huurbaken (private; grant reviewer access before submitting)
- Navy SVG signature: `/public/brand/logo.svg`; inverse version: `/public/brand/logo-light.svg`
- Standalone mark: `/public/brand/mark.svg`; favicons: `/public/favicon.svg` and `/public/favicon.ico`
- Verification and deployment notes: `TEST-RESULTS.md`

## Design and UX audit: implemented improvements

| Finding                                                    | Implemented decision                                                                                                                  |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Luxury interiors felt detached from rented German property | Berlin, Ratingen and Coesfeld residential exteriors, with explicit illustrative-image captions                                        |
| The generic roofline mark lacked a distinctive silhouette  | Original two-facade H monogram; custom-spaced Manrope wordmark converted to portable vector paths                                     |
| The opening was atmospheric but indirect                   | Explicit buying message, property categories, a clear assessment request and non-binding reassurance                                  |
| Repeated card layouts weakened the editorial hierarchy     | Split architectural hero, structured trust strip, staggered property compositions, ordered process and deep-green perspective section |
| The benefit copy repeated general statements               | Concrete distinctions: one buyer conversation, existing tenancies considered, owner controls the decision                             |
| The assessment process was vague                           | Specific property, tenancy and owner priorities; five-stage detailed process remains available                                        |
| The contact page did not explain the next interaction      | Visible three-step expectations, privacy reassurance and a separate demonstration disclosure                                          |
| Optional form inputs competed with essential information   | Distinct optional-information panel and helper text linked through accessible descriptions                                            |
| Display and mobile text scales were inconsistent           | Unified fluid heading scale, 16px body text, generous touch targets and consistent spacing                                            |
| Font and image delivery could be leaner                    | Six self-hosted WOFF2 files, critical font preload, eager hero, responsive Next Image and local WebP assets                           |
| Every page reused the hero metadata description            | Page-specific NL/EN descriptions and language-specific social artwork                                                                 |
| Reviewer handoff needed to be quicker                      | Live links, asset list, documented palette/rationale, image provenance and verification report                                        |

No claims of measured conversion uplift are made. These decisions improve clarity and reduce friction; no A/B test or conversion analytics were fabricated.

## Run locally

Requires Node.js 22+ and npm. No paid services are required. The existing workspace is already configured; keep its `.env.local`. Copy the example only for a fresh checkout.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env.local` and, if execution policy blocks npm.ps1, use `npm.cmd` instead of `npm`. Open http://localhost:3000. `/` redirects to Dutch.

The marketing website works without environment variables. Without complete storage configuration, the form displays a configuration notice and valid submissions return HTTP 503. No success is fabricated and no personal information is silently discarded or written to local files.

## Stack and structure

Next.js App Router, React, TypeScript, Tailwind CSS 4, Lucide, Zod and Supabase. The package lock pins the installed versions. Tailwind exposes the brand tokens; custom CSS implements the editorial layouts and responsive behavior. Images use `next/image`; fonts and photographs are served locally.

- `src/app/[locale]/[[...slug]]/page.tsx`: localized pages and SEO metadata
- `src/components/`: navigation, reusable sections and accessible lead form
- `src/lib/content.ts`: complete, typed NL/EN dictionaries
- `src/lib/routes.ts`: equivalent localized routes and canonical origin
- `src/lib/lead-schema.ts`: shared browser/server Zod schema
- `src/lib/storage.ts`: server-only database configuration
- `src/app/api/leads/route.ts`: private lead submission endpoint
- `src/proxy.ts`: Dutch redirect and initial document language
- `supabase/schema.sql`: database tables, row security and atomic rate limiting
- `tests/site.spec.ts`: production-browser and conditional persistence tests
- `public/brand/`, `public/fonts/`, `public/images/`: brand and media assets

## Routes

| Page                | Dutch           | English              |
| ------------------- | --------------- | -------------------- |
| Home                | `/nl`           | `/en`                |
| How it works        | `/nl/werkwijze` | `/en/how-it-works`   |
| Property types      | `/nl/vastgoed`  | `/en/property-types` |
| About               | `/nl/over-ons`  | `/en/about`          |
| Property submission | `/nl/contact`   | `/en/contact`        |
| Privacy             | `/nl/privacy`   | `/en/privacy`        |

The language switch preserves the equivalent page. Unknown routes return a custom localized 404. Canonical URLs, hreflang, Open Graph, Twitter metadata, sitemap and robots are included. Set the canonical origin before deployment; the fallback `.example` domain is deliberately not represented as a live site.

## Brand system

The name combines **huur** (rent) with **baken** (a beacon or point of reference). The **Open Baken** identity uses two opposing building facades joined by a central lintel to form an H. The open center suggests a clear route forward. Its solid silhouette stays legible at favicon size; the signature pairs it with a carefully spaced Manrope wordmark. The SVG wordmark uses outlined paths, so it does not depend on a viewer having the font installed.

| Token          | Hex       | Role                                               |
| -------------- | --------- | -------------------------------------------------- |
| Deep navy      | `#142A35` | Primary type, actions and final conversion section |
| Warm off-white | `#F7F5F0` | Editorial canvas and inverse text                  |
| Muted sage     | `#86978B` | Supporting brand color                             |
| Soft sandstone | `#D7C9B4` | Warm accents and social typography                 |
| Copper         | `#B5815B` | Fine rules and small decorative details            |
| Forest         | `#263F38` | Owner/tenant perspective section                   |
| Ink sage       | `#526B60` | Accessible sage text and supporting icons          |

**Manrope** 400/500/600/700 is the interface and body face. **DM Serif Display** regular and italic provides the editorial headings. All six font files are self-hosted WOFF2, with `font-display: swap`; the regular body and heading faces are preloaded. Font licenses remain in `public/fonts/`. Body copy uses 16px; smaller sizes are reserved for labels and secondary metadata.

Brand assets:

- `public/brand/logo.svg`: navy outlined signature
- `public/brand/logo-light.svg`: off-white outlined signature
- `public/brand/mark.svg` and `mark-light.svg`: standalone architectural H
- `public/favicon.svg`: simplified mark on navy
- `public/favicon.ico`: 32px ICO fallback
- `public/apple-touch-icon.png`: 180px home-screen icon
- `public/opengraph-image.png`: 1200 × 630 English social preview
- `public/opengraph-image-nl.png`: matching Dutch social preview
- `public/brand/social-type-en.svg` and `social-type-nl.svg`: outlined social typography sources
- `scripts/brand-assets.mjs`: reproducible social previews, touch icon and ICO (`node scripts/brand-assets.mjs`)

Preserve the signature’s aspect ratio. Keep clear space at least as wide as its central opening. Use the inverse signature on dark backgrounds. The identity and page compositions are original; no existing company’s identity, claims or website were copied.

## Lead storage setup

1. Create a free Supabase project.
2. Run the complete `supabase/schema.sql` in its SQL editor.
3. Copy `.env.example` to `.env.local`.
4. Set the variables below. Restart Next.js after changing environment variables.

| Variable                    | Visibility  | Purpose                                                |
| --------------------------- | ----------- | ------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`      | Public      | Actual canonical HTTPS origin, no trailing slash       |
| `SUPABASE_URL`              | Server only | Supabase project URL                                   |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only | Service-role key; never publish or use a public prefix |
| `RATE_LIMIT_SECRET`         | Server only | At least 32 random characters for HMAC IP hashing      |

Generate a secret locally with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. Paste it into local or Vercel environment settings. Never commit the result.

Lead submissions include full name, email, phone, property city/type, rental status, consent, language and optional message, size, unit count and preferred contact method. The server records a timestamp and privacy version. A success screen is shown only after a successful database insert. Submissions do not send email; authorized operators review them in Supabase. No public lead listing or retrieval endpoint exists.

Tables have row-level security enabled, with no anonymous/authenticated policies. Only the server's service-role client writes leads. Personal details are never logged by application code or stored in browser storage. Requests are bounded to 16 KiB, validated on both sides and protected by a honeypot and same-origin checks. The browser receives localized field errors without database internals.

The atomic database function permits up to five valid submission attempts per source IP per hour. Only a secret-keyed HMAC is stored, never the raw IP. It uses Vercel's trusted IP header. When hosting elsewhere, verify that the reverse proxy overwrites incoming IP headers. Expired rate entries are deleted on the next request. Enable the optional hourly cleanup schedule in the SQL file for periodic cleanup during idle periods; entries can remain until that cleanup runs. Database outages return an error rather than bypassing the limit. Deployment-level protection remains advisable for high-volume abuse; this is not a distributed denial-of-service service.

The demo privacy copy accurately describes this demonstration. Before collecting real personal data, establish the responsible entity, privacy contact, retention policy and applicable legal requirements. Delete test leads after review. Do not put actual customer data in Git, test fixtures, screenshots or error reports.

## Verify

```sh
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm test
```

Playwright launches `next start`, so build first. Tests cover both languages and every page, equivalent-page language switching, HTML language, canonical metadata, 360/768/1024/1440/1920px layouts, mobile menu/Escape, keyboard FAQ/skip link, client/server validation, honeypot, request limits, honest missing-storage errors, 404s, SEO files, brand assets and axe WCAG A/AA checks. Screenshots are generated in ignored `test-results/`; the local HTML report is `playwright-report/index.html`.

Playwright automatically loads `.env.local` when present. Three real-persistence tests skip when credentials are absent, including in GitHub CI, where production secrets are intentionally not configured. With credentials available, the tests exercise the API and both Dutch/English forms against real Supabase, verify the rows, and remove only the synthetic records they created. Be mindful of the five-attempt limit when repeating these tests. Four additional checks run the real application against an isolated failure-injection backend: failed inserts and rate-limit failures must never produce success, and denied requests must never reach the insert.

```sh
npm test -- tests/persistence.spec.ts
npm test -- tests/storage-failure.spec.ts
```

Automated accessibility checks supplement manual review; they do not certify full accessibility. Chromium checks are included; cross-browser and assistive technology review should accompany a real launch.

## Deploy to Vercel

1. Create a GitHub repository and add its URL as `origin`; this project does not push automatically.
2. Push the committed source, then import that repository into Vercel. Select **Next.js**, root directory `.`, build command `npm run build`, and the default Next.js output settings. Do not use a static export: the lead endpoint requires a server.
3. Add all four environment variables in Vercel for the intended environment. Use a different database for previews if needed.
4. Confirm that the Supabase schema has been applied before accepting submissions.
5. Deploy. Verify the actual HTTPS URL, both languages, metadata, mobile menu and one synthetic lead in Supabase. Remove the test lead afterward.
6. Point `NEXT_PUBLIC_SITE_URL` to the final production origin and redeploy, so canonicals, sitemap and social URLs agree.

The website is deployed at https://huurbaken-three.vercel.app. The private source repository is https://github.com/Lihan37/huurbaken and is connected to Vercel. Supabase project `huurbaken` (`limlamxnuponiyyanfpq`) runs in Frankfurt (`eu-central-1`) under Lihan’s Org using its free-plan defaults. All four environment variables are configured locally and for Vercel production. Both live language forms have been submitted successfully and their rows verified in Supabase. Two clearly labeled synthetic live-verification records are retained for review; no existing data was deleted.

## Media provenance

The photographs illustrate architectural types and atmosphere; they are not claimed acquisitions, inventory or property owned by HUURBAKEN. All are downloaded locally and optimized as WebP. The site uses responsive Next Image delivery, meaningful crops and explicit illustrative captions. There are no runtime stock-image hotlinks.

| Local asset               | Photographer / source                                                                                          | Subject                                         |
| ------------------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `berlin-residence.webp`   | [Dirk Le., Pexels](https://www.pexels.com/photo/berlin-residential-building-with-ivy-covered-facade-38853567/) | Characterful Berlin residential facade          |
| `residential-facade.webp` | [Pawel Czerwinski, Unsplash](https://unsplash.com/photos/beige-apartment-building-facade-HruS4T_6hEw)          | Pale residential windows and balconies          |
| `german-house.webp`       | [Sergej, Pexels](https://www.pexels.com/photo/charming-rural-house-in-coesfeld-germany-36650724/)              | Traditional house in Coesfeld, Germany          |
| `berlin-balconies.webp`   | [János Csatlós, Pexels](https://www.pexels.com/photo/living-levels-apartment-building-in-berlin-20695815/)     | Contemporary Berlin residential architecture    |
| `ratingen-residence.webp` | [Eugenia Pan’kiv, Unsplash](https://unsplash.com/photos/brick-apartment-building-on-a-cloudy-day-6DCoN0mcQiw)  | Brick residential building in Ratingen, Germany |

The source pages identified these as free photographs when checked on 6 December 2026. Usage is governed by the [Pexels license](https://www.pexels.com/license/) and [Unsplash license](https://unsplash.com/license). No endorsement, tenant identity or ownership claim is implied. Google Fonts’ copyright and SIL Open Font License notices are bundled locally. No paid stock license or generated property photography is required.

## Current status and remaining steps

See `TEST-RESULTS.md` for the verified local and live results. The website and persistent lead form are live. Production environment values are private and `.env.local` remains ignored by Git. Preview deployments intentionally require their own storage configuration. Before real business use, replace the fictional company context and finalize the privacy information.

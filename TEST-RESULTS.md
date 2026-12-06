# Verification report

Verified on 6 December 2026 using Node.js 22 and Chromium, against the local production server and the public HTTPS deployment. The premium design upgrade retains the existing routes, lead API, Zod schema and database integration.

## Supabase

- Project: **huurbaken** (`limlamxnuponiyyanfpq`), healthy, Frankfurt (`eu-central-1`).
- Organization: **Lihan’s Org**, created using its free-plan defaults. No paid size or upgrade was selected.
- The organization’s projects were listed before creation; no existing huurbaken project existed. No duplicate Supabase or Vercel project was created.
- The new database had neither target table. Existing `supabase/schema.sql` was applied inside a transaction.
- `leads` and `lead_rate_limits` both exist and have RLS enabled.
- Anonymous and authenticated roles lack SELECT and INSERT privileges on both tables.
- `claim_lead_attempt` is a security-definer function with `search_path=public`. Only the server role has execution access; anonymous and authenticated execution is denied.
- A rate-limit verification transaction allowed attempts 1–5 and denied attempt 6, then rolled back the entire test.

## Premium design verification

- Replaced the roofline logo with an original architectural H and an outlined, portable wordmark; created navy/inverse signatures and standalone marks.
- Replaced luxury-interior imagery with five locally hosted, source-attributed residential photographs; source license links are in README.md.
- Reviewed desktop and mobile screenshots for first impression, typography, hero crop, section rhythm and contact-form structure.
- Required and optional form information is separated; email/phone/city/message guidance is linked through accessible descriptions.
- The mobile menu, same-page language switching, validation and exact translated success confirmations remain functional.
- Dutch and English social previews, Apple touch icon, both favicons, page-specific metadata, canonical URLs and hreflang are included.
- All six font files now use WOFF2; critical body/heading fonts are preloaded and the hero is eagerly loaded with high fetch priority. No formal Lighthouse score is claimed.
- Decorative motion respects reduced-motion preferences. No testimonials, company statistics, staff or acquisition claims were fabricated.

## Environment and credential handling

All four expected variables are configured in ignored `.env.local`: `NEXT_PUBLIC_SITE_URL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `RATE_LIMIT_SECRET`.

The existing Vercel project has the canonical origin and sensitive production credentials configured. Secret values were passed privately to the CLI, never printed or committed. The actual service-role value was checked against all tracked files and `.next/static` browser assets: no match was found. Preview environments do not receive production database credentials automatically.

## Tests

| Check                                                          | Result                                                                                        |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| TypeScript                                                     | Passed                                                                                        |
| ESLint                                                         | Passed                                                                                        |
| Production build                                               | Passed locally and on Vercel                                                                  |
| Existing navigation, responsive, form and accessibility checks | 21 passed                                                                                     |
| Real Supabase API persistence                                  | Passed                                                                                        |
| Real Supabase browser persistence                              | Dutch and English passed                                                                      |
| Failed database inserts                                        | Dutch and English showed errors, retained input and never showed success                      |
| Failed rate-limit RPC                                          | HTTP 503, no insert attempted                                                                 |
| Rate-limited request                                           | HTTP 429, no insert attempted                                                                 |
| Total distinct local browser checks                            | 28 passed in a complete run, including real Supabase persistence and all failure checks       |
| Responsive layouts                                             | All 12 localized pages checked without horizontal overflow at 360, 768, 1024, 1440 and 1920px |
| Accessibility                                                  | Axe WCAG 2 A/AA and 2.1 AA checks passed on 8 page/language combinations                      |

The failure checks use the actual Next.js endpoint and form against an isolated HTTP backend that injects database failures. They do not change production credentials, take the live database offline, or represent a mock success as actual persistence.

Playwright loads local environment values automatically. In CI without production credentials, the three real-persistence tests explicitly skip; all remaining checks run. Test cleanup targets only unique synthetic records created by that test, never existing data.

## Live website

https://huurbaken-three.vercel.app

- Both `/nl/contact` and `/en/contact` were exercised through Chromium against the public HTTPS origin.
- Both POST requests returned HTTP 201 and `{ok:true}`.
- Both displayed the correct translated success confirmation.
- Both resulting records were read back from Supabase, verifying the language, privacy consent, preferred contact method, size and unit count.
- Two new records named `Live verification NL …` and `Live verification EN …` are retained for inspection. They contain only synthetic information and are explicitly labeled as deployment verification.
- All 12 localized pages returned HTTP 200 with the correct document language and canonical URLs.
- Sitemap and robots use the real HTTPS origin; a nonexistent route returned HTTP 404.

No existing lead or other project data was deleted. The website remains a fictional hiring-challenge company and does not promise real purchases or follow-up.

## GitHub and deployment

Source repository: https://github.com/Lihan37/huurbaken (private). The existing Vercel project is connected to its master branch. Changes are committed and pushed normally, without force-pushing. Deployment revision and CI state are checked before handoff.

## Remaining limitations

No infrastructure blocker remains after successful live persistence verification. No cross-browser, screen-reader or real-device certification is claimed. Before genuine business use, replace the fictional identity and finalize the responsible entity, privacy contact, retention policy and applicable business information.

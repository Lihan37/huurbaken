# Verification report

Verified locally on 6 December 2026 using Windows, Node.js 22 and Chromium, against the production Next.js server.

| Check                                | Result                                                                                                                                    |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript (`npm run typecheck`)     | Passed                                                                                                                                    |
| ESLint (`npm run lint`)              | Passed, no warnings                                                                                                                       |
| Production build (`npm run build`)   | Passed                                                                                                                                    |
| Playwright (`npm test`)              | 21 passed; 1 conditional live-storage test skipped                                                                                        |
| Responsive layouts                   | No horizontal overflow at 360, 768, 1024, 1440 and 1920px                                                                                 |
| Desktop and mobile visual inspection | Completed using generated screenshots                                                                                                     |
| Dutch / English navigation           | All 12 localized pages and equivalent-page switches passed                                                                                |
| Metadata                             | Document language, canonical URLs, hreflang generation, sitemap and robots implemented; canonical/document language browser checks passed |
| Keyboard interaction                 | Skip link, FAQ, mobile menu, Escape and focus restoration passed                                                                          |
| Forms                                | Required fields, malformed email/phone, consent and localized errors passed                                                               |
| Server validation                    | Invalid, cross-origin, oversized and honeypot requests rejected                                                                           |
| Missing storage                      | Valid request returns 503; translated notice shown; no false success                                                                      |
| Accessibility                        | Axe WCAG 2 A/AA and 2.1 AA checks passed on 8 page/language combinations                                                                  |
| Assets and missing pages             | SVG logos, both favicons, social image and actual HTTP 404 checked                                                                        |
| Dependency audit                     | 0 vulnerabilities reported during installation                                                                                            |

## Persistence status

The complete server-side Supabase integration, database schema, row-level security and database-backed rate-limit function are included. No Supabase URL, service-role key or rate-limit secret was supplied. Therefore actual database insertion and rate-limit enforcement have **not** been verified against a live database. The conditional integration test is present and skips explicitly; it is not counted as a pass. No mock database result is reported as real persistence.

## Deployment status

No remote repository or Vercel account/project was supplied. Git is initialized and source is committed locally. No push or deployment has been performed; no live HTTPS URL has been verified.

## Remaining manual steps

1. Create a free Supabase project; execute `supabase/schema.sql`.
2. Configure `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and a random `RATE_LIMIT_SECRET` of at least 32 characters. Set `NEXT_PUBLIC_SITE_URL` to the intended HTTPS origin.
3. Run the conditional persistence test against a disposable/test database and inspect the stored synthetic lead. Delete any remaining test records.
4. Create a GitHub remote, add it as `origin` and push the local commits.
5. Import the repository into Vercel as a Next.js project; add the environment variables and deploy.
6. Verify the resulting HTTPS URL, NL/EN pages, metadata and one synthetic submission. If the final origin differs, update `NEXT_PUBLIC_SITE_URL` and redeploy.
7. Before genuine business use, replace the fictional identity and finalize the responsible entity, privacy contact, retention policy and required business information.

Cross-browser, screen-reader and real-device testing have not been performed. No real business claims, employees, registration details or acquisitions are presented. See README.md for the brand palette, font licensing, image provenance and detailed deployment commands.

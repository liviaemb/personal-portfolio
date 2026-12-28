# LÍVIA MOURA

Static-first portfolio built with Next.js App Router, TypeScript, Tailwind CSS and next-intl. The root redirects to English. All four routes (/en, /pt-BR, /es and /fr) are prerendered with locally bundled fonts. No database, credentials or authentication required.

## Development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`. Open http://localhost:3000.

Edit translated content in `app/messages.ts` and theme tokens in `app/globals.css`. Before publishing, set SITE_URL to the verified public origin at build time for canonical and hreflang links (defaults to https://liviamoura.com). The localized /[locale]/projects/ourtrip case study uses Chromium captures from [the public demo](https://github.com/liviaemb/ourtrip-demo/tree/b0c758edec7dd9b5d7897acd80953d51b7a45b0f/docs). Retain the artwork terms in docs/assets.md there and public/ourtrip/lucide-license.txt when reusing them.

## Validation

Executable Gherkin scenarios, the full QA coverage matrix, privacy audit limitations, and CI reports are documented in [docs/testing.md](docs/testing.md).


Run from the repository root with port 3000 free.

```sh
npm ci
npm run lint
npm run typecheck
npm run build
node tests/privacy.mjs
npx playwright install --with-deps chromium
npm test
npm run allure:generate
npm run allure:open
```

Playwright starts the production server and checks navigation and locale switching at desktop and mobile sizes. Set CHROMIUM_PATH to use an existing Chromium executable. Run `npm start` separately for a manual preview after building.

## Professional profile

The profile covers 5+ years of experience, four industry domains and three academic qualifications. The exchange in Canada is listed separately from the qualifications. English is the default locale.

- Update roles, project dates, tools, certificates and approved personal metrics in `app/profile.ts`. Keep narrative copy in `app/messages.ts` for all four languages.
- Render the timeline and native keyboard-accessible disclosures in `app/profile-sections.tsx`. Certificate records accept an optional local badge path and official verification URL. Leave these absent until verified.
- Use `app/metrics.tsx` for approved figures only. Project scope requires the project name and belongs inside the relevant project. Keep reach, retention, coverage and compliance figures out of the repository and build until approved.
- Playwright checks localized headings, accent rendering in the wordmark text, timeline controls, approved totals and viewport width with all projects expanded. Review source and generated content for confidential information before publishing.

## Quality evidence

See the [quality audit](docs/quality-audit.md) and [test matrix](docs/testing.md). The full test command includes Gherkin and axe. The standalone Allure 3 report is at `allure-report/index.html`. In GitHub Actions, open the Frontend run and download `allure-report`, `allure-results` or `playwright-reports` under Artifacts. Review diagnostics before sharing. Set `SITE_URL` to the verified HTTPS origin before the production build so social previews, robots and sitemap URLs use the same origin as the canonical links.

## Production

Next.js exports static HTML, route data and hashed assets to `out/` for Cloudflare Pages Direct Upload. Use Node 24, `npm ci`, `SITE_URL=https://liviamoura.com npm run build` and `npm start` to inspect the export at http://127.0.0.1:3000/en. Run `npm test` with the local server stopped. Production requires an approved manual GitHub Actions run on master. See the [deployment guide](docs/deployment.md) for preview, DNS, safeguards and rollback.

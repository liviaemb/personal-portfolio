# LÍVIA MOURA

Static-first portfolio built with Next.js App Router, TypeScript, Tailwind CSS and next-intl. The root redirects to English. All four routes (/en, /pt-BR, /es and /fr) are prerendered with locally bundled fonts. No database, credentials or authentication required.

## Development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`. Open http://localhost:3000.

Edit translated content in `app/messages.ts` and theme tokens in `app/globals.css`. Before publishing, set SITE_URL to the verified public origin at build time for canonical and hreflang links (defaults to http://localhost:3000). Review the OURTRIP case study, work history, tools, certifications and contact links before replacing placeholders.

## Validation

Run from the repository root with port 3000 free.

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install --with-deps chromium
npm test
```

Playwright starts the production server and checks navigation and locale switching at desktop and mobile sizes. Set CHROMIUM_PATH to use an existing Chromium executable. Run `npm start` separately for a manual preview after building.

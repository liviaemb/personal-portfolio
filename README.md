# Lívia Moura · Senior QA Engineer

[View portfolio](https://personal-portfolio-livia.pages.dev/en) · [Selected work](https://personal-portfolio-livia.pages.dev/en#work)

My portfolio brings together QA case studies, professional experience and certifications in English, Brazilian Portuguese, Spanish and French.

| Home | Playwright case study |
| --- | --- |
| [![Lívia Moura’s homepage with a geometric ladybug](docs/images/home.png)](docs/images/home.png) | [![Playwright case study with Allure results](docs/images/case-study.png)](docs/images/case-study.png) |

Built with Next.js, TypeScript, Tailwind CSS and next-intl. Playwright and axe check navigation, language switching and accessibility.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Edit [profile data](app/profile.ts) or [translations](app/messages.ts).

## Verify and deploy

Stop the dev server before running the checks.

```sh
npx playwright install --with-deps chromium
npm run lint && npm run typecheck && npm run build && npm test
```

Set `SITE_URL` to the public origin before the production build. Cloudflare Pages serves the static export from `out/`.

[Test matrix](docs/testing.md) · [Quality audit](docs/quality-audit.md) · [Deployment guide](docs/deployment.md)

OurTrip screenshots follow the [demo artwork terms](https://github.com/liviaemb/ourtrip-demo/blob/b0c758edec7dd9b5d7897acd80953d51b7a45b0f/docs/assets.md) and [Lucide license](public/ourtrip/lucide-license.txt).

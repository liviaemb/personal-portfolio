# Portfolio quality engineering

## Test suites

The portfolio uses Playwright with desktop Chromium (1440 × 900) and mobile Chromium (360 × 780). The existing UI specs cover professional content, navigation, localization, portfolio projects, contact, and Light/Dark themes.

The executable Gherkin scenarios live in `tests/features/*.feature`. `tests/bdd.spec.ts` reads the subset of Gherkin used here (Feature, Scenario, Given/When/Then/And/But) and maps every step to Playwright. An unknown step or unsupported syntax fails rather than being silently ignored. This is a deliberately small in-repository runner, **not** the full Cucumber or playwright-bdd feature set: it does not support Scenario Outlines, Examples tables, tags, Background, hooks, or data tables.

### BDD coverage matrix

| Feature | Scenarios | Covered |
| --- | ---: | --- |
| Navigation | 5 | Seven links, PT-BR/EN/ES/FR, hashes, overflow |
| Projects and contact | 6 | OURTRIP, placeholder, 404, external links, dropdown, menu |
| Light/Dark | 3 | Light default, theme persistence, locale preservation |
| **Total** | **14** | **28 expected executions** (14 desktop + 14 mobile) |

Counts describe test definitions and expected executions, not a passing result. The existing `*.spec.ts` tests are additional to these cases. Playwright reports contain actual execution totals.

### Execute

```sh
npm ci
npm run lint
npm run typecheck
npm run build
node tests/privacy.mjs
npx playwright install chromium
npm test
```

For BDD scenarios alone: `npx playwright test tests/bdd.spec.ts`. Playwright starts the production server on port 3000. Ensure the port is free.

CI runs these checks on pull requests and uploads `playwright-report/` and `test-results/` as an artifact on success or failure (when present). JUnit results are at `test-results/junit.xml`.

### Privacy limitations

`tests/privacy.mjs` scans `public`, generated static assets, and server route assets for private repository links, embedded JWTs, service credentials and private-key markers. This is a **defense-in-depth heuristic**, not proof that all real trip data is absent. Public demo content is intentionally fictional. Before release, manually inspect any new text, images, screenshots, URLs, generated files and project metadata; do not copy real OURTRIP itinerary, attachments, traveler names or financial records into the public repository.

### Release gate

Require green lint, typecheck, production build, privacy scan and desktop/mobile Playwright suites before merging. Test Lighthouse/contrast and verify production `SITE_URL` separately. Do not claim Lighthouse scores until measured on the production build.

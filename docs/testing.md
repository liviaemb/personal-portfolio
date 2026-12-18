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

## Reporting and coverage

Playwright discovers each specification once. The desktop (1440×900) and mobile (360×780) projects run Chromium at different viewport sizes with reduced motion. Mobile here means viewport coverage, without physical touch hardware or Safari emulation.

| Definitions | Unique | Desktop | Mobile | Total |
| --- | ---: | ---: | ---: | ---: |
| Home, localization, contact, projects and theme | 37 | 37 | 37 | 74 |
| Executable Gherkin | 14 | 14 | 14 | 28 |
| Accessibility, four locales × two themes | 8 | 8 | 8 | 16 |
| Total | 59 | 59 | 59 | 118 |

Each accessibility case scans home with an open disclosure, the public case study and one representative placeholder. These 48 scans are steps within 16 executions. The BDD adapter preserves the original keyword in each Playwright step and matches the remaining text against its definitions. Undefined steps fail. Do not run BDD again to populate the report.

The shared fixture labels features and scenarios, browser and observed locale journeys. The Playwright parent suite identifies the viewport. API-only checks have no browser navigation. Allure Report 3, Playwright HTML and JUnit consume the same events. CI permits one retry and treats flaky outcomes as failures. Retries are attempts, not additional definitions.

```sh
npm test
npm run allure:generate
npm run allure:open
```

The npm test command clears previous raw results. Direct Playwright commands append to them. Archive any evidence you need before starting another run. Generation replaces the local HTML report. Open the standalone `allure-report/index.html` directly or use the loopback server above. Run generation even after a test failure to inspect the diagnostics.

Under **Actions → Frontend → run → Artifacts**, download `playwright-reports` (HTML and JUnit), `allure-results` (raw JSON and attachments) and `allure-report` (generated report). Retention is 14 days. Failed tests retain screenshots and traces, which may include DOM content, source snippets and network traffic. Use only public demo inputs and review attachments, metadata and links before sharing. Never include secrets or private travel information.

For a future approved static release, extract the generated report, review the embedded evidence, then serve the reviewed HTML from a dedicated static origin with suitable access controls. Keep raw results and traces out of the public directory. This workflow only produces CI artifacts.

See [the quality audit](quality-audit.md) for measured results and manual checks.

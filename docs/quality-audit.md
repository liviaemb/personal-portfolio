# Phase 5 quality audit

## Method

Compared the production build at `7a138be` with the implementation at `12d3fd1`. Both used Node 24.22.3, Next 16.5.1 (webpack), Linux with a two-CPU quota and headless Chromium 156.0.8078.79. Checks ran against `next start` on localhost without deployment. A clean install, lint, type generation and TypeScript checks, build, privacy scan and the original 102 executions passed before changes.

Lighthouse 13.9.0 ran programmatically outside the app dependency tree. Each pass launched a fresh Chromium process. For each URL, use a new Puppeteer page per combination, set localStorage theme before document scripts with evaluateOnNewDocument, then pass the page to Lighthouse navigation. Check the resulting document theme. Use default mobile and desktop preset simulated throttling, storage reset, 500 ms post-load pause and 500 ms network and CPU quiet thresholds. Run sequentially in EN, EN case study, PT-BR, ES, FR order, mobile then desktop, Light then Dark. Browser caches reset between navigations. Server-side image optimization can warm during a pass.

One sample per cell measures a lab snapshot. Local latency, CPU scheduling, server cache and simulation can move the scores. Repeat on the confirmed production origin and compare medians and field data before drawing conclusions about real visitors.

Scores are **Performance / Accessibility / Best Practices / SEO** out of 100. Metrics are **LCP (ms) / CLS (unitless) / TBT (ms)**. Targets are 95 per category.

| Route | Viewport | Theme | Before scores | Before metrics | Final scores | Final metrics |
|---|---|---|---|---|---|---|
| /en | desktop | light | 100/100/100/100 | 232.0 / 0.0032 / 3 | 100/100/100/100 | 228.0 / 0 / 0 |
| /en | desktop | dark | 100/100/100/100 | 226.0 / 0.0032 / 0 | 100/100/100/100 | 224.0 / 0 / 0 |
| /en | mobile | light | 98/100/100/100 | 903.0 / 0.0026 / 151.5 | 89/100/100/100 | 880.0 / 0 / 444 |
| /en | mobile | dark | 99/100/100/100 | 764.0 / 0.0026 / 102.8 | 99/100/100/100 | 762.0 / 0 / 97 |
| /pt-BR | desktop | light | 100/100/100/100 | 227.0 / 0.0033 / 27 | 100/100/100/100 | 227.0 / 0 / 0 |
| /pt-BR | desktop | dark | 100/100/100/100 | 232.0 / 0.0033 / 0 | 100/100/100/100 | 221.0 / 0 / 0 |
| /pt-BR | mobile | light | 99/100/100/100 | 766.0 / 0.0026 / 140.3 | 100/100/100/100 | 762.0 / 0 / 85.1 |
| /pt-BR | mobile | dark | 99/100/100/100 | 770.0 / 0.0026 / 118 | 100/100/100/100 | 784.0 / 0 / 90 |
| /es | desktop | light | 100/100/100/100 | 213.0 / 0.0033 / 0 | 100/100/100/100 | 231.0 / 0 / 0 |
| /es | desktop | dark | 100/100/100/100 | 242.0 / 0.0033 / 24.5 | 100/100/100/100 | 210.0 / 0 / 2.5 |
| /es | mobile | light | 96/100/100/100 | 806.0 / 0.0026 / 225.5 | 99/100/100/100 | 760.0 / 0 / 94 |
| /es | mobile | dark | 96/100/100/100 | 825.0 / 0.0026 / 236.5 | 99/100/100/100 | 802.0 / 0 / 104 |
| /fr | desktop | light | 100/100/100/100 | 222.0 / 0.0032 / 1.0 | 100/100/100/100 | 225.0 / 0 / 4 |
| /fr | desktop | dark | 100/100/100/100 | 230.0 / 0.0032 / 4 | 100/100/100/100 | 225.0 / 0 / 17.5 |
| /fr | mobile | light | 93/100/100/100 | 901.0 / 0.0026 / 325.5 | 98/100/100/100 | 803.0 / 0 / 174.0 |
| /fr | mobile | dark | 99/100/100/100 | 762.0 / 0.0026 / 92.9 | 99/100/100/100 | 761.0 / 0 / 110.5 |
| /en/projects/ourtrip | desktop | light | 100/100/100/100 | 361.0 / 0.0011 / 3 | 100/100/100/100 | 351.0 / 0 / 0 |
| /en/projects/ourtrip | desktop | dark | 100/100/100/100 | 362.0 / 0.0011 / 7 | 100/100/100/100 | 361.0 / 0 / 0 |
| /en/projects/ourtrip | mobile | light | 100/100/100/100 | 1230.0 / 0.0008 / 82 | 100/100/100/100 | 1514.0 / 0 / 52 |
| /en/projects/ourtrip | mobile | dark | 100/100/100/100 | 1519.0 / 0.0008 / 80 | 100/100/100/100 | 1522.0 / 0 / 77.5 |

The first final pass met all four targets in 19 of 20 combinations. EN mobile Light had 444 ms TBT and a performance score of 89. Two additional fresh-browser runs returned 97 (901 ms LCP, 0 CLS, 184.5 ms TBT) and 99 (765 ms LCP, 0 CLS, 110 ms TBT). All three other categories scored 100 in each repeat. The three-run median performance was 97. The original outlier remains in the table. Monitor script evaluation and main-thread variability on slower phones. Case-study mobile Light LCP rose by 284 ms in the single sample and remained under 1.6 seconds.

On EN mobile Light the primary font requests began around 101 ms versus 277 ms in the baseline trace. CLS fell to zero across the matrix. Timing differences alone cannot establish causality.

Final local checks passed across lint, typecheck, build, privacy, 118 Playwright executions and standalone Allure generation. The report contained 59 results per viewport, including 28 BDD executions overall and 16 accessibility executions with 48 scans. No tagged axe violations were reported. No failure attachments were produced.

## Loading and stability

The baseline request chain deferred both primary variable fonts until CSS discovery. Next local font now preloads the same Latin Manrope and Space Grotesk WOFF2 faces with swap and fallback metrics. The build emits the two primary files and two IBM Plex Mono assets. Keep the Latin coverage under review if translations expand to other scripts. The case hero already uses responsive preloading, the gallery has intrinsic dimensions and responsive sizing, and the homepage artwork is inline SVG. Retained these choices. The reporting and axe packages run outside the browser application. No evidence warranted replacing the framework runtime.

## WCAG 2.2 AA review

The baseline Lighthouse sample did not flag accessibility failures. Code review found the decorative language caret and duplicate locale abbreviation within the control label. Hid the decorative span from assistive technology while preserving the localized accessible name and native select. Reduced focus offset on tightly spaced upcoming cards to avoid overlap. These are preventive improvements.

Reviewed skip links, landmarks, heading order, project links, image alternatives, localized controls and native disclosures. Playwright checks theme state and persistence, skip navigation, disclosure keyboard actions, accessible contact names, localized page metadata, responsive navigation and Escape focus return. Programmatic tab traversal on PT-BR home at 320, 360 and 1440 CSS pixels in both themes found no missing outlines or fully header-obscured focused controls in the sampled forward tab order. Reduced motion disables smooth scrolling. The axe WCAG A/AA checks include contrast and cover four languages × two themes × two viewports × three page types.

Manual sign-off still needed before claiming conformance:

- Use NVDA with Firefox and VoiceOver with Safari. Listen for correct language, link purpose, disclosure state, menu focus return and theme announcements. Check whether the action label plus pressed state is clear.
- Traverse forward and backward with keyboard only. Inspect ring contrast on every background, sticky header overlap, forced colors, text spacing and reflow at 200–400% zoom.
- Test physical touch targets, landscape orientation, long translations and reduced motion on iOS and Android. Review gallery descriptions with a human reader. Inspect contrast in hover, selected and other transient states.

Automated checks cover a subset of WCAG. A passing result does not establish full conformance.

## Search, privacy and release

The root redirects to English. Localized titles, descriptions, self-canonicals and hreflang for en, pt-BR, es, fr and English x-default are retained. Added localized Open Graph titles, descriptions, URLs, locales and images using the existing icon or public case cover. Check icon cropping and preview eligibility with target social clients. Generated robots.txt allows crawling so crawlers can read placeholder noindex tags. The sitemap lists only the eight home and public case URLs. Set `SITE_URL` to the verified public HTTPS origin at build time. The local default is http://localhost:3000. Live indexing and crawler responses remain unverified.

The privacy scan checked 149 baseline and 157 final assets. This pattern scan cannot certify visual content. Review screenshots, traces and report attachments before any external publication. See [testing](testing.md) for evidence handling and the manual release gate. No deployment or public report hosting is part of this audit.

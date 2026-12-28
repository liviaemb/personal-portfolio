# Portfolio deployment

## Architecture

Use [Cloudflare Pages static export](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) with Direct Upload. Next.js 16 generates four locale trees and all project slugs at build time. No request-time data, middleware or API is required. A content change requires a rebuild. Keep the complete `out/` directory including route payloads, fonts, icons, images, `_next`, `_headers`, `_redirects` and top-level `404.html`. The latter prevents SPA fallback for unknown routes. Pages serves extensionless HTML. The root uses a temporary 302 to /en. Only hashed static assets receive immutable caching.

Next Image retains dimensions and lazy loading but serves source files without the optimizer or responsive resizing. Compress large artwork before committing. Reassess hosting for dynamic routes or image transformations. [Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) currently recommends vinext. The [OpenNext adapter](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/) can run Next.js on workerd with nodejs_compat and a compatibility date from 2024-09-23, plus Cloudflare Images for optimization. This adds adapter compatibility checks, runtime testing and potentially billable image services. [Free Workers](https://developers.cloudflare.com/workers/platform/limits/) allows 100,000 dynamic requests daily and 10 ms CPU per HTTP request. The portfolio needs no Worker.

## Build and verify

Use Node 24 and the committed npm lockfile, including Wrangler. SITE_URL is public build input. Keep the same canonical origin for preview and release.

```sh
export SITE_URL=https://liviamoura.com
npm ci
npm run lint
npm run typecheck
npm run build
node tests/privacy.mjs
npx playwright install --with-deps chromium
npm test
npm run allure:generate
```

Playwright starts Wrangler at http://127.0.0.1:3000. For manual inspection use npm start separately. Keep reports private in Actions artifacts. Only out/ is deployable.

## Owner setup and preview

1. Create a [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) Pages project with production branch master. With an authorized Wrangler session use `npx wrangler pages project create "$PROJECT" --production-branch master`, setting PROJECT to the chosen unique name. Do not enable Git auto-deploys. Confirm the assigned pages.dev hostname in the dashboard.
2. Use a separate account-scoped preview token with Cloudflare Pages Edit on the target account, no DNS permissions. Keep CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN in a secure shell for upload only. Restrict preview access with Cloudflare Access if required. A preview URL can otherwise be read by anyone who knows it.
3. After successful CI on the exact reviewed feature commit, upload its clean build with the fixed nonproduction branch below. Verify the dashboard labels it Preview. Record the unique returned URL, SHA and run link in the PR. Run the suite in a clean shell without deployment credentials using that HTTPS URL as PREVIEW_URL.

```sh
npm run deploy:pages -- --project-name "$PROJECT" --branch phase-6-preview --commit-hash "$(git rev-parse HEAD)"
# In the test shell, set PREVIEW_URL to the deployment origin without a path.
PREVIEW_URL="${PREVIEW_URL:?Set preview origin first}" npm test
```

Verify / → /en, /pt-BR, /es, /fr, OURTRIP, placeholders and unknown URLs. Check header, keyboard and mobile navigation, language switching, persistent themes, LinkedIn and GitHub. Check canonical, hreflang, OG, noindex, sitemap, robots and response headers. Review visible content and screenshots for private details beyond the automated pattern audit. An Access login page requires authorized test access before remote tests can pass.

## Production approval

Protect master with review and the Frontend check. Configure the GitHub production environment **before** enabling releases. Limit deployment branches to master, require owner review and prevent self-review where supported. If approvals are unavailable, withhold credentials until approval. Store environment secrets CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (separate token, Account → Cloudflare Pages → Edit for the selected account only). Set environment variable PAGES_PROJECT to the project name. No zone or registrar privileges are needed.

After homologation, authorized merge and explicit release approval, select Publish portfolio on master and enter its full SHA. The workflow runs Frontend again and publishes the exact tested export after approval within one day. It serializes releases, verifies current master and project branch, rejects reruns and checks the live deployment hash. Inspect skipped jobs for branch or SHA mismatches. PR events only run checks. Never upload production manually from a workstation.

## Domain cutover requires separate owner approval

1. Export the current zone and record TTLs, nameservers, DNSSEC, CAA, MX, TXT, DKIM, SPF, DMARC and other services. Preserve all records and reconcile conflicts with their owners. If needed, add liviamoura.com to the same Cloudflare account, verify imported records and coordinate DNSSEC DS removal before switching nameservers at the existing registrar. Use the two assigned nameservers. After activation re-enable DNSSEC and publish the new DS if applicable.
2. After the approved release, add liviamoura.com and www.liviamoura.com under Pages → [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/). Verify the automatically created proxied CNAMEs for @ and www point to the exact production project hostname shown by Pages, without scheme or path. Apex flattening returns IPs. Stop on conflicting records. Do not overwrite mail or verification records.
3. Wait for Active domains and validated Universal SSL covering both names. Check restrictive CAA records if pending. Enable Always Use HTTPS after reviewing zone-wide impact. Create a Single Redirect matching `http.host eq "www.liviamoura.com"` with dynamic destination `concat("https://liviamoura.com", http.request.uri.path)`, 301, preserve query string. Keep hostname routing out of preview.
4. Check `dig NS liviamoura.com`, `dig A liviamoura.com`, `dig A www.liviamoura.com` and compare MX/TXT with the inventory. Run the following without disabling TLS validation. Confirm HTTPS, preserved path/query, one www permanent redirect, root 302 and final 200. Repeat the smoke suite with the primary HTTPS origin.

```sh
curl -IL http://liviamoura.com/
curl -IL 'https://www.liviamoura.com/fr?check=1'
curl -I https://liviamoura.com/en
```

## Recovery

For a bad release, obtain approval and use Pages → Deployments → previous successful production deployment → Rollback. Verify the active SHA, repeat smoke checks and revert the source via reviewed PR. For a first release with no previous deployment, use the approved pre-cutover DNS inventory to restore prior routing with the owner. Redirect rules and DNS are independent of Pages rollback. Check missing 404.html or route payloads for incorrect navigation, stale SITE_URL for wrong metadata, and project name, account scope and environment approval for upload failures. Rebuild through a fresh authorized dispatch if the artifact expires.

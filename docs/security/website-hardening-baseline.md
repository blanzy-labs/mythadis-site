# Mythadis website — security baseline (Part 1)

Status: repository controls and dependency checks are in place. Cloudflare zone settings and account access are Part 2.

## Scope and threat model
The Astro site runs as static assets on Cloudflare Pages, with a separate Pages Function at /api/claims that may store submitted material in Cloudflare KV when configured. The highest practical risks are account/deployment compromise, third-party dependency compromise, client-side injection/clickjacking, and abuse or leakage via the claim intake. There is no SSH service or user-managed web server to harden.

## Repo controls introduced

### Static response headers
The file public/_headers is consumed by Cloudflare Pages for STATIC asset responses only. It adds:
- Enforced browser restrictions for dangerous embeds, form targets and obsolete plugin objects (CSP base-uri, object-src, frame-ancestors, form-action, upgrade-insecure-requests).
- X-Frame-Options: SAMEORIGIN, explicit referrer policy, nosniff, permissions policy and a legacy plugin-policy header.
- A separate, more restrictive Content-Security-Policy-Report-Only for script/style/image/connect/frame sources. It allows known Cloudflare Turnstile and click-to-load YouTube frame origins. It does NOT block scripts, and there is no reporting endpoint configured. Inspect browser developer-tools console for violations on each route.

IMPORTANT: This is not yet a full restrictive CSP. Existing Astro/legacy pages include inline scripts, and Turnstile loads Cloudflare scripts/iframes. Do not copy the report-only policy into the enforcing header until all routes, embedded media and forms have been tested and the inline scripts migrated or safely nonced.

### Pages Function responses
functions/api/claims.ts explicitly sets no-store, anti-framing, privacy/referrer, cross-origin-resource, MIME and permissions headers. Cloudflare Pages does not apply the static _headers file to Function-generated responses. The Function also retains its existing Turnstile verification, payload size and field validation, controlled content types and safe response handling.

### Supply chain and CI
- .github/dependabot.yml requests weekly version-update PRs for pnpm/npm and GitHub Actions. No automated merge is enabled.
- On pull requests and pushes to main, the quality job uses Node 22.x and pnpm 11.13.1. It installs the frozen lockfile and runs `pnpm audit --audit-level low` before the site checks, build and tests.
- A low, moderate, high or critical finding fails the job. The audit includes development dependencies. A registry error also fails the step. The workflow does not configure branch protection or control the timing of Cloudflare builds.
- tests/site-security.test.mjs checks the browser policies, function response headers and Dependabot configuration.

## Initial dependency audit — 20 December 2026

The first audit of the original frozen lockfile reported **62 advisories: 2 critical, 24 high, 27 moderate and 9 low**. These figures are historical (before the critical-advisory remediation). See the updated results below.

- Astro critical advisory **GHSA-26w7-cxv4-gfx2**: AVIF optimisation RCE when processing attacker-controlled images; affected Astro < 7.2.8, patched 7.2.8. The site uses build-time Astro static generation. There is no indication this specific condition is exploitable through the public pages without a path for adversaries to supply an AVIF image to the build.
- Vite critical advisory **GHSA-p4f5-76q4-ffq7**: exposed development-server code execution; vulnerable Vite 8.0.0–8.1.6, patched 8.1.7. Vite development servers are not Cloudflare Pages' production runtime, but developer machine exposure matters.
- Other high advisories are reported in transitive dependencies including fast-uri, undici, zod, sharp, smol-toml, svgo and source-map-js; individual use and patches must be verified.
- A separate build-tool warning reported **pnpm 11.12.0 as broken/deprecated**. This release updates the repository and CI to pnpm 11.13.1 (the fixed 11.x release) without changing the existing lockfile.
- Do not expose `astro dev --host 0.0.0.0` or similar dev servers to untrusted networks during this period.

## Critical-advisory remediation — 20 December 2026

The dependency lockfile was regenerated using pnpm 11.13.1 on an isolated GitHub Actions runner, with the direct Astro requirement updated from `^7.2.3` to `^7.2.8` and the transitive Vite package constrained to `8.1.7` through the root pnpm workspace overrides.

- **Astro:** resolved to **7.5.2**, which is newer than the 7.2.8 fix for GHSA-26w7-cxv4-gfx2.
- **Sharp:** now **0.35.6**, exceeding the Sharp 0.35.4 minimum used by Astro's AVIF image-optimisation fix.
- **Vite:** resolved to **8.1.7**, the patched release for GHSA-p4f5-76q4-ffq7 on the 8.1.x branch.
- **Audit verification:** `pnpm audit --audit-level critical` exited successfully with **zero critical advisories**. The report at this stage showed **34 remaining: 13 high, 16 moderate and 5 low** (previously 62 total, including two critical).
- Astro type-check, production build and all 66 pre-existing automated tests passed on the regenerated dependency graph.
- The CI workflow was initially configured to reject critical advisories. The subsequent high-advisory remediation also makes high-severity audit findings blocking.
- `tests/critical-dependencies.test.mjs` asserts the patched versions and presence of the blocking audit gate. These checks complement, rather than replace, a live registry vulnerability audit.
- This is dependency remediation, NOT a penetration test and not proof of no compromise; the live static website remains separate from the dev-server-specific Vite attack condition.

**Follow-up:** The 13 high-severity advisories were cleared in the subsequent remediation recorded below. Reassess pinned overrides whenever updating Astro/Vite and its transitive dependencies so that they do not prevent future security patches. Do not expose local dev/preview servers to untrusted networks.

## High-advisory remediation — 20 December 2026

The frozen lockfile was regenerated using pnpm 11.13.1 on an isolated GitHub Actions runner. Every remaining high-severity finding traced to one of three transitive dependencies. The parent packages are Astro (unifont/undici and Vite plugin/source-map-js) and the Astro check/language-server toolchain (fast-uri).

- **fast-uri**: 3.1.5 → **3.1.7**, resolving five high advisories. Existing root pnpm override was the reason the vulnerable version persisted.
- **undici**: 8.10.0 → **8.12.2**, resolving seven high advisories.
- **source-map-js**: 1.2.1 → **1.2.2**, resolving one high advisory.
- Original critical fixes remain locked: **Astro 7.5.2**, **Vite 8.1.7**.
- **Verified registry audit:** `pnpm audit --audit-level high` completed successfully with **zero high and zero critical**. That left **9 lower-severity advisories: 7 moderate, 2 low**. Initial audit: 62 total (2 critical, 24 high, 27 moderate, 9 low). After first remediation: 34 (13 high, 16 moderate, 5 low).
- Astro checks, production build and **69 previously established tests** passed after the three package updates on the isolated builder.
- At this stage the workflow blocked both high and critical findings. New `tests/high-dependencies.test.mjs` verifies patched minimum versions and CI policy; the live audit remains authoritative for new advisories.
- Temporary branch-only lockfile-generation workflow was removed before merge.

## Moderate and low advisories — 20 December 2026

The [full audit of the previous lockfile](https://github.com/blanzy-labs/mythadis-site/actions/runs/50665642285) identified seven moderate findings and two low findings. Both low findings came from fast-uri.

| Package | Previous | Resolved | Moderate | Low | Path |
| --- | --- | --- | ---: | ---: | --- |
| fast-uri | 3.1.7 | 3.1.9 | 3 | 2 | Astro language server → YAML tooling → ajv |
| css-what | 7.0.0 | 8.1.0 | 3 | 0 | Astro → SVGO, both directly and through css-select |
| semver | 7.8.5 | 7.8.6 | 1 | 0 | Astro language server → volar-service-typescript |

pnpm 11.13.1 [regenerated the lockfile and found no known vulnerabilities](https://github.com/blanzy-labs/mythadis-site/actions/runs/50665734829) at the low threshold. The frozen install, Astro check and 35-page production build passed. No findings were suppressed. This result applies to this dependency graph at audit time.

SVGO 4.1.0 and css-select 6.0.0 still declare css-what 7.x. The override crosses a major version. An [SVG compatibility test](https://github.com/blanzy-labs/mythadis-site/actions/runs/50667205405) exercised the installed SVGO inlineStyles plugin with child and class selectors. Both paths received their expected colours. Recheck that behaviour on upgrades. Retire the override once both dependency paths independently resolve safe releases. Review the fast-uri pin and the semver override during upgrades as well.

The same run checked the six public pages below before the dependency merge. All returned HTTP 200 with separate enforcing and report-only CSP headers. GET /api/claims returned 405 with no-store, DENY and no-referrer. No form data was sent. HSTS was absent on those responses. Verify the zone and required hostnames before enabling it.

## Live verification checklist
- [ ] Confirm Cloudflare production deploy and GitHub quality job succeeded.
- [x] Inspect response headers (not just HTML meta tags) on https://www.mythadis.com/ , /about/ , /wire/ , /before-you-buy/ , /labs/hdf/ and /labs/ground-control/. Confirm CSP enforcing and report-only are separate.
- [ ] Test the four homepage CRT links, rotary tuner, six indicator lamps and three switches using mouse, keyboard and touch.
- [ ] Check The Wire source links and Rumble links, creative archive video load, and /submit/ (Turnstile if actually configured).
- [ ] Check DevTools console on all public and legacy routes for CSP report-only violations; document and fix legitimate violations before tightening script-src.
- [x] Confirm direct /api/claims GET returns 405 and has its Function-specific security headers. Do not submit a real form unless the business has approved data-handling arrangements.
- [ ] Check any other Cloudflare zone-side Transform Rules, response header rules, Zaraz, analytics and third-party scripts for conflicts with the policy.

## Items intentionally NOT changed in Part 1
- No HSTS or TLS/DNSSEC change: first verify every required hostname and the live Cloudflare zone SSL configuration. Plan these in Part 2.
- No WAF/bot protection/rate-limit changes: those are zone controls for Part 2. Rate limit /api/claims if it remains active.
- No claim-data expiry: the controller must first approve a retention/deletion policy. The current KV write has no TTL.
- No claim-form disablement: confirm whether it is still used before making a breaking operational change.
- No alteration of secrets, GitHub/cloud authentication factors, Cloudflare Access or production environment bindings.
- No branch protection rules applied via the connector: an admin should enforce status checks on main and require PR flow, with review policy suitable for a solo maintainer. The existing CI quality job is available as a required check.
- Confirm GitHub Dependabot alerts/security updates and secret scanning settings with a repo administrator; a public-repository API read does not prove these settings are enabled.

## Sources
- Cloudflare Pages static response headers: https://developers.cloudflare.com/pages/configuration/headers/
- Turnstile CSP guidance: https://developers.cloudflare.com/turnstile/reference/content-security-policy/
- GitHub Dependabot configuration: https://docs.github.com/en/code-security/concepts/supply-chain-security/about-the-dependabot-yml-file

Owner: Mythadis Limited. This file is an engineering checklist, not proof of a penetration test or independently verified security.

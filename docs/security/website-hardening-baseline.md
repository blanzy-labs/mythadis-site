# Mythadis website — security baseline (Part 1)

Status: repository controls staged for review. Cloudflare zone settings and account access are Part 2.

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
- The existing CI job now uses current Node 22.x rather than a fixed older patch, and runs an initial high/critical dependency advisory scan.
- The audit now FAILS CI for both critical and high-severity advisories (`pnpm audit --audit-level critical` and `pnpm audit --audit-level high`). The remaining moderate and low advisories are reported for later triage; green checks still do not imply zero vulnerabilities.
- tests/site-security.test.mjs checks the browser policies, function response headers and Dependabot configuration.

## Initial dependency audit — 20 December 2026

The first audit of the original frozen lockfile reported **62 advisories: 2 critical, 24 high, 27 moderate and 9 low**. These figures are historical (before the critical-advisory remediation). See the updated results below.

- Astro critical advisory **GHSA-26w7-cxv4-gfx2**: AVIF optimisation RCE when processing attacker-controlled images; affected Astro < 7.2.8, patched 7.2.8. The site uses build-time Astro static generation. There is no indication this specific condition is exploitable through the public pages without a path for adversaries to supply an AVIF image to the build.
- Vite critical advisory **GHSA-p4f5-76q4-ffq7**: exposed development-server code execution; vulnerable Vite 8.0.0–8.1.6, patched 8.1.7. Vite development servers are not Cloudflare Pages' production runtime, but developer machine exposure matters.
- Other high advisories are reported in transitive dependencies including fast-uri, undici, zod, sharp, smol-toml, svgo and source-map-js; individual use and patches must be verified.
- A separate build-tool warning reported **pnpm 11.12.0 as broken/deprecated**. This release updates the repository and CI to pnpm 11.13.1 (the fixed 11.x release) without changing the existing lockfile.
- **Next remediation:** following the subsequent high-advisory update, the audit reports no high/critical findings. Review the remaining moderate and low findings; a green build is not sufficient evidence of zero residual vulnerabilities.
- Do not expose `astro dev --host 0.0.0.0` or similar dev servers to untrusted networks during this period.

## Critical-advisory remediation — 20 December 2026

The dependency lockfile was regenerated using pnpm 11.13.1 on an isolated GitHub Actions runner, with the direct Astro requirement updated from `^7.2.3` to `^7.2.8` and the transitive Vite package constrained to `8.1.7` through the root pnpm workspace overrides.

- **Astro:** resolved to **7.5.2**, which is newer than the 7.2.8 fix for GHSA-26w7-cxv4-gfx2.
- **Sharp:** now **0.35.6**, exceeding the Sharp 0.35.4 minimum used by Astro's AVIF image-optimisation fix.
- **Vite:** resolved to **8.1.7**, the patched release for GHSA-p4f5-76q4-ffq7 on the 8.1.x branch.
- **Audit verification:** `pnpm audit --audit-level critical` exited successfully with **zero critical advisories**. The report now shows **34 remaining: 13 high, 16 moderate and 5 low** (previously 62 total, including two critical).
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
- **Verified registry audit:** `pnpm audit --audit-level high` completed successfully with **zero high and zero critical**. Only **9 lower-severity advisories remain: 7 moderate, 2 low**. Initial audit: 62 total (2 critical, 24 high, 27 moderate, 9 low). After first remediation: 34 (13 high, 16 moderate, 5 low).
- Astro checks, production build and **69 previously established tests** passed after the three package updates on the isolated builder.
- A high-severity advisory is now a **blocking CI failure** (the critical-severity gate remains explicitly configured). New `tests/high-dependencies.test.mjs` verifies patched minimum versions and CI policy; the live audit remains authoritative for new advisories.
- Temporary branch-only lockfile-generation workflow was removed before merge.

**Follow-up:** Triage and prioritise the 7 moderate and 2 low findings before tightening audit thresholds further. Review explicit package overrides during routine patch upgrades, avoiding needless version freezes.

## Live verification checklist
- [ ] Confirm Cloudflare production deploy and GitHub quality job succeeded.
- [ ] Inspect response headers (not just HTML meta tags) on https://www.mythadis.com/ , /about/ , /wire/ , /before-you-buy/ , /labs/hdf/ and /labs/ground-control/. Confirm CSP enforcing and report-only are separate.
- [ ] Test the four homepage CRT links, rotary tuner, six indicator lamps and three switches using mouse, keyboard and touch.
- [ ] Check The Wire source links and Rumble links, creative archive video load, and /submit/ (Turnstile if actually configured).
- [ ] Check DevTools console on all public and legacy routes for CSP report-only violations; document and fix legitimate violations before tightening script-src.
- [ ] Confirm direct /api/claims GET returns 405 and has its Function-specific security headers. Do not submit a real form unless the business has approved data-handling arrangements.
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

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
- The audit now FAILS the CI job on critical advisories (`pnpm audit --audit-level critical`). The separate high-severity audit remains NON-BLOCKING until those findings are triaged. A green build does not mean all vulnerabilities are resolved.
- tests/site-security.test.mjs checks the browser policies, function response headers and Dependabot configuration.

## Initial dependency audit — 20 December 2026

The first audit of the original frozen lockfile reported **62 advisories: 2 critical, 24 high, 27 moderate and 9 low**. These figures are historical (before the critical-advisory remediation). See the updated results below.

- Astro critical advisory **GHSA-26w7-cxv4-gfx2**: AVIF optimisation RCE when processing attacker-controlled images; affected Astro < 7.2.8, patched 7.2.8. The site uses build-time Astro static generation. There is no indication this specific condition is exploitable through the public pages without a path for adversaries to supply an AVIF image to the build.
- Vite critical advisory **GHSA-p4f5-76q4-ffq7**: exposed development-server code execution; vulnerable Vite 8.0.0–8.1.6, patched 8.1.7. Vite development servers are not Cloudflare Pages' production runtime, but developer machine exposure matters.
- Other high advisories are reported in transitive dependencies including fast-uri, undici, zod, sharp, smol-toml, svgo and source-map-js; individual use and patches must be verified.
- A separate build-tool warning reported **pnpm 11.12.0 as broken/deprecated**. This release updates the repository and CI to pnpm 11.13.1 (the fixed 11.x release) without changing the existing lockfile.
- **Next remediation:** address the remaining high-severity dependency advisories through reviewable changes and rerun `pnpm audit --audit-level high` until the high category is clear. A green build is not sufficient evidence of zero residual vulnerabilities.
- Do not expose `astro dev --host 0.0.0.0` or similar dev servers to untrusted networks during this period.

## Critical-advisory remediation — 20 December 2026

The dependency lockfile was regenerated using pnpm 11.13.1 on an isolated GitHub Actions runner, with the direct Astro requirement updated from `^7.2.3` to `^7.2.8` and the transitive Vite package constrained to `8.1.7` through the root pnpm workspace overrides.

- **Astro:** resolved to **7.5.2**, which is newer than the 7.2.8 fix for GHSA-26w7-cxv4-gfx2.
- **Sharp:** now **0.35.6**, exceeding the Sharp 0.35.4 minimum used by Astro's AVIF image-optimisation fix.
- **Vite:** resolved to **8.1.7**, the patched release for GHSA-p4f5-76q4-ffq7 on the 8.1.x branch.
- **Audit verification:** `pnpm audit --audit-level critical` exited successfully with **zero critical advisories**. The report now shows **34 remaining: 13 high, 16 moderate and 5 low** (previously 62 total, including two critical).
- Astro type-check, production build and all 66 pre-existing automated tests passed on the regenerated dependency graph.
- The CI workflow now rejects any future critical advisories automatically; remaining high advisories continue to be reported without failing CI until separately remediated.
- `tests/critical-dependencies.test.mjs` asserts the patched versions and presence of the blocking audit gate. These checks complement, rather than replace, a live registry vulnerability audit.
- This is dependency remediation, NOT a penetration test and not proof of no compromise; the live static website remains separate from the dev-server-specific Vite attack condition.

**Follow-up:** Triage 13 remaining high-severity findings. Reassess the pinned Vite override whenever updating Astro/Vite so that it does not unnecessarily prevent future security patches. Do not expose local dev/preview servers to untrusted networks.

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

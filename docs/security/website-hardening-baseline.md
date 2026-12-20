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
- The audit step is intentionally NON-BLOCKING while alerts are reviewed. A green build does not mean there are no vulnerable dependencies. Review audit warnings and prioritise fixes; convert the scan into a hard gate once findings are resolved.
- tests/site-security.test.mjs checks the browser policies, function response headers and Dependabot configuration.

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

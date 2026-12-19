# Mythadis website — privacy operational review

## Status
The public /privacy/ page documents observable website behaviours, not a complete GDPR privacy notice or a product privacy policy. Do not mark this review closed until the company confirms operating facts. Keep privacy promises on /about/#commitments distinct from delivered capabilities.

## Verified in website source
- functions/api/claims.ts: when deployed and configured with Cloudflare Turnstile and KV bindings, successful submissions store the claim URL, claim summary, why interesting, optional name/email/notes, timestamp, status and generated ID.
- src/pages/submit.astro: the form depends on a Turnstile site key. Users are warned not to submit private credentials.
- src/pages/wire/editorial.astro: the correction process uses publicly readable GitHub issues. These are not suitable for confidential complaints or GDPR access requests.
- Wire articles link outward to Rumble and independent websites.
- About commitments concern future products, not proof of implemented household security or privacy safeguards.

## Company decisions needed for a complete formal notice
1. Confirm controller legal identity, address and a working PRIVATE contact channel for data protection queries and rights requests.
2. Inventory production hosting/CDN/security logs, Cloudflare Turnstile, Pages Functions, KV, analytics if enabled, and communications.
3. Determine purpose, lawful basis, processors and international-transfer safeguards for each data flow.
4. Approve access controls and retention/deletion criteria for KV claim records and logs. The KV write has no visible expiry parameter.
5. Establish a private rights-request and erasure process.
6. Confirm processor and subprocessor terms, and clearly separate website data flows from HDF/GC future telemetry.
7. Confirm whether the public claim form is currently enabled in Cloudflare production; do not accept new personal information without complete collection-time notices.
8. Obtain legal/data protection review before describing /privacy/ as a completed privacy policy.

## Engineering gates
- Confirm privacy is linked from the public footers and relevant submission/intake pages.
- Never invent email addresses, compliance claims or retention periods.
- Keep GitHub corrections clearly labelled public.
- Review disclosure before enabling new data processing.

Official Irish DPC guidance:
https://www.dataprotection.ie/en/faqs/responsibilities-data-controllers/how-do-i-make-privacy-policy
https://www.dataprotection.ie/en/organisations/know-your-obligations/transparency

# Mythadis 2027 relaunch — development review
Date: 1 January 2027. Founder-approved direction: HOS flagship, HDF and Ground Control integrated research components, The Wire expanded to consumer protection and Before You Buy. Production approval is a separate gate.
## Scope
- Shared HOS-first public navigation and static Astro pages; retro mission-control palette and installed mission insignia preserved.
- New home, /hos/, /lab/, expanded /before-you-buy/ and /wire/, plus a first general educational shopping guide. About mission updated without altering the ten existing commitments.
- Existing Wire source data, incident routes, video links, privacy page and corrections process retained; editorial scope expanded. Previous interactive console preserved at noindex /labs/; HDF/GC URLs retained as component pages.
- Sitemap updated. No new direct dependencies, third-party scripts, tracking pixels, forms, Pages Functions, secret values or Cloudflare security changes. No change to legacy Final Frontier launchReady gate.
## Validation evidence (1 January 2027)
- Cloudflare branch preview deployed successfully; desktop homepage and main navigation inspected. Mobile/keyboard and preview noindex checks remain.
- 17 targeted tests passed locally. The initial CI audit found six advisories (two high, four moderate) in the pre-existing Astro/SVGO/CSS-select domutils tree. The isolated [remediation trial](https://github.com/blanzy-labs/mythadis-site/actions/runs/53135363168) passed the full low-threshold audit, Astro check, production build, all 75 tests, and an SVG optimisation smoke test using published domutils 4.1.2. The exact generated lockfile and override were applied; verify normal CI at final head. No audit threshold or security gate changed. The temporary trial workflow was removed.
## Review gates (before main merge)
- [ ] Frozen pnpm install, full low-threshold dependency audit, Astro check, static build, all Node tests; review actual CI evidence.
- [ ] Verify desktop/mobile (1440, 820, 390, 320 widths), keyboard focus, touch targets, no overflow, one H1, linked public pages, canonical and sitemap, existing case/report/creative archive links.
- [ ] Confirm deployed preview is separate from production and non-indexable through host/preview response. Do not change production settings.
- [ ] Review all site copy, including new guide, concept status and imagery. Do not represent planned research as verified functionality.
- [ ] Confirm verified private contact and approved data-processing flow before collecting newsletter or early-access registrations. No fake submission or unapproved data intake is introduced here.
- [ ] Confirm privacy-conscious attribution/measurement requirements, and configure only approved tools. Existing website data-handling explanation is not a final legally reviewed privacy policy.
- [ ] Founder approves production deployment, then smoke-test live site and confirm landing pages before requesting separate Ads Manager spending approval.
## Marketing preparations (separate)
Primary destinations: /wire/, /before-you-buy/, /hos/. Ads should describe HOS as under development and not offer pre-orders. Remaining promotional credit last observed €477.92; January 6 is an estimated expiry, not a verified deadline. No campaign or spend changes in this branch.

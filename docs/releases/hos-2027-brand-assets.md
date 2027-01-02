# Mythadis public brand assets — January 2027

Founder requested P0/P1 implementation on the HOS relaunch development branch.

## Asset use
- `public/mythadis-social-card.png` — parent brand; the earlier graphic remains in Git history and at `public/brand/archive/pre-hos-social-card.png`.
- `public/brand/hos-social.png`, `wire-social.png`, `before-you-buy-social.png` — 1200×630 route-specific sharing cards. Same approved orbit-M insignia and house palette; no third-party imagery. `src/config/public-brand.ts` controls the path and corresponding alt text.
- `public/brand/wire-intro.png` and `wire-outro.png` — reusable 1280×720 silent editorial title/end cards for future video exports. Keep the existing anchor, case sources, brand titles and video dates; do not rewrite archived recordings. For vertical videos, reframe while preserving all text/mark within safe area.
- `public/brand/mythadis-intro.mp4` — original 20-second silent text-led overview; four five-second frames with simple fades. Website playback is opt-in with a visible transcript. This is a brand introduction, not a software demo. No music, narration or third-party footage.
- All cards can be regenerated from our own mission insignia using `tools/render-public-brand.py`, Pillow, Liberation Sans, DejaVu Sans Mono, and FFmpeg. Existing website display type remains system fonts; no new web fonts/services.

## Editorial workflow for future Wire and Before You Buy content
1. Lead with the specific household question; distinguish verified evidence, general education and hypothesis.
2. Keep consumer advice and HOS research clearly separate. No claims of performed testing without actual experiment records.
3. Link authoritative original sources, date the source review, identify any jurisdiction-specific guidance.
4. Parent name Mythadis Labs, The Wire editorial identity, Before You Buy consumer desk; HDF/GC only as research components.
5. Intro: The Wire — Know more. Make better decisions. Outro: Mythadis Labs / The Wire, source-linked story at mythadis.com/wire. No HDF standalone product outro for new productions.
6. Title cards and channel profiles are not automatically published to external accounts. Obtain founder review before replacing live channel artwork or producing paid campaigns.

## Stage review
- The four new guides are educational (not tested product reviews): social media offers, connected-device privacy, subscription costs, repairability/support. Primary-source links and review dates are included.
- Updated Home, HOS and About; all ten company commitments remain word-for-word. Product availability and scenario disclosures remain explicit.
- No new third-party dependencies, analytics, tracking scripts, forms, ad spend, production merge, or changes to Cloudflare security/settings.
- Private contact and data-handling arrangements require company approval before any new collection or tracking; archive links and prior media remain.

## Current naming and artwork — 2 January 2027
The earlier notes above describe the preserved historical assets. Use `brand/mythadis-2027-social.png`, `brand/mythadis-one-social.png`, `brand/nexus-social.png`, and `brand/nexus-before-you-buy-social.png` for current page sharing. New editorial title/end cards are `brand/nexus-intro.png` and `brand/nexus-outro.png`. New silent 20-second brand introduction: `brand/mythadis-2027-intro.mp4` (four `relaunch-intro-*.png` frames). Use the existing owned insignia and typography/palette via `tools/render-public-brand.py`. Preserve all prior artwork and report/video source files and their existing paths. Nexus is the editorial publication; Before You Buy its consumer desk. Existing /wire/ routes are retained, and historical case identifiers remain intact. Mythadis One and HOS remain in development. No external channel changes or production deployment authorised by this update.

## Nexus video relaunch — founder decision, 2 January 2027
Recreate **every** existing Wire-branded video as a fresh Nexus edition, not a title-card splice or simple relabel. Inventory each case, script, source log, recording, graphics, description, thumbnail, and distribution link; independently re-check facts and dates before re-recording. Use the Nexus identity throughout the broadcast, new opening and end cards, and Mythadis master brand. Preserve original recordings, dates and links as archive evidence, but do not promote them as new Nexus releases. Case cards link to the articles; case detail pages explicitly mark old video and social links as archive material until verified Nexus replacements are published. Review each new edition and update the public links only after upload and verification. Recreate any Wire-branded promotional/short-form media as well. Media production and external-channel publishing are a separate workstream; no completed Nexus briefing or channel rename is implied by these site changes.

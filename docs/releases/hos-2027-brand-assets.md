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

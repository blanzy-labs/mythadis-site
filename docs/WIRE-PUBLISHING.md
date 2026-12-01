# The Wire — editor and publishing guide

**Status:** Website publishing workflow in place. The scheduled research agent remains **research-only**.

## Current site architecture

| URL | Role |
|---|---|
| / | Mythadis Labs homepage with newest Wire feature |
| /wire/ | Incident archive and illustrated story cards |
| /wire/<slug>/ | Full case file and optional Rumble/X video links |
| /wire/editorial/ | Editorial standards and public corrections route |
| /about/ | Current Labs company information |
| /watch/ | Separate archive of original AI film experiments |

- **Single content source:** src/data/wire.ts (WireIncident).
- **Card:** src/components/wire/IncidentCard.astro.
- **TV thumbnail:** src/components/wire/WireTV.astro, CSS based and rendered without raster assets.
- **Detailed incident page:** src/pages/wire/[slug].astro.
- **Social metadata and NewsArticle JSON-LD:** src/layouts/WireLayout.astro.
- **Shared Wire styling:** public/wire/wire.css and public/wire/completion.css.
- **Sitemap:** src/pages/sitemap.xml.ts builds canonical URLs from the incident data.
- **Homepage feature:** selects latest incident by reported date automatically.

## Publish the finished videos later

1. Upload the finished episode to Rumble.
2. Copy the full **public Rumble watch URL**, not the uploader's local file path.
3. Edit the matching incident in src/data/wire.ts, changing **only** the null rumbleUrl to the verified HTTPS URL. Add xUrl when that post is live.
4. Review the site and merge the content PR. The card and detail page enable their video links automatically.

**Do not store MP4 files in the website repository.** No video URL is required for a valid incident article.

The Wire card links to the Mythadis story page; that page offers a video link once one has been set.

## Add a researched incident

1. Check direct primary sources, event dates and current claims.
2. Add a unique slug and number to wireIncidents. Keep URLs stable even if a story changes.
3. Separate reportedAt (when disclosed), publishedAt (first published on Mythadis), and editorialUpdatedAt (when Mythadis itself materially updated the article).
4. Write whatHappened based on confirmed or attributed reporting. Set unknowns explicitly.
5. Label the mightHaveHelped and homeImpact sections as AI-assisted, conditional defensive assessment. Never infer that a company lacked a control solely because an incident occurred.
6. Include current, verifiable HTTPS sources, preferably official disclosures. Re-check each link on publication.
7. Mark rumbleUrl and xUrl as null until those videos/posts exist.
8. Build, review and check the archive, detail URL, homepage feature, sitemap and social metadata.
9. If a reader identifies an error, follow /wire/editorial/ and disclose material corrections.

## Phase 1 research agent → website

The existing Mythadis Cyber Research Pilot runs three times per day and returns **research reports only**. It does not write to GitHub or publish automatically.

For now a reviewer transfers **approved stories** into src/data/wire.ts manually. No Python pipeline, new database, secret API keys, autonomous publication or cross-repo modifications are part of this website cleanup. If agent output proves reliable, we can add a small Go validation/publication helper in a later phase.

The website's public records are **not** a private vulnerability backlog. HDF and Ground Control research suggestions belong in a restricted intake and must pass the established Red Team review process.

## Launch quality gate

- [ ] All incident disclosures can be opened and support the article wording.
- [ ] Incident state and dates reflect the actual evidence; no claim of confirmed exfiltration without proof.
- [ ] New records have unique slugs and stable numbers.
- [ ] Case pages distinguish factual reports from AI assessment.
- [ ] Home link, Wire navigation, corrections and About links work.
- [ ] sitemap.xml lists /wire/, all articles, /about/, /labs/hdf/, and /labs/ground-control/.
- [ ] A social-link tester sees an OG image, summary, title and canonical URL.
- [ ] Responsive layouts work on narrow phones, tablet, desktop and with keyboard navigation.
- [ ] Build/test and production deployment succeed.
- [ ] Optional Rumble/X links appear **only** after videos have been published and URLs verified.

**Known limitation:** The initial OG share card reuses the site's existing static social image. Unique, incident-specific social assets can be added later without changing story URLs or the data model.

**Corrections intake:** The current link opens the public blanzy-labs/mythadis-site GitHub issue tracker, which requires an account and must not be used to send private data. A dedicated company contact mechanism should replace it when available.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = p => readFileSync(p, 'utf8');

test('homepage has direct, server-rendered links to all primary content', () => {
  const home = read('src/pages/index.astro');
  for (const href of ['/hos/', '/wire/', '/before-you-buy/', '/lab/', '/about/']) assert.ok(home.includes('href="' + href + '"'), href);
  assert.doesNotMatch(home, /console-switches\.js|console-tuner\.js/);
  assert.match(home, /<p class="rl-eyebrow rl-kicker">Household intelligence<\/p>/);
  assert.doesNotMatch(home, /Household intelligence · In development/i);
  assert.match(home, /not yet available to purchase/);
});

test('planned HOS capabilities and published consumer guidance are separate', () => {
  const hos = read('src/pages/hos.astro'), byb = read('src/pages/before-you-buy.astro'), lab = read('src/pages/lab.astro');
  assert.match(hos, /Research scope · planned capabilities/);
  assert.match(hos, /No product launch date, price, pre-order/);
  assert.match(hos, /\/labs\/hdf\//);
  assert.match(hos, /\/labs\/ground-control\//);
  assert.match(byb, /not yet a live service/);
  assert.match(byb, /<GuideCards/);
  assert.match(read("src/components/consumer/GuideCards.astro"), /check-an-online-shop/);
  assert.match(lab, /not completed experimental results/);
  for (const s of [hos, byb, lab]) assert.doesNotMatch(s, /<form|<input/);
});

test('consumer guide is accessible from The Wire and present in sitemap', () => {
  assert.match(read('src/pages/wire/index.astro'), /id="consumer-desk"/);
  assert.match(read('src/pages/wire/index.astro'), /<GuideCards/);
  const sitemap = read('src/pages/sitemap.xml.ts');
  for (const href of ['/hos/', '/lab/', '/before-you-buy/check-an-online-shop/']) assert.ok(sitemap.includes('"' + href + '"'));
  assert.match(read('src/pages/before-you-buy/check-an-online-shop.astro'), /not a tested assessment of any named retailer/);
});

test('relaunch styles are responsive and support reduced motion', () => {
  const css = read('public/relaunch.css');
  assert.match(css, /@media\(max-width:520px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(read('src/layouts/WireLayout.astro'), /href="\/relaunch.css"/);
});


test('HOS public social artwork is route-specific and the introduction is self-hosted', () => {
  const brand = read('src/config/public-brand.ts'), layout = read('src/layouts/WireLayout.astro'), home = read('src/pages/index.astro');
  for (const asset of ['brand/mythadis-2027-social.png','brand/mythadis-one-social.png','brand/nexus-social.png','brand/nexus-before-you-buy-social.png']) {
    assert.ok(brand.includes('/' + asset));
    const binary = readFileSync('public/' + asset);
    assert.equal(binary.readUInt32BE(16), 1200, asset);
    assert.equal(binary.readUInt32BE(20), 630, asset);
  }
  assert.match(layout, /publicSocialCard\(canonicalPath\)/);
  assert.match(home, /preload="none"/);
  assert.match(home, /Read the video text/);
  assert.ok(readFileSync('public/brand/mythadis-2027-intro.mp4').length > 10000);
});

test('consumer guide registry includes four dated and source-linked educational entries', () => {
  const source = read('src/data/consumer-guides.ts');
  for (const slug of ['check-a-social-media-offer','connected-device-privacy','subscription-cost','repairability-and-support']) assert.ok(source.includes(slug));
  assert.equal((source.match(/reviewed: "2027-01-01"/g) ?? []).length, 4);
  const route = read('src/pages/before-you-buy/[guide].astro');
  assert.match(route, /getStaticPaths/);
  assert.match(route, /Sources and further reading/);
  assert.match(route, /not a performed product or retailer test/);
  assert.match(read('src/pages/sitemap.xml.ts'), /consumerGuides\.map/);
});

test('founder outcome mantra guides public HOS messaging without promising delivered savings', () => {
  const home = read('src/pages/index.astro'), hos = read('src/pages/hos.astro'), about = read('src/pages/about.astro');
  for (const page of [home, about]) assert.match(page, /how much better off a household is because it owns one\./);
  assert.match(hos, /assess what is achievable, propose a plan, seek your approval, carry out supported changes and measure the results/);
  assert.match(hos, /Illustrative scenarios · Not available features/);
  assert.match(home, /not yet available to purchase/);
  assert.match(hos, /No product launch date, price, pre-order or guaranteed capability/);
});


test('founder-approved brand architecture retains legacy routes and distinguishes research from published Nexus', () => {
  const b = read('src/config/public-brand.ts'), home = read('src/pages/index.astro'), hos = read('src/pages/hos.astro'), nexus = read('src/pages/wire/index.astro'), layout = read('src/layouts/WireLayout.astro');
  for (const name of ['Mythadis One', 'Mythadis Pro', 'Mythadis Home', 'Auxilium', 'Nexus']) assert.ok(b.includes(name), name);
  assert.match(home, /A HOME THAT <span class="rl-accent">LOOKS AFTER YOU\./);
  assert.match(home, /how much better off a household is because it owns one\./);
  assert.match(hos, /planned independent engineering assurance and lifecycle support project/);
  assert.match(nexus, /Nexus was formerly The Wire/);
  assert.match(layout, /href: "\/wire\/", label: "NEXUS"/);
  assert.match(hos, /No product launch date, price, pre-order or guaranteed capability/);
  assert.match(read('public/labs/ground-control/index.html'), /HISTORICAL PROJECT/);
});

test('legacy Wire videos are archival only while Nexus editions are planned', () => {
  const listing = read('src/pages/wire/index.astro'), detail = read('src/pages/wire/[slug].astro'), card = read('src/components/wire/IncidentCard.astro');
  assert.match(listing, /recreating the video briefings under the Nexus identity/);
  assert.doesNotMatch(listing, /href=\{featured\.rumbleUrl\}/);
  assert.match(detail, /WATCH ORIGINAL WIRE RECORDING \(ARCHIVE\)/);
  assert.match(detail, /NEXUS VIDEO BRIEFING/);
  assert.doesNotMatch(card, /href=\{videoUrl/);
});

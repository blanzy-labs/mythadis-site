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
  for (const asset of ['mythadis-social-card.png','brand/hos-social.png','brand/wire-social.png','brand/before-you-buy-social.png']) {
    assert.ok(brand.includes('/' + asset));
    const binary = readFileSync('public/' + asset);
    assert.equal(binary.readUInt32BE(16), 1200, asset);
    assert.equal(binary.readUInt32BE(20), 630, asset);
  }
  assert.match(layout, /publicSocialCard\(canonicalPath\)/);
  assert.match(home, /preload="none"/);
  assert.match(home, /Read the video text/);
  assert.ok(readFileSync('public/brand/mythadis-intro.mp4').length > 10000);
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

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
  assert.match(byb, /href="\/before-you-buy\/check-an-online-shop\/"/);
  assert.match(lab, /not completed experimental results/);
  for (const s of [hos, byb, lab]) assert.doesNotMatch(s, /<form|<input/);
});

test('consumer guide is accessible from The Wire and present in sitemap', () => {
  assert.match(read('src/pages/wire/index.astro'), /id="consumer-desk"/);
  assert.match(read('src/pages/wire/index.astro'), /href="\/before-you-buy\/check-an-online-shop\/"/);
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

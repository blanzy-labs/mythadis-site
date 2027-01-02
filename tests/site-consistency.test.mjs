import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');

test('core navigation uses shared HOS-first destinations and legacy pages retain privacy links', () => {
  const layout = read('src/layouts/WireLayout.astro');
  const pages = ['public/labs/index.html', 'public/labs/hdf/index.html', 'public/labs/ground-control/index.html', 'src/components/final-frontier/Header.astro'];
  for (const target of ['/hos/', '/before-you-buy/', '/wire/', '/lab/', '/about/']) {
    assert.ok(layout.includes('href: "' + target + '"'), 'shared navigation missing ' + target);
    for (const path of pages) assert.ok(read(path).includes('href="' + target + '"'), path + ' missing ' + target);
  }
  assert.match(layout, /href="\/privacy\/"/);
  for (const path of pages.slice(0, 3)) {
    assert.match(read(path), /href="\/privacy\/"/);
    assert.doesNotMatch(read(path).match(/<nav[^>]*aria-label="Main navigation">[\s\S]*?<\/nav>/)?.[0] ?? '', /href="[^"]*labs\/(hdf|ground-control)/);
  }
});

test('public homepage metadata and mission agree with About', () => {
  const homepage = read('src/pages/index.astro');
  const about = read('src/pages/about.astro');
  assert.match(homepage, /Engineering the Intelligent Home/);
  assert.match(homepage, /YOUR HOME\. YOUR PRIVACY\. OUR RESPONSIBILITY\./);
  assert.match(homepage, /href="\/hos\/"/);
  assert.match(homepage, /wireIncidents.*sort/);
  assert.match(homepage, /featured\.slug/);
  assert.match(about, /id="engineering"/);
  assert.match(about, /id="commitments"/);
});

test('Wire dates come from published metadata, not one hardcoded date', () => {
  const detail = read('src/pages/wire/[slug].astro');
  const listing = read('src/pages/wire/index.astro');
  assert.match(detail, /new Date\(incident\.publishedAt/);
  assert.doesNotMatch(detail, /datetime=\{incident.publishedAt\}>1 December 2026/);
  assert.match(listing, /orderedIncidents\.map/);
  assert.match(listing, /publishedAt\.localeCompare/);
});

test('privacy and sitemap describe current product and publishing states', () => {
  const privacy = read('src/pages/privacy.astro');
  const sitemap = read('src/pages/sitemap.xml.ts');
  assert.match(privacy, /Cloudflare KV/);
  assert.match(privacy, /not a final, legally reviewed privacy policy/);
  assert.match(sitemap, /"\/privacy\/"/);
  assert.match(sitemap, /availableFilms\.length/);
  const old = read('src/pages/watch.astro');
  assert.match(old, /noindex=\{productions.length === 0\}/);
});

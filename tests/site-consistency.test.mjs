import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');

test('core public navigation and footer disclose the same destinations', () => {
  const pages = ['src/pages/index.astro', 'public/labs/index.html', 'public/labs/hdf/index.html', 'public/labs/ground-control/index.html', 'src/layouts/WireLayout.astro'];
  for (const path of pages) {
    const source = read(path);
    for (const target of ['/before-you-buy/', '/wire/', '/about/']) {
      assert.ok(source.includes('href="' + target + '"'), path + ' missing ' + target);
    }
    assert.match(source, /href="\/privacy\/"/, path + ' missing privacy footer');
    assert.doesNotMatch(source, /© MYTHADIS LABS · IN DEVELOPMENT · SECURITY 1st CODING/);
  }
  const archive = read('src/components/final-frontier/Header.astro');
  assert.match(archive, /href="\/labs\/hdf\/"/);
  assert.match(archive, /href="\/labs\/ground-control\/"/);
  assert.doesNotMatch(archive, /\/#productions/);
});

test('public homepage metadata and mission agree with About', () => {
  const homepage = read('src/pages/index.astro');
  const about = read('src/pages/about.astro');
  assert.doesNotMatch(homepage, /<title>Security 1st Coding/);
  assert.match(homepage, /YOUR HOME\. YOUR PRIVACY\. OUR RESPONSIBILITY\./);
  assert.match(homepage, /href="\/about\/#engineering"/);
  assert.match(homepage, /LATEST PUBLISHED WIRE FILE/);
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

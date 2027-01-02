import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join, extname } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const publicPaths = [
  '/', '/hos/', '/lab/', '/before-you-buy/', '/before-you-buy/check-an-online-shop/', '/labs/', '/labs/hdf/', '/labs/ground-control/',
  '/before-you-buy/check-a-social-media-offer/', '/before-you-buy/connected-device-privacy/', '/before-you-buy/subscription-cost/', '/before-you-buy/repairability-and-support/',
  '/wire/', '/wire/editorial/', '/about/', '/privacy/', '/watch/',
];

function outputPath(pathname) {
  return join(dist, pathname.endsWith('/') ? pathname + 'index.html' : pathname + (extname(pathname) ? '' : '/index.html'));
}

test('the public site builds each current route and its internal navigation targets', () => {
  for (const page of publicPaths) {
    const filename = outputPath(page);
    assert.ok(existsSync(filename), 'Missing built page: ' + page);
    const html = readFileSync(filename, 'utf8');
    assert.match(html, /<h1(?:\s|>)/, 'Missing H1: ' + page);
    for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const href = match[1].replace(/&amp;/g, '&');
      const target = new URL(href, 'https://www.mythadis.com' + page);
      if (target.origin !== 'https://www.mythadis.com') continue;
      const targetFile = outputPath(target.pathname);
      assert.ok(existsSync(targetFile), page + ': broken local link ' + href);
      if (!target.hash) continue;
      const fragment = decodeURIComponent(target.hash.slice(1));
      if (!fragment) continue;
      const targetHTML = readFileSync(targetFile, 'utf8');
      assert.ok(targetHTML.includes('id="' + fragment + '"'), page + ': broken anchor ' + href);
    }
  }
});

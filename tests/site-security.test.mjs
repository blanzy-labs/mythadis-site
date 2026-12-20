import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { onRequest } from '../functions/api/claims.ts';

const read = path => readFileSync(path, 'utf8');

test('Cloudflare static headers enforce minimal safe CSP and layer stricter sources in report-only', () => {
  const headers = read('public/_headers');
  assert.match(headers, /^\/\*$/m);
  const enforcing = headers.match(/^\s+Content-Security-Policy: (.+)$/m)?.[1];
  const reporting = headers.match(/^\s+Content-Security-Policy-Report-Only: (.+)$/m)?.[1];
  assert.ok(enforcing && reporting, 'Both CSP phases must exist');
  for (const directive of ["base-uri 'self'", "object-src 'none'", "frame-ancestors 'self'", "form-action 'self'", 'upgrade-insecure-requests'])
    assert.ok(enforcing.includes(directive), 'Missing mandatory CSP directive: ' + directive);
  // Enforcing scripts before Astro, Turnstile and legacy creative routes are browser-tested would be premature.
  assert.ok(!enforcing.includes('script-src'), 'Strict scripts must remain report-only during validation');
  for (const origin of ["https://challenges.cloudflare.com", "https://www.youtube-nocookie.com"])
    assert.ok(reporting.includes(origin), 'Required existing integration missing: ' + origin);
  assert.match(reporting, /script-src 'self'/);
  for (const header of ['X-Frame-Options: SAMEORIGIN','X-Content-Type-Options: nosniff',
    'Referrer-Policy: strict-origin-when-cross-origin','Permissions-Policy:', 'X-Permitted-Cross-Domain-Policies: none'])
    assert.ok(headers.includes(header), 'Missing static header ' + header);
  assert.doesNotMatch(headers, /Strict-Transport-Security:/,
    'HSTS is a separate Cloudflare-zone step after HTTPS subdomain checks');
});

test('server-side claim endpoint returns security headers independently of Pages static headers', async () => {
  for (const accept of ['application/json', 'text/html']) {
    const request = new Request('https://www.mythadis.com/api/claims', {
      method: 'GET', headers: { Accept: accept }
    });
    const response = await onRequest({ request, env: {} });
    assert.equal(response.status, 405);
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    assert.equal(response.headers.get('X-Content-Type-Options'), 'nosniff');
    assert.equal(response.headers.get('Referrer-Policy'), 'no-referrer');
    assert.equal(response.headers.get('X-Frame-Options'), 'DENY');
    assert.equal(response.headers.get('Cross-Origin-Resource-Policy'), 'same-origin');
    assert.equal(response.headers.get('Vary'), 'Accept');
    assert.match(response.headers.get('Permissions-Policy'), /microphone=\(\)/);
    if (accept === 'text/html') {
      assert.match(response.headers.get('Content-Security-Policy'), /frame-ancestors 'none'/);
    } else {
      assert.equal((await response.json()).ok, false);
    }
  }
});

test('Dependabot monitors pinned deployment dependencies but does not auto-merge', () => {
  const config = read('.github/dependabot.yml');
  assert.match(config, /version: 2/);
  assert.match(config, /package-ecosystem: npm/);
  assert.match(config, /package-ecosystem: github-actions/);
  assert.match(config, /interval: weekly/);
  assert.doesNotMatch(config, /auto-merge/i);
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.packageManager, 'pnpm@11.13.1');
  const ci = read('.github/workflows/site-quality.yml');
  assert.match(ci, /version: 11\.13\.1/);
  assert.match(ci, /pnpm audit --audit-level high/);
  assert.doesNotMatch(ci, /continue-on-error: true/);
});

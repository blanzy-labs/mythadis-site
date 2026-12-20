import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (file) => readFileSync(file, 'utf8');

test('Astro lockfile entries exclude AVIF RCE vulnerable releases (GHSA-26w7-cxv4-gfx2)', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.dependencies.astro, '^7.2.8');
  const lock = read('pnpm-lock.yaml');
  const versions = [...lock.matchAll(/^  astro@(\d+)\.(\d+)\.(\d+):$/gm)]
    .map(match => match.slice(1).map(Number));
  assert.equal(versions.length, 1, 'Expected one Astro version in the lockfile');
  for (const [major, minor, patch] of versions) {
    assert.ok(major > 7 || (major === 7 && (minor > 2 || (minor === 2 && patch >= 8))),
      'Astro must resolve at or above 7.2.8');
  }
});

test('Vite transitive dependency uses RCE-patched release (GHSA-p4f5-76q4-ffq7)', () => {
  const workspace = read('pnpm-workspace.yaml');
  assert.match(workspace, /^  vite: 8\.1\.7$/m);
  const versions = [...read('pnpm-lock.yaml').matchAll(/^  vite@(\d+)\.(\d+)\.(\d+):$/gm)]
    .map(match => match.slice(1).map(Number));
  assert.deepEqual(versions, [[8, 1, 7]]);
});

test('CI audits the frozen dependency tree before checks and production build', () => {
  const workflow = read('.github/workflows/site-quality.yml');
  const install = workflow.indexOf('run: pnpm install --frozen-lockfile');
  const audit = workflow.indexOf('run: pnpm audit --audit-level low');
  const check = workflow.indexOf('run: pnpm check');
  const build = workflow.indexOf('run: pnpm build');
  assert.ok(install >= 0 && install < audit && audit < check && check < build);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(file, 'utf8');

test('all resolved versions of previously vulnerable packages meet their patch floors', () => {
  const workspace = read('pnpm-workspace.yaml');
  const packages = read('pnpm-lock.yaml').split('\nsnapshots:')[0];
  const minimum = {
    'fast-uri': [3, 1, 9],
    undici: [8, 12, 2],
    'source-map-js': [1, 2, 2],
    'css-what': [8, 1, 0],
    semver: [7, 8, 6],
  };
  for (const [name, [major, minor, patch]] of Object.entries(minimum)) {
    if (['fast-uri', 'undici', 'source-map-js'].includes(name)) {
      assert.ok(workspace.split('\n').includes('  ' + name + ': ' + [major, minor, patch].join('.')),
        'Review the transitive dependency pin for ' + name);
    }
    const versions = [...packages.matchAll(new RegExp('^  ' + name + '@([^:]+):$', 'gm'))];
    assert.ok(versions.length > 0, 'Missing package from lockfile: ' + name);
    for (const [, version] of versions) {
      assert.match(version, /^\d+\.\d+\.\d+$/, 'Expected a stable version of ' + name);
      const [a, b, c] = version.split('.').map(Number);
      assert.ok(a > major || (a === major && (b > minor || (b === minor && c >= patch))),
        'Unpatched dependency: ' + name + '@' + version);
    }
  }
});

test('GitHub quality job blocks all four advisory severities including low', () => {
  const workflow = read('.github/workflows/site-quality.yml');
  assert.match(workflow, /^\s+run: pnpm audit --audit-level low$/m);
  assert.doesNotMatch(workflow, /continue-on-error:\s*true|--ignore-registry-errors/);
  assert.doesNotMatch(read('pnpm-workspace.yaml'), /^\s*(ignoreGhsas|ignoreCves|ignoreUnfixable|audit\.ignore|ignore):/m);
});

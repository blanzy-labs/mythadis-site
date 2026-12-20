import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(file, 'utf8');

test('patched transitive dependency overrides prevent regression of 13 high advisories', () => {
  const workspace = read('pnpm-workspace.yaml');
  const lock = read('pnpm-lock.yaml');
  const minimum = [
    { package: 'fast-uri', major: 3, minor: 1, patch: 7 }, // Five high advisories.
    { package: 'undici', major: 8, minor: 12, patch: 2 }, // Seven high advisories.
    { package: 'source-map-js', major: 1, minor: 2, patch: 2 }, // One high advisory.
  ];
  for (const { package: name, major, minor, patch } of minimum) {
    assert.match(workspace, new RegExp('^  ' + name + ': ' + major + '\\.' + minor + '\\.' + patch + '$', 'm'));
    const matches = [...lock.matchAll(new RegExp('^  ' + name + '@(\\d+)\\.(\\d+)\\.(\\d+):', 'gm'))];
    assert.ok(matches.length > 0, 'Missing package from lockfile: ' + name);
    for (const match of matches) {
      const current = match.slice(1).map(Number);
      assert.ok(current[0] > major || (current[0] === major && (current[1] > minor ||
        (current[1] === minor && current[2] >= patch))),
        'Vulnerable ' + name + ' version found: ' + current.join('.'));
    }
  }
});

test('GitHub quality job fails on either high or critical vulnerability advisories', () => {
  const workflow = read('.github/workflows/site-quality.yml');
  assert.match(workflow, /- name: Block critical dependency advisories\n\s+run: pnpm audit --audit-level critical/);
  assert.match(workflow, /- name: Block high and critical dependency advisories\n\s+run: pnpm audit --audit-level high/);
  assert.doesNotMatch(workflow, /continue-on-error: true/);
});

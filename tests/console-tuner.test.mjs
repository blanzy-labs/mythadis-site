import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(path, 'utf8');
const channelLinks = ['/before-you-buy/', '/labs/hdf/', '/labs/ground-control/', '/wire/'];

test('both homepage consoles have exactly one interactive middle knob with a channel readout', () => {
  for (const path of ['src/pages/index.astro', 'public/labs/index.html']) {
    const source = read(path);
    assert.match(source, /<i class="knob" aria-hidden="true"><\/i>\s*<button class="knob console-tuner"/);
    assert.match(source, /class="knob console-tuner" type="button" aria-label="Tune to next channel" aria-describedby="console-tuner-status"/);
    assert.match(source, /<\/button>\s*<i class="knob" aria-hidden="true"><\/i>/);
    assert.equal((source.match(/class="knob console-tuner"/g) ?? []).length, 1);
    assert.match(source, /id="console-tuner-status" class="console-tuner-status" aria-live="polite"/);
    assert.match(source, /src="\/labs\/console-tuner\.js" defer/);
    for (const target of channelLinks) assert.ok(source.includes('href="' + target + '"'));
    // The top-right colour-bar TV now serves The Wire; the original colour pattern stays intact.
    assert.match(source, /<a class="crt-glass crt-screen-link" href="\/wire\/" aria-label="Explore The Wire">/);
    assert.match(source, /<div class="colorbars" aria-hidden="true"><i><\/i><i><\/i><i><\/i><i><\/i><i><\/i><strong>THE WIRE<\/strong><\/div>/);
    assert.doesNotMatch(source, /PLEASE STAND BY/);
    // Existing independent light-switch feature is preserved.
    assert.equal((source.match(/class="toggle console-toggle"/g) ?? []).length, 3);
    assert.equal((source.match(/class="amber-lamp console-lamp"/g) ?? []).length, 6);
  }
});

function createFixture(withWire = true) {
  const screens = channelLinks.map(href => ({
    dataset: {},
    getAttribute(name) { assert.equal(name, 'href'); return href; }
  }));
  const tuner = {
    listeners: {},
    rotations: [],
    style: { setProperty(name, value) { assert.equal(name, '--tuner-rotation'); tuner.rotations.push(value); } },
    addEventListener(type, cb) { this.listeners[type] = cb; },
    click() { this.listeners.click(); },
    key(key) {
      let prevented = false;
      this.listeners.keydown({ key, preventDefault() { prevented = true; } });
      return prevented;
    }
  };
  const status = { textContent: '' };
  const wireFeature = withWire ? { dataset: {} } : null;
  const wireNavigation = { dataset: {} };
  const panel = {
    querySelector(selector) {
      if (selector === '.console-tuner') return tuner;
      if (selector === '.console-tuner-status') return status;
      throw new Error('Unexpected querySelector: ' + selector);
    },
    querySelectorAll(selector) {
      assert.equal(selector, '.crt-screen-link');
      return screens;
    },
  };
  const document = {
    querySelector(selector) {
      if (selector === '.mission-console--labs') return panel;
      if (selector === '.home-wire') return wireFeature;
      if (selector === '.nav a[href="/wire/"]') return wireNavigation;
      throw new Error('Unexpected document query: ' + selector);
    }
  };
  runInNewContext(read('public/labs/console-tuner.js'), { document });
  return { screens, tuner, status, wireFeature, wireNavigation };
}

test('rotary knob cycles Before You Buy, HDF, Ground Control and The Wire without navigation', () => {
  const { screens, tuner, status, wireFeature, wireNavigation } = createFixture();
  assert.equal(status.textContent, 'CH 01 · BEFORE YOU BUY');
  assert.deepEqual(screens.map(s => s.dataset.tuned), ['true','false','false','false']);
  assert.equal(wireFeature.dataset.tuned, 'false');
  tuner.click();
  assert.equal(status.textContent, 'CH 02 · HDF');
  assert.deepEqual(screens.map(s => s.dataset.tuned), ['false','true','false','false']);
  tuner.click();
  assert.equal(status.textContent, 'CH 03 · GROUND CONTROL');
  assert.deepEqual(screens.map(s => s.dataset.tuned), ['false','false','true','false']);
  tuner.click();
  assert.equal(status.textContent, 'CH 04 · THE WIRE');
  assert.deepEqual(screens.map(s => s.dataset.tuned), ['false','false','false','true']);
  assert.equal(wireFeature.dataset.tuned, 'true');
  assert.equal(wireNavigation.dataset.tuned, 'true');
  tuner.click();
  assert.equal(status.textContent, 'CH 01 · BEFORE YOU BUY');
  assert.equal(wireFeature.dataset.tuned, 'false');
  assert.deepEqual(tuner.rotations, ['0deg','45deg','90deg','135deg','180deg']);
});

test('arrow keys tune in both directions and unrelated keys are ignored', () => {
  const { tuner, status, wireNavigation } = createFixture(false);
  assert.equal(tuner.key('ArrowLeft'), true);
  assert.equal(status.textContent, 'CH 04 · THE WIRE');
  assert.equal(wireNavigation.dataset.tuned, 'true');
  assert.equal(tuner.key('ArrowRight'), true);
  assert.equal(status.textContent, 'CH 01 · BEFORE YOU BUY');
  assert.equal(tuner.key('Escape'), false);
  assert.equal(status.textContent, 'CH 01 · BEFORE YOU BUY');
});

test('tuner does nothing on pages without the homepage console', () => {
  runInNewContext(read('public/labs/console-tuner.js'), { document: { querySelector() { return null; } } });
});

test('tuner styling scopes glow and reduced motion to homepage', () => {
  const css = read('public/labs/labs.css');
  assert.match(css, /ROTARY CHANNEL TUNER/);
  assert.match(css, /\.mission-console--labs \.console-tuner:focus-visible/);
  assert.match(css, /\.mission-console--labs \.crt-screen-link\[data-tuned="true"\]/);
  assert.match(css, /\.home-wire\[data-tuned="true"\]/);
  assert.match(css, /prefers-reduced-motion:reduce/);
});

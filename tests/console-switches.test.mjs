import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const colors = ['green', 'amber', 'red'];
const read = path => readFileSync(path, 'utf8');

test('both homepage consoles contain three accessible switches and two lights per colour', () => {
  for (const path of ['src/pages/index.astro', 'public/labs/index.html']) {
    const html = read(path);
    const lamps = [...html.matchAll(/class="amber-lamp console-lamp" data-light="([^"]+)" data-lit="false"/g)].map(match => match[1]);
    const switches = [...html.matchAll(/class="toggle console-toggle" type="button" data-switch="([^"]+)" aria-label="[^"]+" aria-pressed="false"/g)].map(match => match[1]);
    assert.deepEqual(lamps, ['green', 'amber', 'red', 'green', 'amber', 'red'], path);
    assert.deepEqual(switches, colors, path);
    assert.match(html, /src="\/labs\/console-switches\.js"/);
    assert.match(html, /href="\/before-you-buy\/"/);
    assert.match(html, /href="\/labs\/hdf\/"/);
    assert.match(html, /href="\/labs\/ground-control\/"/);
  }
});

test('each switch independently toggles exactly its two corresponding lamps', () => {
  const lamps = [...colors, ...colors].map(light => ({dataset: { light, lit: 'false' }}));
  const switches = colors.map(color => {
    const attributes = new Map([['aria-pressed', 'false']]);
    return {
      dataset: { switch: color },
      listeners: {},
      getAttribute: name => attributes.get(name),
      setAttribute: (name, value) => attributes.set(name, value),
      addEventListener(name, callback) { this.listeners[name] = callback; },
      click() { this.listeners.click(); },
    };
  });
  const panel = {
    querySelectorAll(selector) {
      if (selector === '.console-lamp[data-light]') return lamps;
      if (selector === '.console-toggle[data-switch]') return switches;
      throw new Error('Unknown selector ' + selector);
    },
  };
  runInNewContext(read('public/labs/console-switches.js'), {
    document: { querySelector(selector) {
      assert.equal(selector, '.mission-console--labs');
      return panel;
    }}
  });
  switches[0].click();
  assert.equal(switches[0].getAttribute('aria-pressed'), 'true');
  assert.deepEqual(lamps.map(lamp => lamp.dataset.lit), ['true','false','false','true','false','false']);
  switches[2].click();
  assert.deepEqual(lamps.map(lamp => lamp.dataset.lit), ['true','false','true','true','false','true']);
  switches[0].click();
  assert.equal(switches[0].getAttribute('aria-pressed'), 'false');
  assert.deepEqual(lamps.map(lamp => lamp.dataset.lit), ['false','false','true','false','false','true']);
  switches[1].click();
  assert.deepEqual(lamps.map(lamp => lamp.dataset.lit), ['false','true','true','false','true','true']);
});

test('switches do not try to wire up unrelated pages with no Labs console', () => {
  runInNewContext(read('public/labs/console-switches.js'), {document: { querySelector() { return null; } }});
});

test('lamp colours and disabled state are defined in the stylesheet', () => {
  const css = read('public/labs/labs.css');
  assert.match(css, /INTERACTIVE CONSOLE LAMP PAIRS/);
  assert.match(css, /data-lit="false"/);
  for(const color of colors) assert.ok(css.includes('data-light="' + color + '"][data-lit="true"]'));
  assert.match(css, /prefers-reduced-motion:reduce/);
});

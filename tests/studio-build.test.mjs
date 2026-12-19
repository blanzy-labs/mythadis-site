import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, writeFile, symlink, rm, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, basename } from 'node:path';
import { execFileSync } from 'node:child_process';

test('approved film publication respects the current Mythadis Labs site and archive', async () => {
  const root = new URL('../', import.meta.url).pathname;
  const temp = await mkdtemp(join(tmpdir(), 'mythadis-site-test-'));
  const read = path => readFile(join(temp, 'dist', path), 'utf8');
  const build = (branch = 'main') => execFileSync(process.execPath, [join(root, 'node_modules/astro/bin/astro.mjs'), 'build'], {
    cwd: temp, env: { ...process.env, CF_PAGES: '1', CF_PAGES_BRANCH: branch }, stdio: 'pipe'
  });
  const draft = { slug: 'test-only', title: 'TEST ONLY FILM', synopsis: 'TEST ONLY SYNOPSIS', status: 'draft' };
  const save = data => writeFile(join(temp, 'src/data/films.ts'), "import type { Film } from '../lib/films';\nexport const films: Film[] = " + JSON.stringify(data) + ';\n');
  try {
    await cp(root, temp, { recursive: true, filter: source => !['.git', 'node_modules', 'dist', '.astro'].includes(basename(source)) });
    await symlink(join(root, 'node_modules'), join(temp, 'node_modules'), 'dir');
    const launch = join(temp, 'src/config/launch.ts');
    await writeFile(launch, (await readFile(launch, 'utf8')).replace('studioLaunchReady = true', 'studioLaunchReady = false'));
    await save([draft]);
    build();
    await assert.rejects(access(join(temp, 'dist/films/test-only/index.html')));
    const home = await read('index.html');
    assert.match(home, /YOUR HOME\. YOUR PRIVACY\. OUR RESPONSIBILITY\./);
    assert.doesNotMatch(home, /FIRST PRODUCTION IN PROGRESS|WATCH OUR FILMS/);
    const watch = await read('watch/index.html');
    assert.match(watch, /PLEASE STAND BY/);
    assert.match(watch, /noindex, nofollow/);
    assert.doesNotMatch(watch, /href="\/films\/test-only\/"/);

    // Independent studio release gate remains intact; final film is the only public film.
    await writeFile(launch, (await readFile(launch, 'utf8')).replace('studioLaunchReady = false', 'studioLaunchReady = true'));
    await save([{ ...draft, status: 'published', youtubeId: 'abcdefghijk', date: '2026-11-20' }]);
    build();
    const filmHTML = await read('films/test-only/index.html');
    assert.match(filmHTML, /Created by Mythadis TY Creative Producer/);
    assert.match(filmHTML, /datetime="2026-11-20"/);
    assert.match(filmHTML, /https:\/\/www.mythadis.com\/films\/test-only\//);
    assert.match(filmHTML, /data-youtube-id="abcdefghijk"/);
    assert.doesNotMatch(filmHTML, /<iframe|noindex|CASE /);

    const archive = await read('watch/index.html');
    assert.match(archive, /href="\/films\/test-only\/"/);
    assert.doesNotMatch(archive, /noindex|MOCK CASE|BS METER/);
    const sitemap = await read('sitemap.xml');
    assert.match(sitemap, /\/films\/test-only\//);
    assert.match(sitemap, /\/privacy\//);
    assert.match(sitemap, /\/wire\//);
    assert.doesNotMatch(sitemap, /\/cases\//);

    for (const path of ['cases/index.html', 'cases/001-ai-investment-6732/index.html', 'evidence/index.html', 'submit/index.html', 'editorial-standards/index.html']) {
      const html = await read(path);
      assert.match(html, /noindex, nofollow/);
      assert.match(html, /INVESTIGATION ARCHIVE/);
    }
    build('feat/test-preview');
    assert.match(await read('films/test-only/index.html'), /noindex, nofollow/);

    await save([{ ...draft, status: 'published', youtubeId: 'invalid' }]);
    assert.throws(() => build(), /Command failed/);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

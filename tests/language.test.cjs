// SPDX-License-Identifier: MPL-2.0
// Run with node --test tests/language.test.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const read = path => readFileSync(join(__dirname, '..', path), 'utf8');
const language = new vm.Script(read('assets/language.js') + '\nWikiLanguage');

function session(primary, saved, blocked = false) {
  const location = { search: '' };
  const localStorage = {
    getItem() {
      if (blocked) throw new Error('Storage blocked');
      return saved;
    },
    setItem(key, value) {
      if (blocked) throw new Error('Storage blocked');
      assert.equal(key, 'pudding-slimes-lang');
      saved = value;
    }
  };
  const navigator = { languages: [primary, 'zh-CN'], language: primary };
  const api = language.runInNewContext({ location, localStorage, navigator, URLSearchParams });
  return { api, location, saved: () => saved };
}

test('only the primary browser language sets the default', () => {
  for (const locale of ['zh-CN', 'zh-Hant-TW', 'zh']) {
    assert.equal(session(locale).api.resolve(), '0');
  }
  for (const locale of ['en-US', 'ja-JP', 'ko-KR', 'fr']) {
    assert.equal(session(locale).api.resolve(), '1');
  }
});

test('shared links override the current view and preserve the saved choice', () => {
  const { api, location, saved } = session('ja-JP', '0');
  location.search = '?lang=1';
  assert.equal(api.resolve(true), '1');
  assert.equal(saved(), '0');
  location.search = '?lang=invalid';
  assert.equal(api.resolve(true), '0');
  api.remember('2');
  assert.equal(api.resolve(true), '2');
  assert.equal(api.resolve(), '0');
  assert.equal(saved(), '2');
  api.remember('1');
  location.search = '?lang=0';
  assert.equal(api.resolve(), '0');
  assert.equal(saved(), '1');
});

test('blocked storage still allows the browser default and explicit links', () => {
  const { api, location } = session('ko-KR', null, true);
  api.remember('0');
  assert.equal(api.resolve(), '1');
  location.search = '?lang=0';
  assert.equal(api.resolve(), '0');
});

test('all four pages use the shared preference and expose both licenses', () => {
  for (const page of ['index', 'motion', 'supplies', 'lightning']) {
    const html = read(page + '.html');
    assert.match(html, /src="assets\/language\.js"/);
    assert.doesNotMatch(html, /pudding-slimes-lang/);
    assert.match(html, /WikiLanguage\.resolve\(/);
    assert.match(html, /WikiLanguage\.remember\(/);
    const footer = html.match(/<footer>[\s\S]*?<\/footer>/)[0];
    for (const lang of ['zh-CN', 'en']) {
      const content = page === 'lightning' ? footer :
        footer.match(new RegExp('<div lang="' + lang + '">([\\s\\S]*?)</div>'))[1];
      assert.match(content, /href="LICENSE"/);
      assert.match(content, /href="LICENSES\/CC-BY-NC-SA-4\.0\.txt"/);
    }
  }
});

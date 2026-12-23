// Runs the redirect script from index.html against old and hostile hash links.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?window\.location\.hash[\s\S]*?)<\/script>/)[1];

/** Where the script sends the browser, or null when it stays on the page. */
function target(link) {
  const url = new URL(link);
  let to = null;
  const location = {
    hash: url.hash, search: url.search, origin: url.origin,
    replace: (next) => { to = new URL(next, url).href; },
  };
  new Function('window', script)({ location });
  return to;
}

test('old links still work', () => {
  assert.equal(target('https://baskom.fun/#/home'), 'https://baskom.fun/');
  assert.equal(target('https://baskom.fun/#/privacy-policy-copro'), 'https://baskom.fun/privacy-policy-copro');
  assert.equal(target('https://baskom.fun/?lang=en#/learning/nfc'), 'https://baskom.fun/learning/nfc?lang=en');
  assert.equal(target('https://baskom.fun/#privacy-policy-qrstu'), 'https://baskom.fun/privacy-policy-qrstu/');
  assert.equal(target('https://baskom.fun/#layanan'), null);
});

test('a hash link cannot leave the site', () => {
  for (const hash of ['//evil.example/login', '/\\evil.example', '///evil.example', '/\t/evil.example', '/.//evil.example', '//baskom.fun@evil.example', '//evil.example:443/']) {
    const to = target(`https://baskom.fun/#${hash}`);
    assert.ok(to === null || new URL(to).origin === 'https://baskom.fun', `${hash} -> ${to}`);
  }
});

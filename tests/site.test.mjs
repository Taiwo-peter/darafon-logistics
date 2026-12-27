// Checks the built site in dist/. Run through `npm test`, which builds first.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const files = readdirSync('dist', { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const pages = files.map((f) => ({ f, html: readFileSync(`dist/${f}`, 'utf8') }));
const one = (html, re) => (html.match(re) || [])[1];
const resolve = (p) => (p.endsWith('/') ? `dist${p}index.html` : `dist${p}`);

test('all pages are built', () => assert.equal(pages.length, 10));

test('internal links, anchors and assets exist', () => {
  for (const { f, html } of pages) {
    const srcset = [...html.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(', ').map((s) => s.split(' ')[0]));
    const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
    for (const ref of [...refs, ...srcset]) {
      assert.notEqual(ref, '#', `${f}: empty link`);
      if (!/^[/#]/.test(ref)) { assert.match(ref, /^(https:|mailto:|tel:)/, `${f}: ${ref}`); continue; }
      const [path, hash] = ref.split('#');
      const file = path ? resolve(path.split('?')[0]) : `dist/${f}`;
      assert.ok(existsSync(file), `${f}: ${ref} is missing`);
      if (hash) assert.ok(readFileSync(file, 'utf8').includes(`id="${hash}"`), `${f}: no target for ${ref}`);
    }
  }
});

test('contact links use the published details', () => {
  for (const { f, html } of pages) {
    for (const m of html.matchAll(/href="tel:([^"]+)"/g)) assert.equal(m[1], '+2347042307690', f);
    for (const m of html.matchAll(/href="mailto:([^"?]+)/g)) assert.equal(m[1], 'info@darafonlogistics.com', f);
    for (const m of html.matchAll(/wa\.me\/(\d+)/g)) assert.equal(m[1], '2347042307690', f);
  }
});

test('metadata is present and unique', () => {
  const seen = new Set();
  for (const { f, html } of pages) {
    const title = one(html, /<title>([^<]+)/).replaceAll('&amp;', '&');
    const desc = one(html, /name="description" content="([^"]+)/).replaceAll('&amp;', '&');
    assert.ok(title.length <= 65, `${f}: title is ${title.length} characters`);
    if (f !== '404.html') {
      assert.ok(desc.length >= 90 && desc.length <= 175, `${f}: description is ${desc.length} characters`);
      assert.match(html, /rel="canonical" href="https:\/\/darafonlogistics\.com\//, f);
    }
    for (const v of [title, desc]) { assert.ok(!seen.has(v), `${f}: duplicate "${v}"`); seen.add(v); }
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${f}: h1 count`);
    const ld = one(html, /ld\+json">(.*?)<\/script>/);
    if (ld) JSON.parse(ld);
  }
});

test('headings do not skip levels, ids are unique, images have alt text', () => {
  for (const { f, html } of pages) {
    let last = 0;
    for (const m of html.matchAll(/<h([1-6])[ >]/g)) { assert.ok(+m[1] <= last + 1, `${f}: h${last} to h${m[1]}`); last = +m[1]; }
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, `${f}: duplicate id`);
    for (const m of html.matchAll(/<img [^>]+>/g)) assert.match(m[0], / alt="/, `${f}: ${m[0]}`);
  }
});

test('no unfinished or unsupported wording', () => {
  const banned = /lorem|coming soon|trusted by|mini.?truck|parcel|8164656855|816 465 6855|nigeria.s leading|nationwide|guaranteed|\d+% |guinness|indomie|dufil|undefined|\[object/i;
  for (const { f, html } of pages) assert.doesNotMatch(html.replace(/<script.*?<\/script>/gs, ''), banned, f);
});

test('sitemap, robots and CNAME', () => {
  const map = readFileSync('dist/sitemap.xml', 'utf8');
  assert.equal((map.match(/<loc>/g) || []).length, 9);
  assert.doesNotMatch(map, /404/);
  assert.match(readFileSync('dist/robots.txt', 'utf8'), /Sitemap: https:\/\/darafonlogistics\.com\/sitemap\.xml/);
  assert.equal(readFileSync('dist/CNAME', 'utf8').trim(), 'darafonlogistics.com');
});

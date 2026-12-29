// Static audit of dist/: node audit.mjs   (run node build.mjs first). Exits 1 if any hard error is found.
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const dist = path.join(path.dirname(new URL(import.meta.url).pathname), 'dist');
const SITE = (await import('./config.mjs')).default.siteUrl;
const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);

async function walk(d) {
  const out = [];
  for (const e of await readdir(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}
const files = await walk(dist);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const rel = (f) => '/' + path.relative(dist, f).replace(/index\.html$/, '').replace(/\\/g, '/');
const pages = {};
for (const f of htmlFiles) pages[rel(f)] = await readFile(f, 'utf8');

const get = (h, re) => { const m = h.match(re); return m ? m[1] : null; };
const titles = new Map(), descs = new Map();
let linkCount = 0;
const inbound = {};

for (const [url, h] of Object.entries(pages)) {
  const is404 = url === '/404.html';
  const title = get(h, /<title>([^<]*)<\/title>/);
  const desc = get(h, /<meta name="description" content="([^"]*)"/);
  const canon = get(h, /<link rel="canonical" href="([^"]*)"/);
  if (!title) err(`${url}: missing <title>`);
  else {
    if (title.length > 62) warn(`${url}: title is ${title.length} chars (aim for about 60 or fewer)`);
    titles.set(title, [...(titles.get(title) || []), url]);
  }
  if (!desc) err(`${url}: missing meta description`);
  else {
    if (desc.length < 70 || desc.length > 165) warn(`${url}: description is ${desc.length} chars (aim for 70 to 160)`);
    descs.set(desc, [...(descs.get(desc) || []), url]);
  }
  const noindex = /name="robots" content="noindex"/.test(h);
  if (!canon && !noindex) err(`${url}: missing canonical`);
  else if (canon && noindex) err(`${url}: noindex page also has a canonical`);
  else if (canon && !canon.endsWith(url === '/' ? '/' : url)) err(`${url}: canonical ${canon} does not match the page address`);
  const h1s = (h.match(/<h1[ >]/g) || []).length;
  if (h1s !== 1) err(`${url}: ${h1s} <h1> elements`);
  if (!/<html lang="/.test(h)) err(`${url}: missing html lang`);
  if (!/name="viewport"/.test(h)) err(`${url}: missing viewport`);
  // json-ld
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { err(`${url}: invalid JSON-LD (${e.message})`); }
  }
  // form controls need names
  for (const m of h.matchAll(/<(input|textarea|select)\b([^>]*)>/g)) {
    const attrs = m[2];
    if (/type="(hidden|checkbox|radio)"/.test(attrs) && /id="/.test(attrs)) continue;
    const id = get(attrs, /id="([^"]*)"/);
    const labelled = /aria-label="/.test(attrs) || (id && new RegExp(`for="${id}"`).test(h));
    if (!labelled) err(`${url}: form control ${id || m[1]} has no label`);
  }
  for (const m of h.matchAll(/<button\b([^>]*)>([^<]*)</g)) {
    if (!m[2].trim() && !/aria-label=/.test(m[1])) err(`${url}: button without text`);
  }
  for (const m of h.matchAll(/<img\b([^>]*)>/g)) if (!/alt=/.test(m[1])) err(`${url}: <img> without alt`);
  // internal links
  for (const m of h.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    linkCount++;
    const target = m[1];
    inbound[target] = (inbound[target] || 0) + 1;
    const exists = pages[target] !== undefined || files.some((f) => '/' + path.relative(dist, f) === target);
    if (!exists) err(`${url}: broken internal link ${target}`);
  }
  // external requests in page source
  for (const m of h.matchAll(/(?:src|href)="(https?:\/\/[^"]*)"/g)) {
    if (!m[1].startsWith(SITE) && !/googlesyndication|policies\.google|adssettings\.google|www\.googletagmanager\.com\/gtag\/js\?id=G-[A-Z0-9]+|tools\.google\.com\/dlpage\/gaoptout/.test(m[1])) warn(`${url}: external reference ${m[1]}`);
  }
  // unsafe DOM use in inline scripts
  for (const m of h.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    const s = m[1];
    if (/\beval\(|new Function\(|document\.write\(/.test(s)) err(`${url}: eval/document.write in script`);
    if (/outerHTML\s*=|insertAdjacentHTML/.test(s)) err(`${url}: unsafe HTML insertion`);
    const ih = (s.match(/\.innerHTML\s*=/g) || []).length;
    if (ih && !/RCDATA-safe/.test(s)) warn(`${url}: ${ih} innerHTML assignment(s): confirm values are not user text`);
  }
  if (!is404 && url !== '/' && !/BreadcrumbList/.test(h) && !/\/(about|privacy|contact|terms)\//.test(url)) warn(`${url}: no breadcrumb data`);
  const text = h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const words = text.split(' ').length;
  if (!is404 && words < 250 && !/\/(contact|privacy|about|terms)\//.test(url)) warn(`${url}: only ${words} words of text`);
}
for (const [t, u] of titles) if (u.length > 1) err(`duplicate title "${t}" on ${u.join(', ')}`);
for (const [d, u] of descs) if (u.length > 1) err(`duplicate description on ${u.join(', ')}`);

// sitemap and robots
const sm = await readFile(path.join(dist, 'sitemap.xml'), 'utf8').catch(() => '');
const smUrls = [...sm.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
for (const u of smUrls) if (!pages[u]) err(`sitemap lists ${u} which does not exist`);
for (const u of Object.keys(pages)) if (u !== '/404.html' && !smUrls.includes(u)) err(`${u} is missing from sitemap.xml`);
const rb = await readFile(path.join(dist, 'robots.txt'), 'utf8').catch(() => '');
if (!/Sitemap:/i.test(rb)) err('robots.txt has no Sitemap line');
if (/Disallow:\s*\//.test(rb) && !/Disallow:\s*\S/.test(rb.replace(/Disallow:\s*\/\s*$/m, ''))) err('robots.txt blocks everything');
// orphan check
for (const u of Object.keys(pages)) if (u !== '/' && u !== '/404.html' && !inbound[u]) err(`${u} has no internal links pointing to it`);
// asset sizes
let total = 0;
for (const f of files) total += (await stat(f)).size;
const big = [];
for (const f of htmlFiles) { const s = (await stat(f)).size; if (s > 60000) big.push(`${rel(f)} ${Math.round(s / 1024)} KB`); }
if (big.length) warn('large HTML files: ' + big.join(', '));

console.log(`Pages: ${Object.keys(pages).length}   internal links checked: ${linkCount}   dist size: ${Math.round(total / 1024)} KB`);
console.log(`\nERRORS (${errors.length})`); errors.forEach((e) => console.log('  - ' + e));
console.log(`\nWARNINGS (${warns.length})`); warns.forEach((e) => console.log('  - ' + e));
process.exit(errors.length ? 1 : 0);

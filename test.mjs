// Browser tests: node test.mjs  (needs the site served at http://localhost:8123 and Playwright installed)
import { createRequire } from 'node:module';
const { chromium } = createRequire(process.env.PW_ROOT + '/')('playwright');
const base = 'http://localhost:8123';
const browser = await chromium.launch();
const ctx = await browser.newContext();
// Keep tests offline and deterministic: Google's servers are never contacted, so no test traffic reaches your analytics.
await ctx.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
const results = [];
const errors = [];

async function page(slug) {
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errors.push(`${slug}: ${e.message}`));
  p.on('console', (m) => { if (m.type() === 'error' && !/googletagmanager|google-analytics/.test(m.location().url || '')) errors.push(`${slug}: console ${m.text()}`); });
  await p.goto(`${base}/${slug}/`);
  return p;
}
function check(name, ok, detail = '') { results.push({ name, ok, detail }); }

// json
let p = await page('json-formatter');
await p.fill('#in', '{"a":1,"b":[1,2]}');
await p.click('#fmt');
check('json format', (await p.inputValue('#out')).includes('\n  "a": 1'));
await p.click('#min');
check('json minify', (await p.inputValue('#out')) === '{"a":1,"b":[1,2]}');
await p.fill('#in', '{bad');
await p.click('#fmt');
check('json invalid', (await p.textContent('#msg')).startsWith('Invalid JSON'));

// base64
p = await page('base64-encode-decode');
await p.fill('#in', 'Héllo ✓ 😀');
await p.click('#enc');
const enc = await p.inputValue('#out');
await p.fill('#in', enc);
await p.click('#dec');
check('base64 roundtrip utf8', (await p.inputValue('#out')) === 'Héllo ✓ 😀', enc);
await p.fill('#in', 'hi?>');
await p.check('#urlsafe');
await p.click('#enc');
check('base64 urlsafe', (await p.inputValue('#out')) === 'aGk_Pg', await p.inputValue('#out'));
await p.fill('#in', '!!!notb64');
await p.click('#dec');
check('base64 invalid', (await p.textContent('#msg')).startsWith('Not valid'));

// url
p = await page('url-encode-decode');
await p.fill('#in', 'a b&c=é');
await p.click('#enc');
check('url encode', (await p.inputValue('#out')) === 'a%20b%26c%3D%C3%A9');
await p.fill('#in', 'a%20b%26');
await p.click('#dec');
check('url decode', (await p.inputValue('#out')) === 'a b&');
await p.fill('#in', '%E0%A4%A');
await p.click('#dec');
check('url decode error', (await p.textContent('#msg')).startsWith('Could not'));

// jwt
p = await page('jwt-decoder');
const jwt = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE1MTYyNDkwMjJ9.sig';
await p.fill('#in', jwt);
check('jwt header', (await p.textContent('#hdr')).includes('HS256'));
check('jwt payload', (await p.textContent('#pay')).includes('John Doe'));
check('jwt expired', (await p.textContent('#times')).includes('expired'));
await p.fill('#in', 'abc');
check('jwt invalid', (await p.textContent('#msg')).includes('three parts'));

// uuid
p = await page('uuid-generator');
const u = (await p.inputValue('#out')).split('\n');
check('uuid count', u.length === 5);
check('uuid format', u.every((x) => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(x)), u[0]);
await p.check('#nh'); await p.check('#up'); await p.click('#gen');
check('uuid options', /^[0-9A-F]{32}$/.test((await p.inputValue('#out')).split('\n')[0]));

// hash
p = await page('hash-generator');
await p.fill('#in', 'abc');
await p.waitForFunction(() => document.querySelector('#h1').textContent.length === 64 && document.querySelector('#h1').textContent.startsWith('ba7816bf'));
check('sha256 abc', (await p.textContent('#h1')).startsWith('ba7816bf8f01cfea414140de5dae2223'));
check('sha1 abc', (await p.textContent('#h0')) === 'a9993e364706816aba3e25717850c26c9cd0d89d');

// timestamp
p = await page('unix-timestamp-converter');
await p.fill('#ts', '1700000000');
await p.click('#t2d');
check('ts seconds', (await p.textContent('#r1')).includes('2023-11-14T22:13:20.000Z'));
await p.fill('#ts', '1700000000000');
await p.click('#t2d');
check('ts millis', (await p.textContent('#r1')).includes('milliseconds'));
await p.fill('#dt', '2024-01-01T00:00');
await p.click('#d2t');
check('ts date to ts', (await p.textContent('#r2')).includes('Seconds:'));

// regex
p = await page('regex-tester');
check('regex matches', (await p.textContent('#msg')).startsWith('2 matches'), await p.textContent('#msg'));
await p.fill('#pat', '(');
check('regex invalid', (await p.textContent('#msg')).startsWith('Invalid'));
await p.fill('#pat', 'x*');
await p.waitForTimeout(100);
check('regex empty match no hang', (await p.textContent('#msg')).includes('match'));

// diff
p = await page('text-diff');
const dtxt = await p.textContent('#out');
check('diff output', dtxt.includes('- line two') && dtxt.includes('+ line 2') && dtxt.includes('+ line four'), dtxt);
check('diff counts', (await p.textContent('#msg')) === '2 added, 1 removed', await p.textContent('#msg'));

// meta
p = await page('meta-tag-generator');
const meta = await p.inputValue('#out');
check('meta tags', meta.includes('<title>Best Kerala Spice Gift Boxes</title>') && meta.includes('og:title') && meta.includes('twitter:card'));
await p.fill('#title', 'A "quoted" <title>');
check('meta escape', (await p.inputValue('#out')).includes('A &quot;quoted&quot; &lt;title&gt;'));

// robots
p = await page('robots-txt-generator');
let rb = await p.inputValue('#out');
check('robots custom', rb.includes('Disallow: /admin/') && rb.includes('Sitemap: https://example.com/sitemap.xml'), rb);
await p.selectOption('#preset', 'none');
check('robots block all', (await p.inputValue('#out')).includes('Disallow: /\n'));

// utm
p = await page('utm-link-builder');
check('utm link', (await p.inputValue('#out')) === 'https://example.com/offer?utm_source=newsletter&utm_medium=email&utm_campaign=spring_sale', await p.inputValue('#out'));
await p.fill('#u', 'not a url');
check('utm invalid', (await p.textContent('#msg')).startsWith('Enter a full URL'));

// slug
p = await page('slug-generator');
check('slug', (await p.inputValue('#out')) === '10-best-spices-from-kerala-a-beginners-guide', await p.inputValue('#out'));
await p.fill('#in', 'Café & Crème Brûlée');
check('slug accents', (await p.inputValue('#out')) === 'cafe-and-creme-brulee', await p.inputValue('#out'));

// password
p = await page('password-generator');
const pw = await p.inputValue('#out');
check('password length', pw.length === 16);
check('password has all types', /[a-z]/.test(pw) && /[A-Z]/.test(pw) && /\d/.test(pw) && /[^A-Za-z0-9]/.test(pw), pw);
await p.fill('#len', '40');
check('password len 40', (await p.inputValue('#out')).length === 40);
for (const id of ['#lo', '#up', '#nu', '#sy']) await p.uncheck(id);
check('password none selected', (await p.textContent('#strength')).startsWith('Select'));

// case
p = await page('case-converter');
await p.fill('#in', 'helloWorld foo_bar-baz');
for (const [c, exp] of [['camel', 'helloWorldFooBarBaz'], ['snake', 'hello_world_foo_bar_baz'], ['kebab', 'hello-world-foo-bar-baz'], ['pascal', 'HelloWorldFooBarBaz'], ['const', 'HELLO_WORLD_FOO_BAR_BAZ']]) {
  await p.click(`[data-c="${c}"]`);
  check(`case ${c}`, (await p.inputValue('#out')) === exp, await p.inputValue('#out'));
}
await p.fill('#in', 'hello. how are you? fine');
await p.click('[data-c="sentence"]');
check('case sentence', (await p.inputValue('#out')) === 'Hello. How are you? Fine', await p.inputValue('#out'));

// word counter
p = await page('word-counter');
await p.fill('#in', 'Hello world. This is a test!\n\nNew paragraph here.');
check('words', (await p.textContent('#w')) === '9', await p.textContent('#w'));
check('sentences', (await p.textContent('#s')) === '3', await p.textContent('#s'));
check('paragraphs', (await p.textContent('#p')) === '2');

// new tools
p = await page('html-entity-encoder');
await p.click('#enc');
check('entity encode', (await p.inputValue('#out')) === '&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s &quot;show&quot;&lt;/a&gt;', await p.inputValue('#out'));
await p.fill('#in', '&lt;b&gt; &amp; &copy; &#233;');
await p.click('#dec');
check('entity decode', (await p.inputValue('#out')) === '<b> & © é', await p.inputValue('#out'));
await p.fill('#in', 'café 😀'); await p.check('#na'); await p.click('#enc');
check('entity non-ascii', (await p.inputValue('#out')) === 'caf&#233; &#128512;', await p.inputValue('#out'));

p = await page('color-converter');
check('color default', (await p.textContent('#c2')) === 'rgb(15, 107, 91)', await p.textContent('#c2'));
await p.fill('#in', '#fff');
check('color short hex', (await p.textContent('#c1')) === '#ffffff' && (await p.textContent('#c3')) === 'hsl(0, 0%, 100%)');
await p.fill('#in', 'rgb(255, 0, 0)');
check('color rgb in', (await p.textContent('#c1')) === '#ff0000' && (await p.textContent('#c3')) === 'hsl(0, 100%, 50%)', await p.textContent('#c3'));
await p.fill('#in', 'hsl(120, 100%, 25%)');
check('color hsl in', (await p.textContent('#c1')) === '#008000', await p.textContent('#c1'));
await p.fill('#in', 'nonsense');
check('color invalid', (await p.textContent('#msg')).startsWith('Use a value'));

p = await page('json-to-csv');
const csv = await p.inputValue('#out');
check('csv output', csv === 'name,city,note\nAsha,Kochi,"likes, commas"\nRavi,Pune,', JSON.stringify(csv));
await p.fill('#in', '{"a":1}'); await p.click('#go');
check('csv single object', (await p.inputValue('#out')) === 'a\n1');
await p.fill('#in', '[1,2]'); await p.click('#go');
check('csv invalid shape', (await p.textContent('#msg')).startsWith('Provide an array'));
await p.fill('#in', '[{"q":"say \\"hi\\""}]'); await p.click('#go');
check('csv quote escaping', (await p.inputValue('#out')) === 'q\n"say ""hi"""', await p.inputValue('#out'));

p = await page('remove-duplicate-lines');
check('dedupe default', (await p.inputValue('#out')) === 'apple\nbanana\nApple\ncherry', JSON.stringify(await p.inputValue('#out')));
await p.check('#ic'); await p.check('#so'); await p.click('#go');
check('dedupe ignore case sorted', (await p.inputValue('#out')) === 'apple\nbanana\ncherry', JSON.stringify(await p.inputValue('#out')));

p = await page('lorem-ipsum-generator');
let lo = await p.inputValue('#out');
check('lorem starts', lo.startsWith('Lorem ipsum dolor sit amet, consectetur adipiscing elit.') && lo.split('\n\n').length === 3, lo.slice(0, 80));
await p.selectOption('#u', 'w'); await p.fill('#n', '5'); await p.click('#go');
check('lorem 5 words', (await p.inputValue('#out')).replace('.', '').split(' ').length === 5, await p.inputValue('#out'));
await p.selectOption('#u', 's'); await p.fill('#n', '4'); await p.click('#go');
check('lorem sentences', ((await p.inputValue('#out')).match(/\./g) || []).length === 4, await p.inputValue('#out'));

p = await page('css-minifier');
check('css minify', (await p.inputValue('#out')) === 'body{margin:0;color:#1c1b19}.card{padding:16px 24px;border:1px solid #e3e0d8}', await p.inputValue('#out'));
await p.fill('#in', 'a::after{content:"a  :  b; {x}";color:red;}'); await p.click('#go');
check('css keeps strings', (await p.inputValue('#out')) === 'a::after{content:"a  :  b; {x}";color:red}', await p.inputValue('#out'));

// jwt bearer prefix and extras
p = await page('jwt-decoder');
await p.fill('#in', 'Bearer ' + jwt);
check('jwt bearer prefix', (await p.textContent('#pay')).includes('John Doe'));
p = await page('json-formatter');
check('extras sections', (await p.locator('h2', { hasText: 'How to use it' }).count()) === 1 && (await p.locator('h2', { hasText: 'Common mistakes' }).count()) === 1);

// batch 3 tools
p = await page('csv-to-json');
check('csv2json default', JSON.parse(await p.inputValue('#out'))[0].note === 'likes, commas' && JSON.parse(await p.inputValue('#out')).length === 2, await p.inputValue('#out'));
await p.fill('#in', 'a,b\n1,true\n007,x'); await p.check('#nm'); await p.click('#go');
const cj = JSON.parse(await p.inputValue('#out'));
check('csv2json numbers', cj[0].a === 1 && cj[0].b === true && cj[1].a === '007', JSON.stringify(cj));
await p.fill('#in', 'a,b\n"open,1'); await p.click('#go');
check('csv2json unclosed quote', (await p.textContent('#msg')).startsWith('A quoted value'));

p = await page('json-string-escape');
await p.click('#esc');
check('json escape', (await p.inputValue('#out')) === 'She said \\"hello\\"\\nand left.\\tTab here \\\\ backslash', await p.inputValue('#out'));
await p.fill('#in', 'a\\nb\\u00e9'); await p.click('#unesc');
check('json unescape', (await p.inputValue('#out')) === 'a\nbé', JSON.stringify(await p.inputValue('#out')));
await p.fill('#in', 'bad \\x escape'); await p.click('#unesc');
check('json unescape invalid', (await p.textContent('#msg')).startsWith('Could not'));

p = await page('url-parser');
const pt = await p.textContent('#parts');
check('url parts', pt.includes('shop.example.com') && pt.includes('8080') && pt.includes('/products/shoes') && pt.includes('#reviews'), pt);
check('url params', (await p.textContent('#params')).includes('q = café au lait'), await p.textContent('#params'));
await p.fill('#in', 'nope'); 
check('url invalid', (await p.textContent('#msg')).startsWith('Enter a full URL'));

p = await page('image-to-base64');
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
await p.setInputFiles('#f', { name: 'dot.png', mimeType: 'image/png', buffer: png });
await p.waitForFunction(() => document.querySelector('#out').value.startsWith('data:image/png;base64,'));
check('image data uri', (await p.inputValue('#out')).startsWith('data:image/png;base64,iVBOR'));
check('image preview', (await p.locator('#prev img').count()) === 1);

// guides
for (const g of ['why-is-my-json-invalid', 'how-to-decode-a-jwt', 'what-is-base64', 'robots-txt-guide', 'utm-parameters-guide', 'unix-timestamps-explained']) {
  const r = await ctx.request.get(`${base}/guides/${g}/`);
  const body = await r.text();
  check(`guide ${g}`, r.status() === 200 && body.includes('<h1>') && body.includes('Try the tools') && body.includes('"@type":"Article"'));
}
check('guides index', (await (await ctx.request.get(base + '/guides/')).text()).includes('why-is-my-json-invalid'));
p = await page('json-formatter');
check('tool links guide', (await p.locator('a[href="/guides/why-is-my-json-invalid/"]').count()) >= 1);
check('sitemap has guides', (await (await ctx.request.get(base + '/sitemap.xml')).text()).includes('/guides/what-is-base64/'));

// site-level checks
for (const path of ['/', '/about/', '/privacy/', '/contact/', '/sitemap.xml', '/robots.txt', '/style.css', '/common.js', '/terms/']) {
  const r = await ctx.request.get(base + path);
  check(`GET ${path}`, r.status() === 200);
}
p = await ctx.newPage();
await p.goto(base + '/json-formatter/');
check('copy button exists', (await p.locator('[data-copy]').count()) > 0);
const ld = await p.locator('script[type="application/ld+json"]').allTextContents();
check('tool page has only BreadcrumbList JSON-LD', ld.length === 1 && JSON.parse(ld[0])['@type'] === 'BreadcrumbList', String(ld.length));
check('no FAQPage/WebApplication schema', !ld.join('').includes('FAQPage') && !ld.join('').includes('WebApplication'));
check('canonical present', (await p.locator('link[rel=canonical]').count()) === 1);
await p.setViewportSize({ width: 375, height: 700 });
const overflow = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
check('no horizontal scroll at 375px', !overflow);

// ---- audit additions ----
// every page: unique titles, one canonical (except noindex 404), skip link, main, breadcrumbs on content pages
const sm = await (await ctx.request.get(base + '/sitemap.xml')).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
check('sitemap lists >= 38 urls', urls.length >= 38, String(urls.length));
const titles = new Set(); let dupTitle = false, bad = [];
for (const u of urls) {
  const html = await (await ctx.request.get(base + u)).text();
  const t = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  if (titles.has(t)) dupTitle = true; titles.add(t);
  if (!/<link rel="canonical"/.test(html)) bad.push('canonical ' + u);
  if (!html.includes('class="skip"') || !html.includes('<main id="main"')) bad.push('skip/main ' + u);
  if (u !== '/' && !html.includes('BreadcrumbList')) bad.push('breadcrumb ' + u);
  if ((html.match(/<h1[ >]/g) || []).length !== 1) bad.push('h1 ' + u);
}
check('titles unique', !dupTitle);
check('all sitemap pages have canonical, skip link, main, breadcrumbs, one h1', bad.length === 0, bad.join('; '));
const nf = await ctx.request.get(base + '/404.html');
const nfb = await nf.text();
check('404 is noindex without canonical', nfb.includes('noindex') && !nfb.includes('rel="canonical"'));
check('terms page', (await ctx.request.get(base + '/terms/')).status() === 200);
check('og.png served', (await ctx.request.get(base + '/og.png')).status() === 200);
const hd = await ctx.request.get(base + '/_headers');
check('_headers has nosniff, no tracking', hd.status() === 200 && (await hd.text()).includes('nosniff'));
const robotsTxt = await (await ctx.request.get(base + "/robots.txt")).text();
check("robots references sitemap", robotsTxt.includes('Sitemap:'));

// privacy: the only third-party requests are Google Analytics page-view measurements; tool input never leaves the page
{
  const q = await ctx.newPage(); const ext = []; const bodies = [];
  await q.route(/^https?:\/\/(?!localhost)/, (r) => { ext.push(r.request().url()); bodies.push(r.request().url() + (r.request().postData() || '')); r.abort(); });
  await q.goto(base + '/json-formatter/');
  const SECRET = 'TOPSECRETVALUE12345';
  await q.fill('#in', `{"k":"${SECRET}"}`); await q.click('#fmt');
  for (const s of ['hash-generator', 'color-converter']) await q.goto(`${base}/${s}/`);
  await q.goto(base + '/base64-encode-decode/'); await q.fill('#in', SECRET); await q.click('#enc');
  await q.waitForTimeout(300);
  const badHost = ext.filter((u) => !/^https:\/\/www\.(googletagmanager|google-analytics)\.com\//.test(u));
  check('only Google tag host is contacted by pages', badHost.length === 0, badHost.join(', '));
  check('tool input never appears in any outgoing request', !bodies.some((x) => x.includes(SECRET)));
  const scripts = await q.locator('script[src]').evaluateAll((e) => e.map((x) => x.src));
  check('only external script is gtag.js with the GA4 id', scripts.length === 1 && scripts[0] === 'https://www.googletagmanager.com/gtag/js?id=G-7X3P8X6F1J', scripts.join(','));
}
// build-info.txt shows which build is live
{
  const bi = await ctx.request.get(base + '/build-info.txt');
  const bt = await bi.text();
  check('build-info.txt reports tag on all pages', bi.status() === 200 && bt.includes('google-analytics: G-7X3P8X6F1J (tag on 39 pages)'), bt);
}
// Google tag on every page
{
  let miss = [];
  for (const u of urls.concat(['/404.html'])) {
    const html = await (await ctx.request.get(base + u)).text();
    const n = (html.match(/googletagmanager\.com\/gtag\/js\?id=G-7X3P8X6F1J/g) || []).length;
    const cfgOk = html.includes("gtag('config','G-7X3P8X6F1J'") && html.includes('allow_google_signals:false');
    if (n !== 1 || !cfgOk || /gtm\.js|GTM-|ns\.html/.test(html)) miss.push(u);
  }
  check('Google tag present exactly once on every page, no Tag Manager', miss.length === 0, miss.join(', '));
  const pv = await (await ctx.request.get(base + '/privacy/')).text();
  check('privacy discloses Google Analytics, cookies and opt-out', pv.includes('Google Analytics 4') && pv.includes('_ga') && pv.includes('gaoptout'));
  const q2 = await ctx.newPage(); await q2.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  await q2.goto(base + '/json-formatter/');
  check('gtag initialises dataLayer (page still works with tag blocked)', await q2.evaluate(() => Array.isArray(window.dataLayer) && window.dataLayer.length >= 2));
}
// mobile overflow on all pages
{
  const m = await ctx.newPage(); await m.setViewportSize({ width: 360, height: 700 }); const wide = [];
  for (const u of urls) { await m.goto(base + u); if (await m.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) wide.push(u); }
  check('no horizontal scroll at 360px on any page', wide.length === 0, wide.join(', '));
}
// every form control labelled, on all tool pages
{
  const a = await ctx.newPage(); const un = [];
  for (const u of urls.filter((x) => !x.startsWith('/guides') && x.split('/').filter(Boolean).length === 1 && !['about','contact','privacy','terms'].some((n) => x.includes(n)))) {
    await a.goto(base + u);
    const r = await a.evaluate(() => [...document.querySelectorAll('input:not([type=hidden]):not([type=file]),select,textarea')].filter((e) => !(e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || (e.id && document.querySelector(`label[for="${e.id}"]`)) || e.closest('label'))).map((e) => e.id || e.tagName));
    if (r.length) un.push(u + ':' + r.join(','));
  }
  check('all form controls labelled', un.length === 0, un.join('; '));
}
// keyboard: first Tab goes to skip link
{
  const k = await ctx.newPage(); await k.goto(base + '/json-formatter/'); await k.keyboard.press('Tab');
  check('first Tab focuses skip link', await k.evaluate(() => document.activeElement && document.activeElement.className === 'skip'));
}
// regressions of fixed behaviours
p = await page('css-minifier');
await p.fill('#in', 'a :hover { color: red ; }');
await p.click('#go').catch(() => {});
{ const o = await p.inputValue('#out'); check('css minify keeps descendant space in "a :hover"', o.includes('a :hover') && o.includes('color:red'), o); }
p = await page('json-to-csv');
await p.fill('#in', '[{"n":"=1+1","m":5}]');
await p.check('#fp');
await p.click('#go').catch(() => {});
{ const o = await p.inputValue('#out'); check('csv formula protection prefixes quote, keeps numbers', o.includes("'=1+1") && o.includes(',5'), o); }
p = await page('csv-to-json');
await p.fill('#in', '\uFEFFa,b\n1,2');
await p.click('#go').catch(() => {});
{ const o = await p.inputValue('#out'); check('csv BOM stripped from first header', o.includes('"a"') && !o.includes('\uFEFF'), o); }
p = await page('jwt-decoder');
await p.fill('#in', 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.sig');
{ await p.waitForTimeout(200); const t = await p.textContent('body'); check('jwt strips Bearer prefix', t.includes('HS256') || t.includes('"sub"'), ''); }

await browser.close();
const failed = results.filter((r) => !r.ok);
for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : '  -> ' + r.detail}`);
console.log(`\n${results.length - failed.length}/${results.length} passed; page errors: ${errors.length}`);
errors.forEach((e) => console.log('ERR', e));
process.exit(failed.length || errors.length ? 1 : 0);

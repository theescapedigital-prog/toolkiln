// Zero-dependency static site generator. Run: node build.mjs  -> writes ./dist
import { readdir, mkdir, rm, writeFile, copyFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import cfg from './config.mjs';
import extras from './src/extras.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const dist = path.join(root, 'dist');
const B = cfg.basePath;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const year = new Date().getFullYear();

const tools = [];
for (const f of (await readdir(path.join(root, 'src/tools'))).sort()) {
  if (!f.endsWith('.mjs')) continue;
  const mod = await import(pathToFileURL(path.join(root, 'src/tools', f)).href);
  tools.push(mod.default);
}
const guides = [];
for (const f of (await readdir(path.join(root, 'src/guides'))).sort()) {
  if (!f.endsWith('.mjs')) continue;
  const mod = await import(pathToFileURL(path.join(root, 'src/guides', f)).href);
  guides.push(mod.default);
}
const toolBySlug = Object.fromEntries(tools.map((t) => [t.slug, t]));
const categories = ['Developer', 'Website and SEO', 'Text and security'];


function renderExtra(x) {
  if (!x) return '';
  let h = '';
  if (x.howto) h += `<h2>How to use it</h2>\n<ol>${x.howto.map((s) => `<li>${s}</li>`).join('')}</ol>`;
  if (x.examples) h += `\n<h2>Examples</h2>\n${x.examples.map(([t, c]) => `<p><strong>${esc(t)}</strong></p><pre class="res">${esc(c)}</pre>`).join('\n')}`;
  if (x.mistakes) h += `\n<h2>Common mistakes</h2>\n<ul>${x.mistakes.map((s) => `<li>${s}</li>`).join('')}</ul>`;
  return h;
}

function adScript() {
  return cfg.adsenseClient
    ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(cfg.adsenseClient)}" crossorigin="anonymous"></script>`
    : '';
}

function layout({ title, description, canonicalPath, body, jsonld = [], noindex = false }) {
  const url = cfg.siteUrl + canonicalPath;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(url)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
${cfg.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(cfg.googleSiteVerification)}">` : ''}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:site_name" content="${esc(cfg.siteName)}">
<meta name="twitter:card" content="summary">
<link rel="stylesheet" href="${B}/style.css">
<script src="${B}/common.js"></script>
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
${adScript()}
</head>
<body>
<header class="site"><div class="wrap">
<a class="brand" href="${B}/">${esc(cfg.siteName)}</a>
<nav><a href="${B}/">All tools</a><a href="${B}/guides/">Guides</a><a href="${B}/about/">About</a><a href="${B}/privacy/">Privacy</a></nav>
</div></header>
<main><div class="wrap">
${body}
</div></main>
<footer class="site"><div class="wrap">
<a href="${B}/about/">About</a><a href="${B}/privacy/">Privacy policy</a><a href="${B}/contact/">Contact</a>
<div>&copy; ${year} ${esc(cfg.siteName)}. All tools run in your browser. Nothing you enter is uploaded.</div>
</div></footer>
</body>
</html>`;
}

async function write(rel, content) {
  const p = path.join(dist, rel);
  await mkdir(path.dirname(p), { recursive: true });
  await writeFile(p, content);
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await copyFile(path.join(root, 'src/static/style.css'), path.join(dist, 'style.css'));
await copyFile(path.join(root, 'src/static/common.js'), path.join(dist, 'common.js'));

// Tool pages
for (const t of tools) {
  const related = tools.filter((x) => x.slug !== t.slug && x.category === t.category).slice(0, 5);
  const more = related.length < 4 ? tools.filter((x) => x.slug !== t.slug && !related.includes(x)).slice(0, 4 - related.length) : [];
  const body = `
<h1>${esc(t.h1)}</h1>
<p class="lead">${esc(t.intro)}</p>
<section class="tool" aria-label="${esc(t.name)}">
${t.html}
</section>
<section class="about">
<h2>About this tool</h2>
${t.about.map((p) => `<p>${p}</p>`).join('\n')}
${renderExtra(extras[t.slug])}
<h2>Frequently asked questions</h2>
${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('\n')}
<h2>Related tools</h2>
<p class="related">${related.concat(more).map((x) => `<a href="${B}/${x.slug}/">${esc(x.name)}</a>`).join(' ')}</p>
${guides.filter((g) => g.tools.includes(t.slug)).length ? `<h2>Guides</h2>\n<p class="related">${guides.filter((g) => g.tools.includes(t.slug)).map((g) => `<a href="${B}/guides/${g.slug}/">${esc(g.h1)}</a>`).join(' ')}</p>` : ''}
</section>
<script>
${t.js}
</script>`;
  const jsonld = [
    {
      '@context': 'https://schema.org', '@type': 'WebApplication', name: t.name, description: t.description,
      url: `${cfg.siteUrl}/${t.slug}/`, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })),
    },
  ];
  await write(`${t.slug}/index.html`, layout({ title: t.title, description: t.description, canonicalPath: `/${t.slug}/`, body, jsonld }));
}


// Guide pages
for (const g of guides) {
  const body = `
<p class="lead" style="margin-bottom:4px"><a href="${B}/guides/">Guides</a></p>
<h1>${esc(g.h1)}</h1>
<p class="lead">${esc(g.intro)}</p>
<article class="about">
${g.sections.map(([h, html]) => `<h2>${esc(h)}</h2>\n${html}`).join('\n')}
<h2>Try the tools</h2>
<p class="related">${g.tools.map((s) => toolBySlug[s]).filter(Boolean).map((x) => `<a href="${B}/${x.slug}/">${esc(x.name)}</a>`).join(' ')}</p>
</article>`;
  const jsonld = [{ '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.description, url: `${cfg.siteUrl}/guides/${g.slug}/`, author: { '@type': 'Organization', name: cfg.siteName } }];
  await write(`guides/${g.slug}/index.html`, layout({ title: g.title, description: g.description, canonicalPath: `/guides/${g.slug}/`, body, jsonld }));
}
await write('guides/index.html', layout({
  title: `Guides | ${cfg.siteName}`, description: 'Short, practical guides for developers and website owners.', canonicalPath: '/guides/',
  body: `<h1>Guides</h1><p class="lead">Short, practical explanations that go with the tools.</p><div class="grid">${guides.map((g) => `<a class="card" href="${B}/guides/${g.slug}/"><strong>${esc(g.h1)}</strong><span>${esc(g.description.split('.')[0])}.</span></a>`).join('')}</div>`,
}));

// Home
const home = `
<h1>${esc(cfg.siteName)}: free tools for developers and website owners</h1>
<p class="lead">${esc(cfg.tagline)}. No sign-up, no uploads, no tracking of what you type.</p>
${categories.map((c) => `<h2 class="cat">${esc(c)}</h2><div class="grid">${tools.filter((t) => t.category === c).map((t) => `<a class="card" href="${B}/${t.slug}/"><strong>${esc(t.name)}</strong><span>${esc(t.description.split('.')[0])}.</span></a>`).join('')}</div>`).join('\n')}
<h2 class="cat">Guides</h2><div class="grid">${guides.map((g) => `<a class="card" href="${B}/guides/${g.slug}/"><strong>${esc(g.h1)}</strong><span>${esc(g.description.split('.')[0])}.</span></a>`).join('')}</div>`;
await write('index.html', layout({
  title: `${cfg.siteName}: free online developer and website tools`, description: cfg.tagline + '. JSON formatter, Base64, JWT decoder, regex tester and more.',
  canonicalPath: '/', body: home,
  jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: cfg.siteName, url: cfg.siteUrl + '/' }],
}));

// Legal and info pages
const contactLine = cfg.contactEmail ? `Email: <a href="mailto:${esc(cfg.contactEmail)}">${esc(cfg.contactEmail)}</a>` : 'Set <code>contactEmail</code> in config.mjs so a contact address appears here before you publish.';
await write('about/index.html', layout({
  title: `About ${cfg.siteName}`, description: `About ${cfg.siteName}, a set of free browser-based tools.`, canonicalPath: '/about/',
  body: `<h1>About ${esc(cfg.siteName)}</h1>
<p>${esc(cfg.siteName)} is a collection of small, free tools for developers and website owners. Each tool does one job and runs entirely in your browser, so the text, files and keys you paste never leave your device.</p>
<p>The site is maintained by ${esc(cfg.ownerName)}. It is supported by advertising where shown. Tools are provided as is, so check important results before relying on them.</p>
<p>${contactLine}</p>`,
}));
await write('contact/index.html', layout({
  title: `Contact ${cfg.siteName}`, description: `How to contact ${cfg.siteName}.`, canonicalPath: '/contact/',
  body: `<h1>Contact</h1><p>Found a bug or want a tool added? ${contactLine}</p>`,
}));
const adPara = cfg.adsenseClient
  ? `<p>This site shows ads served by Google AdSense. Google and its partners may use cookies to show ads based on prior visits to this and other sites. You can manage ad personalisation at <a href="https://adssettings.google.com">adssettings.google.com</a> and learn how Google uses data at <a href="https://policies.google.com/technologies/partner-sites">policies.google.com/technologies/partner-sites</a>. Where required by law, a consent choice is shown before personalised ads.</p>`
  : `<p>This site does not currently show ads. If ads are added, this page will be updated to describe the cookies used.</p>`;
await write('privacy/index.html', layout({
  title: `Privacy policy | ${cfg.siteName}`, description: `Privacy policy for ${cfg.siteName}.`, canonicalPath: '/privacy/',
  body: `<h1>Privacy policy</h1>
<p>Last updated: ${new Date().toISOString().slice(0, 10)}.</p>
<h2>What you enter into the tools</h2>
<p>All tools run in your browser using JavaScript. The text, files and keys you enter are processed on your device and are not sent to our servers.</p>
<h2>Information we collect</h2>
<p>We do not ask you to create an account and we do not store personal information about you. Our hosting provider may keep standard server logs (such as IP address and requested page) for security and operations.</p>
<h2>Advertising and cookies</h2>
${adPara}
<h2>Third-party links</h2>
<p>Pages may link to other sites. We are not responsible for their content or privacy practices.</p>
<h2>Changes and contact</h2>
<p>We may update this policy and will change the date above when we do. ${contactLine}</p>`,
}));
await write('404.html', layout({
  title: `Page not found | ${cfg.siteName}`, description: 'Page not found.', canonicalPath: '/404.html', noindex: true,
  body: `<h1>Page not found</h1><p><a href="${B}/">See all tools</a></p>`,
}));

// sitemap and robots
const urls = ['/', '/guides/', ...guides.map((g) => `/guides/${g.slug}/`), ...tools.map((t) => `/${t.slug}/`), '/about/', '/privacy/', '/contact/'];
await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${esc(cfg.siteUrl + u)}</loc></url>`).join('\n')}\n</urlset>\n`);
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${cfg.siteUrl}/sitemap.xml\n`);
if (cfg.adsenseClient) await write('ads.txt', `google.com, ${cfg.adsenseClient.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`);

console.log(`Built ${tools.length} tools and ${guides.length} guides -> dist/ (${urls.length + 1} pages)`);

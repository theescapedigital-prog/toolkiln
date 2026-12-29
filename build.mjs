// Zero-dependency static site generator. Run: node build.mjs  -> writes ./dist
import { readdir, readFile, mkdir, rm, writeFile, copyFile, access } from 'node:fs/promises';
import { GA_MEASUREMENT_ID } from './src/analytics.mjs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import cfg from './config.mjs';
import extras from './src/extras.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const dist = path.join(root, 'dist');
const B = cfg.basePath || '';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const year = new Date().getFullYear();
const POLICY_UPDATED = '2026-12-29'; // bump when privacy or terms text changes
const exists = (p) => access(p).then(() => true, () => false);

async function loadDir(dir) {
  const out = [];
  for (const f of (await readdir(path.join(root, dir))).sort()) {
    if (!f.endsWith('.mjs')) continue;
    out.push((await import(pathToFileURL(path.join(root, dir, f)).href)).default);
  }
  return out;
}
const tools = await loadDir('src/tools');
const guides = await loadDir('src/guides');
const toolBySlug = Object.fromEntries(tools.map((t) => [t.slug, t]));
const categories = ['Developer', 'Website and SEO', 'Text and security'];
const popular = ['json-formatter', 'jwt-decoder', 'base64-encode-decode', 'regex-tester', 'url-encode-decode', 'password-generator'];

// Inline the small shared CSS and JS into every page: no extra requests, nothing blocks rendering.
const css = (await readFile(path.join(root, 'src/static/style.css'), 'utf8'))
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,>])\s*/g, '$1').replace(/;}/g, '}').trim();
const commonJs = (await readFile(path.join(root, 'src/static/common.js'), 'utf8')).trim();
const hasOg = await exists(path.join(root, 'src/static/og.png'));
const favicon = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='#0f6b5b'/><path d='M9 10h14v3h-5.5v10h-3V13H9z' fill='#fff'/></svg>");

function renderExtra(x) {
  if (!x) return '';
  let h = '';
  if (x.howto) h += `<h2>How to use it</h2>\n<ol>${x.howto.map((s) => `<li>${s}</li>`).join('')}</ol>`;
  if (x.examples) h += `\n<h2>Examples</h2>\n${x.examples.map(([t, c]) => `<p><strong>${esc(t)}</strong></p><pre class="res">${esc(c)}</pre>`).join('\n')}`;
  if (x.mistakes) h += `\n<h2>Common mistakes</h2>\n<ul>${x.mistakes.map((s) => `<li>${s}</li>`).join('')}</ul>`;
  return h;
}

const GA_ID = /^G-[A-Z0-9]{6,}$/.test(GA_MEASUREMENT_ID || '') ? GA_MEASUREMENT_ID : '';
if (GA_MEASUREMENT_ID && !GA_ID) throw new Error('GA_MEASUREMENT_ID in src/analytics.mjs is not a valid G-XXXXXXXX id');
// Google tag (gtag.js) for GA4. Page views only; Google signals and ad personalisation are switched off.
function gaScript() {
  return GA_ID
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>\n<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}',{allow_google_signals:false,allow_ad_personalization_signals:false});</script>`
    : '';
}

function adScript() {
  return cfg.adsenseClient
    ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(cfg.adsenseClient)}" crossorigin="anonymous"></script>`
    : '';
}

// Breadcrumbs: visible trail plus BreadcrumbList data. items = [[name, path], ...] ending with the current page.
function crumbs(items) {
  const all = [['Home', '/'], ...items];
  const html = `<nav class="crumbs" aria-label="Breadcrumb"><ol>${all.map(([n, p], i) => (i === all.length - 1
    ? `<li><span aria-current="page">${esc(n)}</span></li>`
    : `<li><a href="${B}${p}">${esc(n)}</a></li>`)).join('')}</ol></nav>`;
  const data = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: all.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: cfg.siteUrl + p })),
  };
  return { html, data };
}

function layout({ title, description, canonicalPath, body, jsonld = [], noindex = false }) {
  const url = cfg.siteUrl + canonicalPath;
  const popularLinks = popular.map((s) => toolBySlug[s]).filter(Boolean).map((t) => `<li><a href="${B}/${t.slug}/">${esc(t.name)}</a></li>`).join('');
  const guideLinks = guides.slice(0, 6).map((g) => `<li><a href="${B}/guides/${g.slug}/">${esc(g.h1.replace(/:.*$/, '').replace(/\?.*$/, '?'))}</a></li>`).join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(url)}">`}
${cfg.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(cfg.googleSiteVerification)}">` : ''}
<meta name="theme-color" content="#0f6b5b">
<link rel="icon" href="${favicon}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:site_name" content="${esc(cfg.siteName)}">
${hasOg ? `<meta property="og:image" content="${esc(cfg.siteUrl)}/og.png">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="${esc(cfg.siteName)}: free browser-based developer and website tools">` : ''}
<meta name="twitter:card" content="${hasOg ? 'summary_large_image' : 'summary'}">
<style>${css}</style>
<script>${commonJs}</script>
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
${gaScript()}
${adScript()}
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>
<header class="site"><div class="wrap">
<a class="brand" href="${B}/">${esc(cfg.siteName)}</a>
<nav aria-label="Main"><a href="${B}/">All tools</a><a href="${B}/guides/">Guides</a><a href="${B}/about/">About</a><a href="${B}/privacy/">Privacy</a></nav>
</div></header>
<main id="main"><div class="wrap">
${body}
</div></main>
<footer class="site"><div class="wrap">
<div class="fgrid">
<div><strong>Popular tools</strong><ul>${popularLinks}</ul></div>
<div><strong>Guides</strong><ul>${guideLinks}</ul></div>
<div><strong>${esc(cfg.siteName)}</strong><ul><li><a href="${B}/about/">About</a></li><li><a href="${B}/contact/">Contact</a></li><li><a href="${B}/privacy/">Privacy policy</a></li><li><a href="${B}/terms/">Terms of use</a></li></ul></div>
</div>
<p>&copy; ${year} ${esc(cfg.siteName)}. All tools run in your browser. Nothing you enter is uploaded.${GA_ID ? ' Anonymous visit statistics use Google Analytics.' : ''}${cfg.adsenseClient ? ' Advertising helps keep these tools free.' : ''}</p>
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
// Kept for older cached pages; current pages inline both files.
await copyFile(path.join(root, 'src/static/style.css'), path.join(dist, 'style.css'));
await copyFile(path.join(root, 'src/static/common.js'), path.join(dist, 'common.js'));
if (hasOg) await copyFile(path.join(root, 'src/static/og.png'), path.join(dist, 'og.png'));

// Tool pages
for (const t of tools) {
  const related = tools.filter((x) => x.slug !== t.slug && x.category === t.category).slice(0, 5);
  const more = related.length < 4 ? tools.filter((x) => x.slug !== t.slug && !related.includes(x)).slice(0, 4 - related.length) : [];
  const myGuides = guides.filter((g) => g.tools.includes(t.slug));
  const bc = crumbs([[t.name, `/${t.slug}/`]]);
  const body = `
${bc.html}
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
${myGuides.length ? `<h2>Guides</h2>\n<p class="related">${myGuides.map((g) => `<a href="${B}/guides/${g.slug}/">${esc(g.h1)}</a>`).join(' ')}</p>` : ''}
</section>
<script>
${t.js}
</script>`;
  await write(`${t.slug}/index.html`, layout({ title: t.title, description: t.description, canonicalPath: `/${t.slug}/`, body, jsonld: [bc.data] }));
}

// Guide pages
const fmtDate = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
for (const g of guides) {
  const bc = crumbs([['Guides', '/guides/'], [g.h1.length > 40 ? g.h1.slice(0, 37).replace(/\s+\S*$/, '') + '...' : g.h1, `/guides/${g.slug}/`]]);
  const relatedGuides = guides.filter((x) => x.slug !== g.slug && x.tools.some((s) => g.tools.includes(s))).slice(0, 3);
  const body = `
${bc.html}
<h1>${esc(g.h1)}</h1>
<p class="lead">${esc(g.intro)}</p>
<p class="updated">Last reviewed: ${fmtDate(g.updated)}</p>
<article class="about">
${g.sections.map(([h, html]) => `<h2>${esc(h)}</h2>\n${html}`).join('\n')}
<h2>Try the tools</h2>
<p class="related">${g.tools.map((s) => toolBySlug[s]).filter(Boolean).map((x) => `<a href="${B}/${x.slug}/">${esc(x.name)}</a>`).join(' ')}</p>
${relatedGuides.length ? `<h2>Related guides</h2>\n<p class="related">${relatedGuides.map((x) => `<a href="${B}/guides/${x.slug}/">${esc(x.h1)}</a>`).join(' ')}</p>` : ''}
</article>`;
  const article = {
    '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.description,
    mainEntityOfPage: `${cfg.siteUrl}/guides/${g.slug}/`, datePublished: g.published, dateModified: g.updated,
    author: { '@type': 'Organization', name: cfg.siteName }, publisher: { '@type': 'Organization', name: cfg.siteName },
  };
  await write(`guides/${g.slug}/index.html`, layout({ title: g.title, description: g.description, canonicalPath: `/guides/${g.slug}/`, body, jsonld: [article, bc.data] }));
}
{
  const bc = crumbs([['Guides', '/guides/']]);
  await write('guides/index.html', layout({
    title: `Developer and Website Guides | ${cfg.siteName}`,
    description: 'Short, practical guides that explain JSON, Base64, JWTs, robots.txt, UTM links and timestamps, with links to the matching free tools.',
    canonicalPath: '/guides/',
    body: `${bc.html}<h1>Guides</h1>
<p class="lead">Short, practical explanations of the formats and files developers and website owners work with every day. Each guide links to the free tool that does the job in your browser.</p>
<div class="grid">${guides.map((g) => `<a class="card" href="${B}/guides/${g.slug}/"><strong>${esc(g.h1)}</strong><span>${esc(g.description)}</span></a>`).join('')}</div>
<h2>Looking for a tool?</h2>
<p>Browse all ${tools.length} tools on the <a href="${B}/">home page</a>, grouped by category.</p>`,
    jsonld: [bc.data],
  }));
}

// Home
const home = `
<h1>${esc(cfg.siteName)}: free tools for developers and website owners</h1>
<p class="lead">${esc(cfg.tagline)}. No sign-up, no uploads, and nothing you type leaves your device.</p>
<p>Pick a tool below. Each one does a single job, such as formatting JSON, decoding a token, testing a regular expression or building a tracked link, and shows examples, common mistakes and answers to the questions people usually have. The <a href="${B}/guides/">guides</a> explain the ideas behind the tools in plain language.</p>
${categories.map((c) => `<h2 class="cat">${esc(c)}</h2><div class="grid">${tools.filter((t) => t.category === c).map((t) => `<a class="card" href="${B}/${t.slug}/"><strong>${esc(t.name)}</strong><span>${esc(t.description.split('.')[0])}.</span></a>`).join('')}</div>`).join('\n')}
<h2 class="cat">Guides</h2><div class="grid">${guides.map((g) => `<a class="card" href="${B}/guides/${g.slug}/"><strong>${esc(g.h1)}</strong><span>${esc(g.description.split('.')[0])}.</span></a>`).join('')}</div>
<h2 class="cat">How your data is handled</h2>
<p>The tools are small programs that run inside your browser. Text, files and keys are processed on your own device and are not sent to a server. You can check this yourself: open your browser's developer tools, look at the Network tab, and use any tool. Read more on the <a href="${B}/privacy/">privacy page</a>.</p>`;
await write('index.html', layout({
  title: `${cfg.siteName}: free online developer and website tools`,
  description: `${cfg.tagline}. JSON formatter, Base64, JWT decoder, regex tester, UTM builder and more. No sign-up, nothing uploaded.`,
  canonicalPath: '/', body: home,
  jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: cfg.siteName, url: cfg.siteUrl + '/' }],
}));

// Trust and legal pages
const contactLine = cfg.contactEmail ? `Email: <a href="mailto:${esc(cfg.contactEmail)}">${esc(cfg.contactEmail)}</a>` : 'Set <code>contactEmail</code> in config.mjs so a contact address appears here before you publish.';
const owner = esc(cfg.ownerName);
const fundingPara = cfg.adsenseClient
  ? `${esc(cfg.siteName)} is free to use and is supported by advertising served by Google AdSense. Ads are separate from the tools and do not change the results they give.`
  : `${esc(cfg.siteName)} is free to use. It may be supported by advertising in the future. If ads are added, this page and the privacy policy will be updated first.`;
{
  const bc = crumbs([['About', '/about/']]);
  await write('about/index.html', layout({
    title: `About ${cfg.siteName}: free browser-based tools`,
    description: `Who runs ${cfg.siteName}, how its free browser-based tools work, how your data is handled and how to report a mistake.`,
    canonicalPath: '/about/', jsonld: [bc.data],
    body: `${bc.html}<h1>About ${esc(cfg.siteName)}</h1>
<h2>What it is</h2>
<p>${esc(cfg.siteName)} is a collection of ${tools.length} small tools and ${guides.length} guides for developers, bloggers and website owners. Each tool does one job: formatting JSON, decoding a token, building a tracked link, checking a hash, and similar everyday tasks.</p>
<h2>How the tools work</h2>
<p>Each tool is a web page that contains the code needed to do its job. When you paste text or choose a file, your browser does the work on your device. Nothing you enter is sent to our servers. To check, open your browser's developer tools, switch to the Network tab and use a tool: you will not see your input being sent anywhere.${GA_ID ? ' The only requests you will see are standard page-view measurements from Google Analytics, which never include what you type into a tool.' : ''}</p>
<h2>Who runs it</h2>
<p>${esc(cfg.siteName)} is run by ${owner}. Questions, corrections and suggestions are welcome through the <a href="${B}/contact/">contact page</a>.</p>
<h2>Accuracy and corrections</h2>
<p>The tools use standard features built into modern browsers. Guides show the date they were last reviewed. The tools are helpful for everyday work, but they are not a substitute for a security review or professional advice. If you find a mistake in a tool or an explanation, please report it and it will be checked and fixed.</p>
<h2>How the site is funded</h2>
<p>${fundingPara}</p>
<h2>Related pages</h2>
<p class="related"><a href="${B}/privacy/">Privacy policy</a> <a href="${B}/terms/">Terms of use</a> <a href="${B}/contact/">Contact</a></p>`,
  }));
  const bc2 = crumbs([['Contact', '/contact/']]);
  await write('contact/index.html', layout({
    title: `Contact ${cfg.siteName}: report a bug or suggest a tool`,
    description: `Contact ${cfg.siteName} to report a bug, suggest a new tool, point out an error in a guide or ask a question about the site.`,
    canonicalPath: '/contact/', jsonld: [bc2.data],
    body: `${bc2.html}<h1>Contact</h1>
<p>${contactLine}</p>
<h2>What to include</h2>
<ul><li>The name of the tool or guide.</li><li>What you expected and what happened instead.</li><li>Your browser and device (for example Chrome on Android).</li><li>A short example of the input that causes the problem.</li></ul>
<p>Please do not send passwords, API keys, tokens or other confidential data. They are never needed to fix a problem. Please allow several days for a reply.</p>
<h2>Other pages</h2>
<p class="related"><a href="${B}/about/">About</a> <a href="${B}/privacy/">Privacy policy</a> <a href="${B}/terms/">Terms of use</a></p>`,
  }));
}
const adPrivacy = cfg.adsenseClient
  ? `<p>This site shows ads served by Google AdSense. Google and its partners may use cookies and similar technologies to show ads, including ads based on your previous visits to this and other websites, and to measure how ads perform. You can manage ad personalisation at <a href="https://adssettings.google.com">adssettings.google.com</a>, and read how Google uses information from sites that use its services at <a href="https://policies.google.com/technologies/partner-sites">policies.google.com/technologies/partner-sites</a>. Where the law requires it, a consent choice is shown before personalised ads or non-essential cookies are used.</p>`
  : `<p>This site does not currently show ads or set advertising cookies. If ads are added, this section will be updated before they appear.</p>`;
const cookiePara = GA_ID
  ? `<p>${esc(cfg.siteName)} does not store your tool input in cookies or local storage. Google Analytics sets cookies (named like <code>_ga</code> and <code>_ga_</code> followed by an identifier) to tell visits and visitors apart. They are used only for the statistics described above.${cfg.adsenseClient ? ' Advertising partners such as Google may also set cookies, as described under Advertising below.' : ''} You can block or delete cookies in your browser settings, or use Google's opt-out add-on described in the next section.</p>`
  : cfg.adsenseClient
    ? `<p>${esc(cfg.siteName)} itself does not set cookies and does not store data in your browser's local storage. Advertising partners such as Google may set cookies, as described under Advertising below.</p>`
    : `<p>${esc(cfg.siteName)} does not set cookies and does not store data in your browser's local storage.</p>`;
{
  const bc = crumbs([['Privacy policy', '/privacy/']]);
  await write('privacy/index.html', layout({
    title: `Privacy Policy | ${cfg.siteName}`,
    description: `How ${cfg.siteName} handles your data: tools run in your browser, no accounts, what hosting logs, Google Analytics and advertising may collect, and how to contact us.`,
    canonicalPath: '/privacy/', jsonld: [bc.data],
    body: `${bc.html}<h1>Privacy policy</h1>
<p>Last updated: ${fmtDate(POLICY_UPDATED)}.</p>
<h2>Summary</h2>
<p>The tools run in your browser. We do not ask for an account, and we do not receive the text, files or keys you enter into a tool.${GA_ID ? ' We do use Google Analytics to count visits to our pages.' : ''}</p>
<h2>What you enter into the tools</h2>
<p>All tools run using JavaScript in your browser. Input is processed on your device and is not sent to our servers or stored by us. When you close or reload the page, it is gone.</p>
<h2>Information collected automatically</h2>
<p>Our hosting provider (Cloudflare) delivers the pages and may process technical information such as your IP address, browser type and the page requested, for example in server logs, to operate and secure the service. ${GA_ID ? `We use Google Analytics 4, a web analytics service from Google, to count visits and understand which pages are useful. When you load a page, Google Analytics receives information such as the page address and title, the referring page, the approximate location derived from your IP address, your browser, device and operating system, language and screen size, and a randomly generated identifier stored in a cookie. Google Analytics does not receive what you type into a tool, files you choose or the results. We have switched off Google signals and ad personalisation features for this property. Google processes this data under its own terms; see <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>. To opt out, you can install the <a href="https://tools.google.com/dlpage/gaoptout">Google Analytics opt-out browser add-on</a> or block analytics scripts in your browser.` : 'We do not run our own analytics or tracking scripts.'} We also use Google Search Console, which reports aggregated search information about the site, such as which searches lead to it. It does not identify individual visitors to us.</p>
<h2>Cookies and local storage</h2>
${cookiePara}
<h2>Advertising</h2>
${adPrivacy}
<h2>Children</h2>
<p>${esc(cfg.siteName)} is a general-purpose developer and website tool site. It is not directed at children under 13 and we do not knowingly collect personal information from children.</p>
<h2>Your choices and rights</h2>
<p>Because we do not collect personal information through the tools, there is usually nothing to delete or export. If you have a question or a request about your data, contact us and we will respond as the law requires. You can also block or delete cookies in your browser settings.</p>
<h2>Links to other sites</h2>
<p>Pages may link to other websites. We are not responsible for their content or privacy practices.</p>
<h2>Changes to this policy</h2>
<p>We may update this policy and will change the date above when we do.</p>
<h2>Contact</h2>
<p>${contactLine}</p>`,
  }));
  const bc2 = crumbs([['Terms of use', '/terms/']]);
  await write('terms/index.html', layout({
    title: `Terms of Use | ${cfg.siteName}`,
    description: `Terms for using ${cfg.siteName}: the tools are provided as is, how you may use the site, and the limits of what the tools and guides can promise.`,
    canonicalPath: '/terms/', jsonld: [bc2.data],
    body: `${bc2.html}<h1>Terms of use</h1>
<p>Last updated: ${fmtDate(POLICY_UPDATED)}.</p>
<p>By using ${esc(cfg.siteName)} you agree to these terms. If you do not agree, please do not use the site.</p>
<h2>Use of the tools</h2>
<p>The tools and guides are provided free of charge for general information and everyday tasks. You may use them for personal and commercial work. Please do not use the site in a way that harms it or other users, for example by trying to disrupt it or by scraping it at a rate that affects other visitors.</p>
<h2>No warranty</h2>
<p>The tools and guides are provided "as is" without warranties of any kind. We take care to make them accurate, but we do not guarantee that results are correct, complete or suitable for your purpose. Check important results before you rely on them, and do not treat the site as professional, legal, financial or security advice.</p>
<h2>Limitation of liability</h2>
<p>To the extent permitted by law, ${esc(cfg.siteName)} and its operator are not liable for any loss or damage arising from the use of, or inability to use, the site or its results.</p>
<h2>Your content</h2>
<p>Anything you enter into a tool stays on your device. We do not receive it, so we have no rights in it and no responsibility for it.</p>
<h2>Our content</h2>
<p>The text, design and code of this site belong to its operator. You may link to any page. Please do not copy the site's content in bulk without permission.</p>
<h2>Links and advertising</h2>
<p>Pages may link to third-party sites and may display advertising. We do not control third-party content and are not responsible for it.</p>
<h2>Changes</h2>
<p>We may change the site or these terms at any time. The date above shows when the terms were last updated.</p>
<h2>Contact</h2>
<p>${contactLine}</p>`,
  }));
}
await write('404.html', layout({
  title: `Page not found | ${cfg.siteName}`, description: 'The page you were looking for was not found. Browse the free developer and website tools and guides instead.', canonicalPath: '/404.html', noindex: true,
  body: `<h1>Page not found</h1><p>That page does not exist or has moved. Try the <a href="${B}/">list of all tools</a> or the <a href="${B}/guides/">guides</a>.</p>`,
}));

// sitemap, robots, headers
const urls = ['/', '/guides/', ...guides.map((g) => `/guides/${g.slug}/`), ...tools.map((t) => `/${t.slug}/`), '/about/', '/contact/', '/privacy/', '/terms/'];
await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${esc(cfg.siteUrl + u)}</loc></url>`).join('\n')}\n</urlset>\n`);
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${cfg.siteUrl}/sitemap.xml\n`);
// Basic security headers (no CSP, so AdSense can be added later without breaking). Safe to delete this file if ever needed.
await write('_headers', `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n`);
if (cfg.adsenseClient) await write('ads.txt', `google.com, ${cfg.adsenseClient.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`);

// Self-check: the Google tag must appear exactly once on every HTML page (or on none when analytics is off).
{
  const htmlFiles = [];
  const walk = async (d) => { for (const e of await readdir(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) await walk(f); else if (f.endsWith('.html')) htmlFiles.push(f); } };
  await walk(dist);
  const wrong = [];
  for (const f of htmlFiles) {
    const n = ((await readFile(f, 'utf8')).match(/googletagmanager\.com\/gtag\/js/g) || []).length;
    if (n !== (GA_ID ? 1 : 0)) wrong.push(`${path.relative(dist, f)} (${n})`);
  }
  if (wrong.length) throw new Error('Google tag check failed on: ' + wrong.join(', '));
  // Small public file so you can confirm which build is live: open /build-info.txt on your site.
  await write('build-info.txt', `${cfg.siteName} build\nbuilt: ${new Date().toISOString()}\npages: ${htmlFiles.length}\ntools: ${tools.length}\nguides: ${guides.length}\ngoogle-analytics: ${GA_ID ? GA_ID + ' (tag on ' + htmlFiles.length + ' pages)' : 'off'}\n`);
  console.log(GA_ID ? `Google tag ${GA_ID} injected once on each of ${htmlFiles.length} pages` : 'Google tag: off');
}
console.log(`Built ${tools.length} tools and ${guides.length} guides -> dist/ (${urls.length + 1} pages)`);

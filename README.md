# Toolkiln (working name): free browser-only tools site

26 small developer, website and text tools plus 6 guides. Every tool runs in the visitor's browser, so there is no server, no database, no user data and no running cost. The site is plain static files.

## Before you publish (all free)

1. **Name:** "Toolkiln" is a working name. A web search and Justia US trademark listings showed no exact match (the earlier name Devnook was dropped because devnook.dev already exists). USPTO, IP India and domain availability could not be checked from the build environment, so check them yourself. Search it on the free USPTO trademark search, IP India's public trademark search, Google and a registrar's availability checker. Change `siteName` in `config.mjs` if needed.
2. **Edit `config.mjs`:** set `siteUrl`, `contactEmail` and `ownerName`. A real contact address and owner name help with ad approval and trust.
3. **Rebuild:** `node build.mjs` (needs Node 18 or newer, no packages to install). Output goes to `dist/`.

## Free hosting

- **Cloudflare Pages** (recommended): connect a GitHub repo, build command `node build.mjs`, output folder `dist`. You get a free `*.pages.dev` address with HTTPS. Keep `basePath` as `''`.
- **GitHub Pages:** publish the contents of `dist/`. For a project site at `username.github.io/repo`, set `basePath` to `'/repo'` and `siteUrl` to the full address.

A custom domain is optional and is the only thing here that costs money (a small yearly fee). You can start on the free address and add a domain later.

## After it is live

1. Add the site to **Google Search Console** (free) and submit `sitemap.xml`.
2. Add 2 to 3 new tools or guides every week. Each tool is one file in `src/tools/`; copy an existing one. Longer, original explanations rank better than thin pages, so expand the "About" text and FAQs on each tool.
3. Share genuinely useful tools on developer communities when each one is polished. Avoid spam.
4. Apply for **Google AdSense** only when the site has real content, a privacy page, an about page and some traffic. Then put your publisher id in `adsenseClient` and rebuild. The privacy page and `ads.txt` update automatically.

## Honest expectations

Public examples of similar sites show slow starts: one free-tools site earned about $87 from AdSense in a month at about 3.25K pageviews, and another founder reported about 3 years to reach $5k monthly revenue. Search traffic takes months to build and cannot be guaranteed. Treat this as a slow asset, not quick income.

## India: tax and payments (confirm with a CA)

- Income from this site is taxable income for you regardless of GST. Keep records from the first rupee.
- AdSense pays Indian publishers into an Indian bank account and asks for tax details in your account. Earnings from Google are payments from outside India, so they raise the same export-of-services and GST registration question discussed in the assessment doc. Have a CA confirm your position before payouts start.
- Aggregate turnover is counted across all your businesses under one PAN (Boopella, any Etsy income, this site).
- No tool here collects personal data, so privacy law duties are light. The privacy page already describes advertising cookies once AdSense is enabled; if you serve visitors in the EU or UK, add a consent banner (Google's free consent tool is one option).

## Tests and audit

- Static audit: `node build.mjs && node audit.mjs`. Checks titles and descriptions (unique, sensible length), canonical tags, one h1 per page, JSON-LD validity, labels on form controls, internal link integrity, sitemap vs pages, robots.txt and unsafe script patterns. It exits with an error if anything is wrong.
- Browser tests: serve `dist/` on port 8123 (`cd dist && python3 -m http.server 8123`) with Playwright installed, then `PW_ROOT=$(npm root -g) node test.mjs`. 124 checks cover every tool and guide, the shared pages, SEO structure of all pages, mobile layout at 360px, form labels, keyboard skip link and that no tool input ever leaves your browser, and the Google tag is on every page.

## Changelog (SEO, quality and trust audit)

- SEO: unique titles and descriptions, correct canonicals (none on the noindex 404), BreadcrumbList data and visible breadcrumbs on all inner pages, Article data on guides, "Related guides" and a footer with popular tools. Removed FAQPage and WebApplication markup that Google does not need for these pages. Sitemap now includes /terms/.
- Content: How-to, examples and common mistakes now exist for all 26 tools. Corrected inaccurate statements (regex flags, UTM wording). Guides show published and last-reviewed dates.
- UX and accessibility: skip link, labelled controls, button names, mobile fixes, reduced-motion support. An axe-core scan of all pages found no violations (it was run outside the project, and nothing was added to it).
- Trust: rewritten About, Contact and Privacy pages, new Terms page, no invented credentials, reviews or traffic claims. Ad text appears only once `adsenseClient` is set in config.mjs.
- Safety and privacy: two tools no longer use innerHTML. JSON to CSV can protect against spreadsheet formula injection. CSV to JSON strips a BOM, JWT decoder accepts "Bearer ", CSS minifier keeps `a :hover`.
- Performance: CSS and shared JS are inlined in each page (no render-blocking requests), inline favicon, a 1200x630 social preview image (og.png).
- `_headers`: adds nosniff, referrer and permissions headers on Cloudflare. It deliberately sets no Content-Security-Policy so AdSense can be added later. If a deploy ever complains about it, delete the file `_headers` generation in build.mjs, which is safe.

## Google Analytics 4

- The Google tag (gtag.js) for measurement ID G-7X3P8X6F1J is added to every page by build.mjs. The ID lives in `src/analytics.mjs`, not in config.mjs. Set it to '' to build without analytics.
- Only page views are measured. Google signals and ad personalisation are switched off. Tool input is never sent anywhere (a test checks this).
- The Privacy page describes Google Analytics, its cookies and the opt-out add-on, and the footer and home page text say so too. No Google Tag Manager is used.
- Check it works: after deploying, open your site in a normal browser window (not one with an ad blocker), then in Analytics open Reports, Realtime. Your visit should show within about a minute. Ad blockers and privacy browsers will hide some visitors, which is normal.
- Which build is live? Open `https://YOUR-SITE/build-info.txt`. It shows the build time and a line `google-analytics: G-7X3P8X6F1J (tag on 39 pages)`. If that file gives "not found", Cloudflare is still serving an older build: check that `build.mjs` in your GitHub repo contains the word `analytics.mjs`, and that Cloudflare, Deployments shows your latest commit.
- The build now stops with an error if any page lacks the tag or has it twice.
- Search Console (Performance: queries, pages, clicks, position; Pages: indexing; Sitemaps) remains the best view of search traffic.
- If you have visitors from the EU, UK or similar regions, the law there generally expects consent before analytics cookies. This site does not yet show a consent banner. Tell Claude if you want one added.

## Seeing your traffic (free, no tracking added)

- Google Search Console, Performance: shows queries, pages, clicks, impressions and average position. Check weekly. Pages, Indexing: shows which pages Google has indexed. Sitemaps: confirm the sitemap reads as Success. URL Inspection: paste a new page URL and click Request indexing.
- Cloudflare dashboard, your Worker, Metrics: request counts and errors, with no code on the site.
- Optional later: Cloudflare Web Analytics is free and privacy-friendly, but needs a snippet in the pages. If you add it, update the Privacy page too.

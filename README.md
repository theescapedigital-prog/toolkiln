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

## Tests

With the site served locally on port 8123 and Playwright installed: `PW_ROOT=$(npm root -g) node test.mjs`. 100 checks cover every tool and guide, the shared pages and mobile layout.

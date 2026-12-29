export default {
  published: '2026-12-25', updated: '2026-12-29',
  slug: 'robots-txt-guide', h1: 'How to write a robots.txt file (and mistakes to avoid)',
  title: 'How to Write a robots.txt File: Rules, Examples and Mistakes',
  description: 'A practical guide to robots.txt: where it goes, how Allow and Disallow work, how to add a sitemap, and mistakes that can hide your whole site.',
  intro: 'A robots.txt file tells crawlers which parts of your site they may visit. It is short, but a single wrong line can block your whole site.',
  tools: ['robots-txt-generator', 'meta-tag-generator', 'slug-generator'],
  sections: [
    ['Where it goes', '<p>The file must be named <code>robots.txt</code> and sit at the root of your domain, for example <code>https://example.com/robots.txt</code>. A copy in a subfolder is ignored. Each subdomain needs its own file.</p>'],
    ['The basic rules', '<pre class="res">User-agent: *\nDisallow: /admin/\nDisallow: /cart/\n\nSitemap: https://example.com/sitemap.xml</pre><p><code>User-agent</code> names the crawler the rules apply to, and <code>*</code> means all of them. <code>Disallow</code> lists paths that should not be crawled. <code>Allow</code> can make an exception inside a blocked folder. An empty <code>Disallow:</code> means nothing is blocked.</p>'],
    ['Add your sitemap', '<p>A <code>Sitemap:</code> line with the full address helps crawlers find all your pages. You can also submit it in Google Search Console.</p>'],
    ['Robots.txt is not security', '<p>The file is public, and it only asks polite crawlers to stay away. Do not use it to hide private pages: it advertises their location. Protect private content with a login.</p>'],
    ['Blocking is not the same as removing from search', '<p>A blocked page can still appear in search results if other sites link to it, usually without a description. To keep a page out of search results, leave it crawlable and add a <code>noindex</code> meta tag, or protect it with a password.</p>'],
    ['Mistakes that cause real damage', '<ul><li><code>Disallow: /</code> on a live site blocks everything. This often happens when a staging file is copied to the live site.</li><li>Blocking CSS and JavaScript folders, which stops search engines from seeing your page as visitors do.</li><li>Typing a path with the wrong capitalisation. Paths are case sensitive.</li><li>Forgetting that a rule like <code>Disallow: /shop</code> also blocks <code>/shop-sale/</code>. Add a trailing slash when you mean a folder.</li></ul>'],
    ['Check your file', '<p>After uploading, open <code>/robots.txt</code> in your browser and confirm it loads. Then test an important page in Google Search Console to make sure it is not blocked.</p>'],
  ],
};

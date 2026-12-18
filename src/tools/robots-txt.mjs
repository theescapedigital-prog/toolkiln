export default {
  slug: 'robots-txt-generator', name: 'Robots.txt Generator', category: 'Website and SEO',
  h1: 'Robots.txt generator',
  title: 'Robots.txt Generator: Create a robots.txt File Online',
  description: 'Create a robots.txt file with allow and disallow rules and a sitemap line. Presets for allow all and block all. Runs in your browser.',
  intro: 'Choose which paths crawlers may visit, add your sitemap, and copy a ready-to-upload robots.txt file.',
  html: `<div class="cols">
<div>
<label for="preset">Preset</label>
<select id="preset"><option value="custom">Custom rules</option><option value="all">Allow everything</option><option value="none">Block everything</option></select>
<label for="ua" style="margin-top:10px">User-agent</label><input type="text" id="ua" value="*">
<label for="dis" style="margin-top:10px">Disallow paths (one per line)</label>
<textarea id="dis" style="min-height:90px" spellcheck="false">/admin/
/cart/</textarea>
<label for="alw" style="margin-top:10px">Allow paths (optional, one per line)</label>
<textarea id="alw" style="min-height:60px" spellcheck="false"></textarea>
<label for="sm" style="margin-top:10px">Sitemap URL (optional)</label><input type="url" id="sm" value="https://example.com/sitemap.xml">
</div>
<div><label for="out">robots.txt</label><textarea id="out" readonly spellcheck="false" style="min-height:300px"></textarea>
<div class="row"><button data-copy="#out">Copy</button></div></div>
</div>`,
  js: String.raw`
function list(id){return $('#'+id).value.split(/\r?\n/).map(function(s){return s.trim()}).filter(Boolean)}
function go(){
  var p=$('#preset').value,ua=$('#ua').value.trim()||'*',L=['User-agent: '+ua];
  if(p==='all')L.push('Allow: /');
  else if(p==='none')L.push('Disallow: /');
  else{
    var d=list('dis'),a=list('alw');
    if(!d.length&&!a.length)L.push('Disallow:');
    d.forEach(function(x){L.push('Disallow: '+x)});
    a.forEach(function(x){L.push('Allow: '+x)});
  }
  var sm=$('#sm').value.trim();
  if(sm){L.push('');L.push('Sitemap: '+sm)}
  $('#out').value=L.join('\n')+'\n';
}
$$('input,textarea,select').forEach(function(e){e.addEventListener('input',go)});go();
`,
  about: [
    'A robots.txt file sits at the root of your site (for example <code>https://example.com/robots.txt</code>) and tells well-behaved crawlers which paths they may fetch. It is commonly used to keep crawlers out of admin areas, carts and search result pages, and to point them to your sitemap.',
    'Robots.txt controls crawling, not security. Anyone can read the file, and a blocked URL can still appear in search results if other sites link to it. To keep a page out of search results, use a <code>noindex</code> meta tag and do not block the page in robots.txt. Never rely on it to hide private content.',
    'After uploading the file, check that it loads at the root of your domain and test important pages in Google Search Console.',
  ],
  faq: [
    ['Where do I put the file?', 'In the root folder of your website so it loads at yourdomain.com/robots.txt. Subfolders are ignored.'],
    ['Does Disallow remove a page from Google?', 'Not reliably. Use a noindex tag or password protection for pages that must not appear.'],
    ['Do all bots obey robots.txt?', 'Reputable search engines do. Malicious or careless bots may ignore it.'],
  ],
};

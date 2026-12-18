export default {
  slug: 'meta-tag-generator', name: 'Meta Tag Generator', category: 'Website and SEO',
  h1: 'Meta tag generator for SEO and social sharing',
  title: 'Meta Tag Generator: Title, Description, Open Graph and Twitter',
  description: 'Generate HTML meta tags for your page: title, description, canonical, Open Graph and Twitter card tags. Includes length checks. Runs in your browser.',
  intro: 'Fill in your page details to get ready-to-paste meta tags for search results and social sharing.',
  html: `<div class="cols">
<div>
<label for="title">Page title</label><input type="text" id="title" value="Best Kerala Spice Gift Boxes">
<div id="tl" class="msg"></div>
<label for="desc">Description</label><textarea id="desc" style="min-height:90px">Hand-packed spice boxes from Kerala, shipped worldwide.</textarea>
<div id="dl" class="msg"></div>
<label for="url">Canonical URL</label><input type="url" id="url" value="https://example.com/spice-boxes">
<label for="img">Share image URL (optional)</label><input type="url" id="img" placeholder="https://example.com/image.jpg">
<label for="site">Site name (optional)</label><input type="text" id="site" value="Example Spices">
<label for="tw">Twitter/X handle (optional)</label><input type="text" id="tw" placeholder="@example">
</div>
<div><label for="out">Generated tags</label><textarea id="out" readonly spellcheck="false" style="min-height:360px"></textarea>
<div class="row"><button data-copy="#out">Copy tags</button></div></div>
</div>`,
  js: String.raw`
function esc(s){return s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function f(id){return $('#'+id).value.trim()}
function go(){
  var t=f('title'),d=f('desc'),u=f('url'),im=f('img'),s=f('site'),tw=f('tw'),L=[];
  setMsg($('#tl'),t.length+' characters (aim for about 50 to 60)',t.length>0&&t.length<=60);
  setMsg($('#dl'),d.length+' characters (aim for about 120 to 160)',d.length>0&&d.length<=160);
  if(t)L.push('<title>'+esc(t)+'</title>');
  if(d)L.push('<meta name="description" content="'+esc(d)+'">');
  if(u)L.push('<link rel="canonical" href="'+esc(u)+'">');
  L.push('<meta name="viewport" content="width=device-width, initial-scale=1">');
  L.push('');
  L.push('<meta property="og:type" content="website">');
  if(t)L.push('<meta property="og:title" content="'+esc(t)+'">');
  if(d)L.push('<meta property="og:description" content="'+esc(d)+'">');
  if(u)L.push('<meta property="og:url" content="'+esc(u)+'">');
  if(im)L.push('<meta property="og:image" content="'+esc(im)+'">');
  if(s)L.push('<meta property="og:site_name" content="'+esc(s)+'">');
  L.push('');
  L.push('<meta name="twitter:card" content="'+(im?'summary_large_image':'summary')+'">');
  if(t)L.push('<meta name="twitter:title" content="'+esc(t)+'">');
  if(d)L.push('<meta name="twitter:description" content="'+esc(d)+'">');
  if(im)L.push('<meta name="twitter:image" content="'+esc(im)+'">');
  if(tw)L.push('<meta name="twitter:site" content="'+esc(tw.charAt(0)==='@'?tw:'@'+tw)+'">');
  $('#out').value=L.join('\n');
}
$$('input,textarea').forEach(function(e){e.addEventListener('input',go)});go();
`,
  about: [
    'Meta tags are small pieces of HTML in a page\'s head that tell search engines and social networks how to show the page. The title and description often become the headline and snippet in search results. Open Graph and Twitter tags control the preview card when a link is shared.',
    'Keep titles to roughly 50 to 60 characters and descriptions to about 120 to 160 so they are less likely to be cut off. Search engines may rewrite them, so write them for people first. Each page should have its own unique title and description.',
    'Paste the generated tags inside your page\'s <code>&lt;head&gt;</code> element. For the share image, use a full URL to an image around 1200 by 630 pixels.',
  ],
  faq: [
    ['Do meta descriptions improve rankings?', 'They are not a direct ranking factor, but a clear description can raise the number of people who click your result.'],
    ['Do I need Open Graph tags?', 'They are optional, but without them social networks guess the preview and often get it wrong.'],
    ['What is a canonical URL?', 'It tells search engines which address is the main version of a page when the same content can be reached by several URLs.'],
  ],
};

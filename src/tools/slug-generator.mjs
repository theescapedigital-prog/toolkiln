export default {
  slug: 'slug-generator', name: 'URL Slug Generator', category: 'Website and SEO',
  h1: 'URL slug generator',
  title: 'URL Slug Generator: Turn Titles into SEO-Friendly Slugs',
  description: 'Convert any title into a clean, lowercase URL slug. Removes accents and symbols and lets you choose hyphens or underscores. Runs in your browser.',
  intro: 'Turn a page or post title into a tidy URL slug.',
  html: `<label for="in">Title</label>
<input type="text" id="in" value="10 Best Spices From Kerala: A Beginner's Guide!">
<div class="row">
<label for="sep" style="margin:0">Separator</label>
<select id="sep"><option value="-">Hyphen (-)</option><option value="_">Underscore (_)</option></select>
<label for="max" style="margin:0 0 0 8px">Max length</label><input type="number" id="max" min="10" max="200" value="80" style="width:90px">
</div>
<label for="out">Slug</label><input type="text" id="out" readonly>
<div class="row"><button data-copy="#out">Copy slug</button></div>`,
  js: String.raw`
function go(){
  var sep=$('#sep').value,max=parseInt($('#max').value,10)||80;
  var s=$('#in').value.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  s=s.replace(/&/g,' and ').replace(/['\u2019]/g,'').replace(/[^a-z0-9]+/g,sep);
  var re=new RegExp('^'+sep+'+|'+sep+'+$','g');
  s=s.replace(re,'');
  if(s.length>max){s=s.slice(0,max);var cut=s.lastIndexOf(sep);if(cut>max*0.6)s=s.slice(0,cut);s=s.replace(re,'');}
  $('#out').value=s;
}
$$('input,select').forEach(function(e){e.addEventListener('input',go)});go();
`,
  about: [
    'A slug is the readable part of a URL that identifies a page, such as <code>best-kerala-spices</code> in <code>example.com/blog/best-kerala-spices</code>. Short, descriptive slugs are easier to read, share and remember.',
    'This tool lowercases the title, removes accents, drops apostrophes, replaces other symbols with your chosen separator and trims the ends. Search engines treat hyphens as word separators, so hyphens are the usual choice.',
    'Once a page is published, avoid changing its slug. If you must, add a redirect from the old address to the new one.',
  ],
  faq: [
    ['Hyphen or underscore?', 'Hyphens are the standard for URLs because search engines read them as spaces between words.'],
    ['Does it handle non-English text?', 'Accented Latin letters are converted to plain letters. Scripts without a Latin form, such as Malayalam, are removed, so type a transliterated title for those.'],
    ['How long should a slug be?', 'Aim for a few words. Very long slugs are harder to share and are often truncated.'],
  ],
};

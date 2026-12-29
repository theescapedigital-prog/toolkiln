export default {
  slug: 'utm-link-builder', name: 'UTM Link Builder', category: 'Website and SEO',
  h1: 'UTM campaign link builder',
  title: 'UTM Link Builder: Create Campaign Tracking URLs',
  description: 'Add utm_source, utm_medium, utm_campaign, utm_term and utm_content to a URL for Google Analytics campaign tracking. Free and runs in your browser.',
  intro: 'Add tracking parameters to a link so your analytics show which campaign sent each visitor.',
  html: `<div class="cols">
<div>
<label for="u">Website URL</label><input type="url" id="u" value="https://example.com/offer">
<label for="s" style="margin-top:8px">Campaign source (utm_source) *</label><input type="text" id="s" value="newsletter">
<label for="m" style="margin-top:8px">Campaign medium (utm_medium) *</label><input type="text" id="m" value="email">
<label for="c" style="margin-top:8px">Campaign name (utm_campaign) *</label><input type="text" id="c" value="spring_sale">
<label for="t" style="margin-top:8px">Campaign term (utm_term)</label><input type="text" id="t">
<label for="n" style="margin-top:8px">Campaign content (utm_content)</label><input type="text" id="n">
<label style="margin-top:10px"><input type="checkbox" id="lc" checked>Lowercase values and use underscores for spaces</label>
</div>
<div><label for="out">Tracked link</label><textarea id="out" readonly spellcheck="false" style="min-height:170px"></textarea>
<div class="row"><button data-copy="#out">Copy link</button></div><div id="msg" class="msg" role="status"></div></div>
</div>`,
  js: String.raw`
function val(id){
  var v=$('#'+id).value.trim();
  if($('#lc').checked)v=v.toLowerCase().replace(/\s+/g,'_');
  return v;
}
function go(){
  var raw=$('#u').value.trim(),m=$('#msg'),out=$('#out');
  var u;
  try{u=new URL(raw);if(u.protocol!=='http:'&&u.protocol!=='https:')throw 0}
  catch(e){out.value='';setMsg(m,'Enter a full URL starting with http:// or https://',false);return;}
  var map={s:'utm_source',m:'utm_medium',c:'utm_campaign',t:'utm_term',n:'utm_content'};
  for(var k in map){var v=val(k);if(v)u.searchParams.set(map[k],v);else u.searchParams.delete(map[k]);}
  out.value=u.toString();
  var miss=['s','m','c'].filter(function(k){return !val(k)});
  if(miss.length)setMsg(m,'Source, medium and campaign are recommended.',false);else setMsg(m,'Ready to use',true);
}
$$('input').forEach(function(e){e.addEventListener('input',go)});go();
`,
  about: [
    'UTM parameters are tags added to the end of a link so analytics tools such as Google Analytics can report where traffic came from. A link like <code>?utm_source=newsletter&amp;utm_medium=email&amp;utm_campaign=spring_sale</code> lets you compare campaigns instead of seeing a single "direct" bucket.',
    'Source says who sent the traffic (newsletter, instagram), medium says the channel type (email, social, cpc), and campaign names the promotion. Term and content are optional and help with paid keywords and A/B testing links.',
    'Use consistent lowercase names, because analytics treats Email and email as different values. Do not put UTM tags on links inside your own website, because they can start a new session and replace the real source of the visit, which distorts reports.',
  ],
  faq: [
    ['Which fields are required?', 'Google Analytics expects source, medium and campaign. Term and content are optional.'],
    ['Do UTM tags affect SEO?', 'Not directly. Use a canonical tag so search engines treat tagged and plain URLs as one page.'],
    ['Does this keep an existing query string?', 'Yes. Existing parameters stay and the UTM values are added or updated.'],
  ],
};

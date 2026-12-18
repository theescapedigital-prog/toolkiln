export default {
  slug: 'case-converter', name: 'Case Converter', category: 'Text and security',
  h1: 'Text case converter',
  title: 'Case Converter: UPPER, lower, Title, camelCase, snake_case, kebab-case',
  description: 'Convert text between uppercase, lowercase, title case, sentence case, camelCase, PascalCase, snake_case and kebab-case. Free and runs in your browser.',
  intro: 'Paste text and convert it to the case you need with one click.',
  html: `<label for="in">Your text</label>
<textarea id="in" spellcheck="false" style="min-height:130px">the quick brown fox jumps over the lazy dog</textarea>
<div class="row" id="btns">
<button data-c="upper">UPPERCASE</button><button data-c="lower">lowercase</button><button data-c="title">Title Case</button>
<button data-c="sentence">Sentence case</button><button data-c="camel">camelCase</button><button data-c="pascal">PascalCase</button>
<button data-c="snake">snake_case</button><button data-c="kebab">kebab-case</button><button data-c="const">CONSTANT_CASE</button>
</div>
<label for="out">Result</label>
<textarea id="out" readonly spellcheck="false" style="min-height:130px"></textarea>
<div class="row"><button class="ghost" data-copy="#out">Copy result</button></div>`,
  js: String.raw`
function words(t){
  return t.replace(/([a-z0-9])([A-Z])/g,'$1 $2').replace(/[_\-]+/g,' ').split(/[^A-Za-z0-9\u00C0-\u024F]+/).filter(Boolean);
}
function cap(w){return w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()}
var f={
  upper:function(t){return t.toUpperCase()},
  lower:function(t){return t.toLowerCase()},
  title:function(t){return t.toLowerCase().replace(/(^|[\s\-(])([a-z\u00E0-\u00FF])/g,function(m,a,b){return a+b.toUpperCase()})},
  sentence:function(t){return t.toLowerCase().replace(/(^\s*|[.!?]\s+)([a-z\u00E0-\u00FF])/g,function(m,a,b){return a+b.toUpperCase()})},
  camel:function(t){var w=words(t);return w.map(function(x,i){return i?cap(x):x.toLowerCase()}).join('')},
  pascal:function(t){return words(t).map(cap).join('')},
  snake:function(t){return words(t).map(function(x){return x.toLowerCase()}).join('_')},
  kebab:function(t){return words(t).map(function(x){return x.toLowerCase()}).join('-')},
  const:function(t){return words(t).map(function(x){return x.toUpperCase()}).join('_')}
};
$$('#btns button').forEach(function(b){b.onclick=function(){$('#out').value=f[b.getAttribute('data-c')]($('#in').value)}});
$('#out').value=f.title($('#in').value);
`,
  about: [
    'Different places expect different capitalisation. Headlines use title case, code uses camelCase or snake_case, URLs use kebab-case, and constants are written in capital letters with underscores. This tool converts between them instantly.',
    'For the programming cases, the text is split into words at spaces, punctuation and existing camelCase boundaries, then rejoined in the chosen style. Title case here capitalises the first letter of every word and does not apply style-guide rules for small words like "of" or "the".',
    'Your text is processed in your browser and is not uploaded.',
  ],
  faq: [
    ['What is the difference between camelCase and PascalCase?', 'camelCase starts with a lowercase letter (myVariable). PascalCase starts with a capital (MyVariable).'],
    ['Does Title Case follow style guides?', 'No. It capitalises every word. Edit small words like "a" and "of" by hand if your style guide requires it.'],
    ['Can I convert code identifiers?', 'Yes. It splits existing camelCase and snake_case names into words before converting.'],
  ],
};

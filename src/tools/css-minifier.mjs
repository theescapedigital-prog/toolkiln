export default {
  slug: 'css-minifier', name: 'CSS Minifier', category: 'Developer',
  h1: 'CSS minifier',
  title: 'CSS Minifier: Compress CSS Online and See the Savings',
  description: 'Minify CSS by removing comments and extra whitespace. Shows the size before and after. Runs in your browser; nothing is uploaded.',
  intro: 'Paste CSS to remove comments and unnecessary spaces and see how many bytes you save.',
  html: `<div class="cols">
<div><label for="in">CSS</label><textarea id="in" spellcheck="false">/* page styles */
body {
  margin: 0;
  color: #1c1b19;
}

.card {
  padding: 16px 24px;
  border: 1px solid #e3e0d8;
}</textarea></div>
<div><label for="out">Minified CSS</label><textarea id="out" readonly spellcheck="false"></textarea></div>
</div>
<div class="row"><button id="go">Minify</button><button class="ghost" data-copy="#out">Copy result</button></div>
<div id="msg" class="msg" role="status"></div>`,
  js: String.raw`
function bytes(s){return new TextEncoder().encode(s).length}
function minify(css){
  var strings=[];
  css=css.replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g,function(m){strings.push(m);return '___S'+(strings.length-1)+'___'});
  css=css.replace(/\/\*[\s\S]*?\*\//g,'')
    .replace(/\s+/g,' ')
    .replace(/\s*([{};,>])\s*/g,'$1')
    .replace(/\s*:\s*/g,':')
    .replace(/;}/g,'}')
    .trim();
  css=css.replace(/___S(\d+)___/g,function(m,n){return strings[+n]});
  return css;
}
function run(){
  var src=$('#in').value,res=minify(src);
  $('#out').value=res;
  var a=bytes(src),b=bytes(res);
  setMsg($('#msg'),a+' bytes to '+b+' bytes'+(a?' (saved '+Math.round((a-b)/a*100)+'%)':''),true);
}
$('#go').onclick=run;run();
`,
  about: [
    'Minifying CSS removes comments and whitespace that browsers do not need, so the file downloads faster. Smaller stylesheets help pages load quickly, which matters for visitors and for search rankings.',
    'This tool is a simple minifier. It strips comments, collapses spaces, removes the last semicolon in each block, and leaves quoted strings untouched. It does not rewrite values or merge rules, so the result behaves the same as your original.',
    'For large projects use a build tool such as Lightning CSS or cssnano, which can also remove unused rules. Keep your original readable file and publish the minified copy.',
  ],
  faq: [
    ['Will minifying change how my page looks?', 'It should not. Only comments and spacing are removed.'],
    ['Does it handle calc() and media queries?', 'Spaces around operators inside calc() are preserved in most cases, but check the output when you use unusual syntax.'],
    ['Is my CSS uploaded?', 'No. Minifying runs in your browser.'],
  ],
};

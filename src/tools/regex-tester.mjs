export default {
  slug: 'regex-tester', name: 'Regex Tester', category: 'Developer',
  h1: 'Regex tester (JavaScript)',
  title: 'Regex Tester Online: Test JavaScript Regular Expressions',
  description: 'Test JavaScript regular expressions against sample text. See every match, its position and capture groups instantly in your browser.',
  intro: 'Enter a pattern and some test text to see all matches and capture groups. Uses JavaScript regular expression syntax.',
  html: `<div class="row">
<div style="flex:1;min-width:200px"><label for="pat">Pattern</label><input type="text" id="pat" value="(\\w+)@(\\w+\\.com)" spellcheck="false"></div>
<div style="width:110px"><label for="fl">Flags</label><input type="text" id="fl" value="g" spellcheck="false"></div>
</div>
<label for="txt">Test text</label>
<textarea id="txt" spellcheck="false" style="min-height:120px">Contact asha@example.com or dev@site.com</textarea>
<div id="msg" class="msg" role="status"></div>
<div id="res"></div>`,
  js: String.raw`
var pat=$('#pat'),fl=$('#fl'),txt=$('#txt'),m=$('#msg'),res=$('#res');
function go(){
  res.textContent='';
  var re;
  try{re=new RegExp(pat.value,fl.value.indexOf('g')<0?fl.value+'g':fl.value);}
  catch(e){setMsg(m,'Invalid pattern or flags: '+e.message,false);return;}
  if(!pat.value){setMsg(m,'Enter a pattern.',false);return;}
  var all=[],mt,guard=0;
  while((mt=re.exec(txt.value))!==null&&guard++<1000){
    all.push(mt);
    if(mt[0]==='')re.lastIndex++;
  }
  setMsg(m,all.length+(all.length===1?' match':' matches')+(guard>=1000?' (stopped at 1000)':''),true);
  all.forEach(function(x,k){
    var d=document.createElement('pre');d.className='res';
    var s='#'+(k+1)+'  index '+x.index+'  "'+x[0]+'"';
    for(var g=1;g<x.length;g++)s+='\n   group '+g+': '+(x[g]===undefined?'(no match)':'"'+x[g]+'"');
    if(x.groups)for(var n in x.groups)s+='\n   named '+n+': '+x.groups[n];
    d.textContent=s;res.appendChild(d);
  });
}
[pat,fl,txt].forEach(function(e){e.addEventListener('input',go)});go();
`,
  about: [
    'Regular expressions describe text patterns. They are used for validating input, searching logs and rewriting strings. This tester uses your browser\'s own JavaScript engine, so results match what <code>String.prototype.match</code> and <code>RegExp</code> do in web apps and Node.js.',
    'Common flags: <code>g</code> finds every match, <code>i</code> ignores case, <code>m</code> makes ^ and $ work per line, <code>s</code> lets the dot match newlines, <code>u</code> enables Unicode mode. The g flag is always applied here so that all matches are listed.',
    'Patterns from other languages may behave differently. Lookbehind, named groups and Unicode property escapes are supported in current browsers but not in very old ones.',
  ],
  faq: [
    ['Why does my pattern work in Python but not here?', 'Regex flavours differ. JavaScript has no possessive quantifiers or atomic groups, and it does not accept Python-style inline flags such as (?i). Use the Flags box for options like ignore case.'],
    ['Can a pattern freeze the page?', 'Patterns with nested repetition can take exponential time on some inputs. If the page hangs, close the tab and simplify the pattern.'],
    ['Is my text uploaded?', 'No. Matching runs in your browser.'],
  ],
};

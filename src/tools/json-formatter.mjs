export default {
  slug: 'json-formatter', name: 'JSON Formatter and Validator', category: 'Developer',
  h1: 'JSON formatter and validator',
  title: 'JSON Formatter and Validator: Pretty Print or Minify Online',
  description: 'Format, validate and minify JSON in your browser. Paste JSON to pretty print it with 2 or 4 spaces, or compress it. Nothing is uploaded.',
  intro: 'Paste JSON to check that it is valid, then pretty print or minify it. Everything happens in your browser.',
  html: `<div class="cols">
<div><label for="in">Input JSON</label><textarea id="in" spellcheck="false" placeholder='{"name":"Asha","skills":["js","css"]}'></textarea></div>
<div><label for="out">Result</label><textarea id="out" readonly spellcheck="false"></textarea></div>
</div>
<div class="row">
<button id="fmt">Format</button><button id="min" class="ghost">Minify</button>
<label for="indent" style="margin:0 0 0 8px">Indent</label>
<select id="indent"><option value="2">2 spaces</option><option value="4">4 spaces</option><option value="tab">Tab</option></select>
<button class="ghost" data-copy="#out">Copy result</button>
</div>
<div id="msg" class="msg" role="status"></div>`,
  js: String.raw`
var i=$('#in'),o=$('#out'),m=$('#msg'),ind=$('#indent');
function run(min){
  try{
    var v=JSON.parse(i.value);
    o.value=min?JSON.stringify(v):JSON.stringify(v,null,ind.value==='tab'?'\t':+ind.value);
    setMsg(m,'Valid JSON',true);
  }catch(e){o.value='';setMsg(m,'Invalid JSON: '+e.message,false);}
}
$('#fmt').onclick=function(){run(false)};
$('#min').onclick=function(){run(true)};
`,
  about: [
    'JSON (JavaScript Object Notation) is the most common format for sending data between web apps and APIs. Raw API responses are often a single long line that is hard to read. Pretty printing adds line breaks and indentation so you can scan the structure.',
    'This tool parses your input with the browser\'s built-in <code>JSON.parse</code>. If the text is not valid JSON, the error message tells you what the parser found. Minify removes all optional whitespace, which is useful for smaller request bodies and config values.',
    'Because parsing happens locally, you can safely paste tokens or customer data while debugging. Nothing is sent to a server.',
  ],
  faq: [
    ['Why does my JSON say invalid?', 'The most common causes are trailing commas, single quotes instead of double quotes, unquoted keys and comments. Strict JSON allows none of these.'],
    ['Does it sort keys or change values?', 'No. Keys stay in their original order. Very large numbers may lose precision because JavaScript stores numbers as 64-bit floats.'],
    ['Is my data uploaded?', 'No. Formatting runs in your browser and nothing you paste leaves your device.'],
  ],
};

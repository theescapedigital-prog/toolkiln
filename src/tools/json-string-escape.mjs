export default {
  slug: 'json-string-escape', name: 'JSON String Escape and Unescape', category: 'Developer',
  h1: 'JSON string escape and unescape',
  title: 'JSON Escape and Unescape: Convert Text to a JSON String',
  description: 'Escape text so it is valid inside a JSON string, or unescape a JSON string back to plain text. Handles quotes, new lines and Unicode. Runs in your browser.',
  intro: 'Turn text with quotes and line breaks into a JSON-safe string, or decode an escaped string.',
  html: `<div class="cols">
<div><label for="in">Input</label><textarea id="in" spellcheck="false">She said "hello"
and left.	Tab here \\ backslash</textarea></div>
<div><label for="out">Output</label><textarea id="out" readonly spellcheck="false"></textarea></div>
</div>
<div class="row"><button id="esc">Escape</button><button id="unesc" class="ghost">Unescape</button>
<label style="margin:0 0 0 8px"><input type="checkbox" id="qt">Include surrounding quotes</label>
<button class="ghost" data-copy="#out">Copy result</button></div>
<div id="msg" class="msg" role="status"></div>`,
  js: String.raw`
var i=$('#in'),o=$('#out'),m=$('#msg');
$('#esc').onclick=function(){
  var s=JSON.stringify(i.value);
  o.value=$('#qt').checked?s:s.slice(1,-1);
  setMsg(m,'Escaped',true);
};
$('#unesc').onclick=function(){
  var v=i.value.trim();
  if(!(v.length>1&&v.charAt(0)==='"'&&v.charAt(v.length-1)==='"'))v='"'+v+'"';
  try{o.value=JSON.parse(v);setMsg(m,'Unescaped',true);}
  catch(e){o.value='';setMsg(m,'Could not unescape: '+e.message,false);}
};
`,
  about: [
    'Inside a JSON string, some characters must be written with a backslash: double quotes become <code>\\"</code>, backslashes become <code>\\\\</code>, and line breaks and tabs become <code>\\n</code> and <code>\\t</code>. If they are not escaped, the JSON is invalid.',
    'Use Escape when you need to put text, code or another JSON document inside a JSON value, for example in an API request or a config file. Use Unescape to read an escaped string that came from a log or response.',
    'Unescaping accepts text with or without the surrounding quotes. Sequences such as <code>\\u00e9</code> are converted to the character they stand for.',
  ],
  faq: [
    ['What is the difference between this and the JSON formatter?', 'The formatter works on whole JSON documents. This tool works on a single piece of text that will become a string value.'],
    ['Why does unescape fail?', 'The text contains an unescaped quote, a stray backslash or an invalid escape such as \\x. JSON allows only a few escapes.'],
    ['Are non-English characters escaped?', 'No. They are kept as they are, which is valid JSON.'],
  ],
};

export default {
  slug: 'url-encode-decode', name: 'URL Encoder and Decoder', category: 'Developer',
  h1: 'URL encoder and decoder',
  title: 'URL Encode and Decode Online (Percent Encoding)',
  description: 'Percent-encode or decode URLs and query string values in your browser. Choose component or full-URL mode. Nothing is uploaded.',
  intro: 'Encode special characters for use in a URL, or decode percent-encoded text back to something readable.',
  html: `<div class="cols">
<div><label for="in">Input</label><textarea id="in" spellcheck="false" placeholder="name=Asha & Co&city=Kochi"></textarea></div>
<div><label for="out">Output</label><textarea id="out" readonly spellcheck="false"></textarea></div>
</div>
<div class="row">
<label for="mode" style="margin:0">Mode</label>
<select id="mode"><option value="c">Component (query values)</option><option value="u">Full URL</option></select>
<button id="enc">Encode</button><button id="dec" class="ghost">Decode</button>
<button class="ghost" data-copy="#out">Copy result</button>
</div>
<div id="msg" class="msg" role="status"></div>`,
  js: String.raw`
var i=$('#in'),o=$('#out'),m=$('#msg'),mode=$('#mode');
$('#enc').onclick=function(){
  o.value=mode.value==='c'?encodeURIComponent(i.value):encodeURI(i.value);
  setMsg(m,'Encoded',true);
};
$('#dec').onclick=function(){
  try{
    o.value=mode.value==='c'?decodeURIComponent(i.value):decodeURI(i.value);
    setMsg(m,'Decoded',true);
  }catch(e){o.value='';setMsg(m,'Could not decode: the text has an invalid percent sequence.',false);}
};
`,
  about: [
    'URLs can only contain a limited set of characters. Spaces, ampersands, non-English letters and many symbols must be written as a percent sign followed by two hex digits, for example a space becomes <code>%20</code>.',
    'Use <strong>component</strong> mode for a single value that goes inside a query string, such as a search term or a redirect address. It also encodes characters like <code>/</code>, <code>?</code>, <code>&amp;</code> and <code>=</code>. Use <strong>full URL</strong> mode to encode a whole address while leaving its structure characters in place.',
    'Decoding reverses the process. If a value was encoded twice you may need to decode it twice.',
  ],
  faq: [
    ['What is the difference between the two modes?', 'Component mode (encodeURIComponent) encodes almost everything, including slashes and question marks. Full URL mode (encodeURI) keeps characters that give a URL its structure.'],
    ['Why is a space sometimes a plus sign?', 'HTML form submissions encode spaces as + in query strings. This tool uses %20, which is valid everywhere.'],
    ['Why does decoding fail?', 'A percent sign must be followed by two hex digits. A stray % in the input causes an error.'],
  ],
};

export default {
  slug: 'html-entity-encoder', name: 'HTML Entity Encoder and Decoder', category: 'Developer',
  h1: 'HTML entity encoder and decoder',
  title: 'HTML Entity Encoder and Decoder: Escape and Unescape HTML',
  description: 'Convert special characters to HTML entities such as &amp; and &lt;, or decode entities back to text. Runs in your browser.',
  intro: 'Escape text so it is safe to show inside HTML, or turn entities back into readable characters.',
  html: `<div class="cols">
<div><label for="in">Input</label><textarea id="in" spellcheck="false"><a href="x">Tom & Jerry's "show"</a></textarea></div>
<div><label for="out">Output</label><textarea id="out" readonly spellcheck="false"></textarea></div>
</div>
<div class="row">
<button id="enc">Encode</button><button id="dec" class="ghost">Decode</button>
<label style="margin:0 0 0 8px"><input type="checkbox" id="na">Also encode non-ASCII characters</label>
<button class="ghost" data-copy="#out">Copy result</button>
</div>`,
  js: String.raw`
var i=$('#in'),o=$('#out');
$('#enc').onclick=function(){
  var s=i.value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  if($('#na').checked){
    var r='';
    for(var k=0;k<s.length;){
      var cp=s.codePointAt(k);
      r+=cp>127?'&#'+cp+';':s.charAt(k);
      k+=cp>65535?2:1;
    }
    s=r;
  }
  o.value=s;
};
$('#dec').onclick=function(){
  // A textarea parses its content as plain text (RCDATA), so tags are kept as text and nothing runs. RCDATA-safe.
  var t=document.createElement('textarea');
  t.innerHTML=i.value;
  o.value=t.value;
};
`,
  about: [
    'HTML treats some characters as code. A less-than sign starts a tag and an ampersand starts an entity. To show them as plain text, they are written as entities: <code>&amp;lt;</code>, <code>&amp;gt;</code>, <code>&amp;amp;</code> and so on.',
    'Encoding is useful when you paste code samples into a web page, put user text into HTML, or write attributes that contain quotes. Decoding turns entities such as <code>&amp;copy;</code> back into the character.',
    'Encoding output is not a full security solution. Escape text for the exact place it is used (HTML body, attribute, script or URL) and prefer your framework\'s built-in escaping.',
  ],
  faq: [
    ['Which characters are encoded?', 'Ampersand, less-than, greater-than, double quote and single quote. Tick the option to also convert non-ASCII characters to numeric entities.'],
    ['Is decoding safe?', 'Decoding runs in a text box, so no HTML you paste is run or displayed as a page.'],
    ['Do I need to encode accented letters?', 'Not if your page uses UTF-8, which is the normal default. The option is there for older systems.'],
  ],
};

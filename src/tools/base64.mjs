export default {
  slug: 'base64-encode-decode', name: 'Base64 Encoder and Decoder', category: 'Developer',
  h1: 'Base64 encoder and decoder',
  title: 'Base64 Encode and Decode Online (UTF-8 Safe)',
  description: 'Encode text to Base64 or decode Base64 back to text. Supports UTF-8 and URL-safe Base64. Runs entirely in your browser.',
  intro: 'Convert text to Base64 or back again. Works with emoji and non-English text, and supports URL-safe output.',
  html: `<div class="cols">
<div><label for="in">Input</label><textarea id="in" spellcheck="false" placeholder="Hello, world"></textarea></div>
<div><label for="out">Output</label><textarea id="out" readonly spellcheck="false"></textarea></div>
</div>
<div class="row">
<button id="enc">Encode</button><button id="dec" class="ghost">Decode</button>
<label style="margin:0 0 0 8px"><input type="checkbox" id="urlsafe">URL-safe (use - and _, no padding)</label>
<button class="ghost" data-copy="#out">Copy result</button>
</div>
<div id="msg" class="msg" role="status"></div>`,
  js: String.raw`
var i=$('#in'),o=$('#out'),m=$('#msg'),u=$('#urlsafe');
function toB64(t){
  var bytes=new TextEncoder().encode(t),s='';
  for(var k=0;k<bytes.length;k++)s+=String.fromCharCode(bytes[k]);
  return btoa(s);
}
function fromB64(b){
  var s=atob(b),bytes=new Uint8Array(s.length);
  for(var k=0;k<s.length;k++)bytes[k]=s.charCodeAt(k);
  return new TextDecoder('utf-8',{fatal:true}).decode(bytes);
}
$('#enc').onclick=function(){
  var r=toB64(i.value);
  if(u.checked)r=r.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  o.value=r;setMsg(m,'Encoded',true);
};
$('#dec').onclick=function(){
  try{
    var s=i.value.trim().replace(/-/g,'+').replace(/_/g,'/');
    while(s.length%4)s+='=';
    o.value=fromB64(s);setMsg(m,'Decoded',true);
  }catch(e){o.value='';setMsg(m,'Not valid Base64 text (or not UTF-8 text once decoded).',false);}
};
`,
  about: [
    'Base64 turns binary data into plain text using 64 safe characters (A to Z, a to z, 0 to 9, plus and slash). It is used to embed small files in HTML or CSS, to carry data in JSON, and in HTTP Basic authentication headers.',
    'This tool encodes text as UTF-8 first, so characters outside basic English, such as accented letters and emoji, survive a round trip. The URL-safe option swaps plus and slash for hyphen and underscore and drops the trailing equals signs, which is the form used in JWTs and many URLs.',
    'Base64 is an encoding, not encryption. Anyone can decode it, so never use it to hide secrets.',
  ],
  faq: [
    ['Is Base64 secure?', 'No. It only changes how data is written. Anyone can reverse it, so it provides no confidentiality.'],
    ['Why does decoding fail?', 'The text may contain characters outside the Base64 alphabet, be cut short, or decode to bytes that are not valid UTF-8 text, such as an image.'],
    ['What is URL-safe Base64?', 'A variant that replaces + with - and / with _ and often removes the = padding so the value can sit inside a URL without escaping.'],
  ],
};

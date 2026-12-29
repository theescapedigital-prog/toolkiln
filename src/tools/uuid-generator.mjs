export default {
  slug: 'uuid-generator', name: 'UUID Generator', category: 'Developer',
  h1: 'UUID v4 generator',
  title: 'UUID Generator: Create Random UUID v4 Online',
  description: 'Generate random version 4 UUIDs (GUIDs) in bulk. Choose uppercase or no hyphens. Uses your browser\'s secure random generator.',
  intro: 'Generate one or many random UUIDs (version 4). They are created in your browser with a cryptographically secure random source.',
  html: `<div class="row">
<label for="n" style="margin:0">How many</label><input type="number" id="n" min="1" max="500" value="5" style="width:90px">
<label style="margin:0"><input type="checkbox" id="up">Uppercase</label>
<label style="margin:0"><input type="checkbox" id="nh">No hyphens</label>
<button id="gen">Generate</button><button class="ghost" data-copy="#out">Copy all</button>
</div>
<textarea id="out" aria-label="Generated UUIDs" readonly spellcheck="false" style="min-height:160px"></textarea>`,
  js: String.raw`
var o=$('#out');
function uuid(){
  if(crypto.randomUUID)return crypto.randomUUID();
  var b=crypto.getRandomValues(new Uint8Array(16));
  b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;
  var h=Array.prototype.map.call(b,function(x){return ('0'+x.toString(16)).slice(-2)}).join('');
  return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);
}
function gen(){
  var n=Math.max(1,Math.min(500,parseInt($('#n').value,10)||1)),out=[];
  for(var k=0;k<n;k++){
    var u=uuid();
    if($('#nh').checked)u=u.replace(/-/g,'');
    if($('#up').checked)u=u.toUpperCase();
    out.push(u);
  }
  o.value=out.join('\n');
}
$('#gen').onclick=gen;gen();
`,
  about: [
    'A UUID (universally unique identifier), also called a GUID, is a 128-bit value written as 32 hex digits in five groups, such as <code>123e4567-e89b-42d3-a456-426614174000</code>. Version 4 UUIDs are random, which makes collisions so unlikely that systems generate them without checking a central database.',
    'Developers use UUIDs as database keys, file names, request ids and test data. This generator uses the browser\'s <code>crypto</code> API, which is suitable for identifiers.',
    'A UUID is not a secret. Do not use one as a password or an access token on its own.',
  ],
  faq: [
    ['Are these UUIDs truly unique?', 'Version 4 UUIDs have 122 random bits. The chance of a duplicate is negligible for practical purposes.'],
    ['What is the difference between UUID and GUID?', 'GUID is Microsoft\'s name for the same 128-bit identifier. The formats are compatible.'],
    ['Can I use a UUID as a password?', 'No. Use a proper password generator and a password manager for secrets.'],
  ],
};

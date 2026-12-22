export default {
  slug: 'jwt-decoder', name: 'JWT Decoder', category: 'Developer',
  h1: 'JWT decoder',
  title: 'JWT Decoder: View Header and Payload Online (No Upload)',
  description: 'Decode a JSON Web Token to read its header, payload and expiry time. Runs locally in your browser, so tokens are never sent anywhere.',
  intro: 'Paste a JSON Web Token to read its header and claims. The token is decoded in your browser and is not verified or sent anywhere.',
  html: `<label for="in">JWT</label>
<textarea id="in" spellcheck="false" style="min-height:110px" placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."></textarea>
<div id="msg" class="msg" role="status"></div>
<h2 style="margin-top:8px">Header</h2><pre class="res" id="hdr"></pre>
<h2 style="margin-top:8px">Payload</h2><pre class="res" id="pay"></pre>
<div id="times" class="msg"></div>`,
  js: String.raw`
var i=$('#in'),m=$('#msg'),h=$('#hdr'),p=$('#pay'),t=$('#times');
function dec(part){
  var s=part.replace(/-/g,'+').replace(/_/g,'/');
  while(s.length%4)s+='=';
  var raw=atob(s),b=new Uint8Array(raw.length);
  for(var k=0;k<raw.length;k++)b[k]=raw.charCodeAt(k);
  return JSON.parse(new TextDecoder().decode(b));
}
function go(){
  h.textContent='';p.textContent='';t.textContent='';t.className='msg';
  var v=i.value.trim().replace(/^Bearer\s+/i,'');
  if(!v){m.textContent='';return;}
  var parts=v.split('.');
  if(parts.length<2||parts.length>3){setMsg(m,'A JWT has three parts separated by dots.',false);return;}
  try{
    var hd=dec(parts[0]),pl=dec(parts[1]);
    h.textContent=JSON.stringify(hd,null,2);
    p.textContent=JSON.stringify(pl,null,2);
    setMsg(m,'Decoded. The signature has NOT been verified.',true);
    var lines=[];
    ['iat','nbf','exp'].forEach(function(k){
      if(typeof pl[k]==='number')lines.push(k+': '+new Date(pl[k]*1000).toISOString());
    });
    if(typeof pl.exp==='number')lines.push(pl.exp*1000<Date.now()?'Status: expired':'Status: not expired');
    t.textContent=lines.join('  |  ');
  }catch(e){setMsg(m,'Could not decode this token. Check that it is a complete JWT.',false);}
}
i.addEventListener('input',go);
`,
  about: [
    'A JSON Web Token (JWT) has three Base64URL parts: a header that names the signing algorithm, a payload of claims such as user id and expiry, and a signature. Developers decode tokens to debug login and API problems.',
    'This tool reads the header and payload and converts the standard time claims <code>iat</code> (issued at), <code>nbf</code> (not before) and <code>exp</code> (expiry) into readable dates. It does <strong>not</strong> check the signature, so a decoded token is not proof that it is genuine.',
    'Decoding happens only in your browser. Even so, treat live production tokens as secrets and avoid pasting them into any site you do not trust.',
  ],
  faq: [
    ['Does this verify the signature?', 'No. Verifying needs the secret or public key. This tool only shows what the token claims.'],
    ['Is the payload encrypted?', 'Standard JWTs are signed, not encrypted. Anyone holding the token can read the payload, so never put secrets in it.'],
    ['Why does it say expired?', 'The exp claim is a Unix timestamp. If it is earlier than your device\'s current time the token has expired.'],
  ],
};

export default {
  slug: 'hash-generator', name: 'SHA Hash Generator', category: 'Developer',
  h1: 'SHA-1, SHA-256, SHA-384 and SHA-512 hash generator',
  title: 'SHA-256 Hash Generator Online (SHA-1, SHA-384, SHA-512)',
  description: 'Generate SHA-1, SHA-256, SHA-384 and SHA-512 hashes of any text in your browser. Nothing is uploaded.',
  intro: 'Type or paste text to see its SHA hashes instantly. Hashing uses your browser\'s built-in Web Crypto API.',
  html: `<label for="in">Text</label>
<textarea id="in" spellcheck="false" style="min-height:120px" placeholder="Type here"></textarea>
<div id="res"></div>`,
  js: String.raw`
var i=$('#in'),res=$('#res');
var algs=['SHA-1','SHA-256','SHA-384','SHA-512'];
algs.forEach(function(a,k){
  var d=document.createElement('div'),l=document.createElement('label'),r=document.createElement('div'),p=document.createElement('pre'),b=document.createElement('button');
  l.textContent=a;r.className='row';r.style.marginTop='0';
  p.className='res';p.id='h'+k;p.style.flex='1';p.style.margin='0';
  b.className='ghost';b.setAttribute('data-copy','#h'+k);b.textContent='Copy';b.setAttribute('aria-label','Copy '+a+' hash');
  r.appendChild(p);r.appendChild(b);d.appendChild(l);d.appendChild(r);res.appendChild(d);
});
async function hash(a,t){
  var b=await crypto.subtle.digest(a,new TextEncoder().encode(t));
  return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('');
}
async function go(){
  for(var k=0;k<algs.length;k++){$('#h'+k).textContent=await hash(algs[k],i.value);}
}
i.addEventListener('input',go);go();
`,
  about: [
    'A cryptographic hash turns any input into a fixed-length fingerprint. The same input always gives the same hash, and a tiny change gives a completely different result. Hashes are used to verify downloads, detect changed files and build signatures.',
    'This tool computes SHA-1, SHA-256, SHA-384 and SHA-512 using the browser\'s Web Crypto API. SHA-256 is the usual choice today. SHA-1 is shown for compatibility but is no longer considered safe for security uses.',
    'Do not store passwords with a plain SHA hash. Password storage needs a slow, salted algorithm such as bcrypt, scrypt or Argon2. MD5 is not offered here because the browser does not provide it.',
  ],
  faq: [
    ['Can a hash be reversed?', 'Not directly. Attackers guess inputs and compare hashes, which is why short or common inputs are weak.'],
    ['Which algorithm should I use?', 'Use SHA-256 for checksums and integrity checks. Avoid SHA-1 for anything security related.'],
    ['Why no MD5?', 'Browsers do not include MD5 in Web Crypto, and it is broken for security. Many checksum tasks work fine with SHA-256.'],
  ],
};

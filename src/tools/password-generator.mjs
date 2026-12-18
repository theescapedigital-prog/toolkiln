export default {
  slug: 'password-generator', name: 'Password Generator', category: 'Text and security',
  h1: 'Random password generator',
  title: 'Random Password Generator: Strong Passwords in Your Browser',
  description: 'Generate strong random passwords with your chosen length and character types. Uses the browser\'s secure random generator and never sends anything to a server.',
  intro: 'Create a strong random password. It is generated on your device and never stored or sent anywhere.',
  html: `<div class="row"><input type="text" id="out" readonly style="flex:1;min-width:220px;font-size:16px" aria-label="Generated password">
<button id="gen">New</button><button class="ghost" data-copy="#out">Copy</button></div>
<div id="strength" class="msg" role="status"></div>
<div class="row"><label for="len" style="margin:0">Length: <b id="lv">16</b></label><input type="range" id="len" min="8" max="64" value="16" style="width:220px"></div>
<div class="row">
<label style="margin:0"><input type="checkbox" id="lo" checked>a-z</label>
<label style="margin:0"><input type="checkbox" id="up" checked>A-Z</label>
<label style="margin:0"><input type="checkbox" id="nu" checked>0-9</label>
<label style="margin:0"><input type="checkbox" id="sy" checked>Symbols</label>
<label style="margin:0"><input type="checkbox" id="am">Avoid look-alikes (O 0 l 1 I)</label>
</div>`,
  js: String.raw`
function rnd(n){
  var a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n,x;
  do{crypto.getRandomValues(a);x=a[0]}while(x>=lim);
  return x%n;
}
function go(){
  var len=+$('#len').value;$('#lv').textContent=len;
  var sets=[];
  var am=$('#am').checked;
  function clean(s){return am?s.replace(/[O0l1I]/g,''):s}
  if($('#lo').checked)sets.push(clean('abcdefghijklmnopqrstuvwxyz'));
  if($('#up').checked)sets.push(clean('ABCDEFGHIJKLMNOPQRSTUVWXYZ'));
  if($('#nu').checked)sets.push(clean('0123456789'));
  if($('#sy').checked)sets.push('!@#$%^&*()-_=+[]{};:,.?');
  var st=$('#strength');
  if(!sets.length){$('#out').value='';setMsg(st,'Select at least one character type.',false);return;}
  var all=sets.join(''),pw=[];
  sets.forEach(function(s){pw.push(s.charAt(rnd(s.length)))});
  while(pw.length<len)pw.push(all.charAt(rnd(all.length)));
  for(var i=pw.length-1;i>0;i--){var j=rnd(i+1),t=pw[i];pw[i]=pw[j];pw[j]=t}
  $('#out').value=pw.join('');
  var bits=Math.round(len*Math.log(all.length)/Math.log(2));
  setMsg(st,'About '+bits+' bits of entropy'+(bits>=80?' (strong)':bits>=60?' (fair)':' (weak: increase length)'),bits>=60);
}
$('#gen').onclick=go;
$$('input').forEach(function(e){e.addEventListener('input',go)});go();
`,
  about: [
    'Long, random passwords are far harder to guess than words with substitutions. This generator picks each character with the browser\'s cryptographically secure random source and guarantees at least one character from every type you select.',
    'Passwords are created in your browser and are not stored or transmitted. Use a different password for every account and keep them in a password manager. Length matters more than symbols, so prefer 16 characters or more.',
    'The entropy figure is an estimate based on length and character pool, assuming a truly random choice.',
  ],
  faq: [
    ['Is it safe to generate passwords on a website?', 'This one runs entirely in your browser with the Web Crypto API and never sends data. If you prefer, use the generator built into your password manager.'],
    ['How long should my password be?', 'At least 16 random characters for important accounts. Use two-factor authentication as well.'],
    ['Why avoid look-alike characters?', 'Characters like O and 0 are easy to mix up when you must type a password by hand.'],
  ],
};

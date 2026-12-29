export default {
  slug: 'lorem-ipsum-generator', name: 'Lorem Ipsum Generator', category: 'Text and security',
  h1: 'Lorem ipsum generator',
  title: 'Lorem Ipsum Generator: Placeholder Text for Designs',
  description: 'Generate lorem ipsum placeholder text by paragraphs, sentences or words. Copy it into mockups and layouts. Runs in your browser.',
  intro: 'Create placeholder text for designs and layouts. Choose how many paragraphs, sentences or words you need.',
  html: `<div class="row">
<label for="n" style="margin:0">Amount</label><input type="number" id="n" min="1" max="100" value="3" style="width:90px">
<select id="u" aria-label="Unit"><option value="p">Paragraphs</option><option value="s">Sentences</option><option value="w">Words</option></select>
<label style="margin:0"><input type="checkbox" id="st" checked>Start with "Lorem ipsum dolor sit amet"</label>
<button id="go">Generate</button><button class="ghost" data-copy="#out">Copy</button>
</div>
<textarea id="out" aria-label="Generated placeholder text" readonly spellcheck="false" style="min-height:260px"></textarea>`,
  js: String.raw`
var W='lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'.split(' ');
function rnd(n){var a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%n}
function words(n){var r=[];for(var k=0;k<n;k++)r.push(W[rnd(W.length)]);return r}
function sentence(){
  var n=8+rnd(10),w=words(n);
  for(var k=4;k<n-2;k+=5+rnd(3))w[k]+=',';
  var s=w.join(' ');
  return s.charAt(0).toUpperCase()+s.slice(1)+'.';
}
function para(){var n=3+rnd(4),s=[];for(var k=0;k<n;k++)s.push(sentence());return s.join(' ')}
function go(){
  var n=Math.max(1,Math.min(100,parseInt($('#n').value,10)||1)),u=$('#u').value,st=$('#st').checked,out,k;
  var lead='Lorem ipsum dolor sit amet, consectetur adipiscing elit.';
  if(u==='p'){
    out=[];for(k=0;k<n;k++)out.push(para());
    if(st)out[0]=lead+' '+out[0].split('. ').slice(1).join('. ');
    out=out.join('\n\n');
  }else if(u==='s'){
    out=[];for(k=0;k<n;k++)out.push(sentence());
    if(st)out[0]=lead;
    out=out.join(' ');
  }else{
    var w=words(n);
    if(st){var f='lorem ipsum dolor sit amet consectetur adipiscing elit'.split(' ');for(k=0;k<Math.min(n,f.length);k++)w[k]=f[k];}
    out=w.join(' ');out=out.charAt(0).toUpperCase()+out.slice(1)+'.';
  }
  $('#out').value=out;
}
$('#go').onclick=go;go();
`,
  about: [
    'Lorem ipsum is scrambled Latin text used as a stand-in while a real design is being built. It lets you judge layout, fonts and spacing without readers getting distracted by the meaning of the words.',
    'This generator picks words at random from a short Latin word list, builds sentences with commas, and groups them into paragraphs. The text has no meaning and is different each time you click Generate.',
    'Always replace placeholder text with real content before publishing. Pages that go live with lorem ipsum look unfinished and can confuse search engines.',
  ],
  faq: [
    ['Is lorem ipsum real Latin?', 'It is based on a passage from a Latin work by Cicero, but the words are scrambled and do not form meaningful sentences.'],
    ['Can I use it commercially?', 'Yes. It is placeholder text with no copyright concerns.'],
    ['Why does it start with the same words?', 'That opening phrase is the traditional start. Untick the option for fully random text.'],
  ],
};

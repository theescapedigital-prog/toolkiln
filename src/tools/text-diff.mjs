export default {
  slug: 'text-diff', name: 'Text Diff Checker', category: 'Developer',
  h1: 'Text diff checker',
  title: 'Text Diff Checker: Compare Two Texts Line by Line',
  description: 'Compare two blocks of text or code and see added and removed lines highlighted. Runs in your browser; nothing is uploaded.',
  intro: 'Paste an original and a changed version to see which lines were added or removed.',
  html: `<div class="cols">
<div><label for="a">Original</label><textarea id="a" spellcheck="false">line one
line two
line three</textarea></div>
<div><label for="b">Changed</label><textarea id="b" spellcheck="false">line one
line 2
line three
line four</textarea></div>
</div>
<div class="row"><button id="go">Compare</button>
<label style="margin:0"><input type="checkbox" id="ws">Ignore leading and trailing spaces</label></div>
<div id="msg" class="msg" role="status"></div>
<div id="out" class="res diff"></div>`,
  js: String.raw`
var out=$('#out'),m=$('#msg');
function lines(t){return t.length?t.split(/\r?\n/):[]}
function go(){
  var ig=$('#ws').checked;
  var A=lines($('#a').value),B=lines($('#b').value);
  var cmpA=A.map(function(s){return ig?s.trim():s}),cmpB=B.map(function(s){return ig?s.trim():s});
  out.textContent='';
  if(A.length>2000||B.length>2000){setMsg(m,'Please use at most 2000 lines per side.',false);return;}
  var n=A.length,k=B.length,L=[];
  for(var i=0;i<=n;i++){L.push(new Int32Array(k+1));}
  for(var i=n-1;i>=0;i--)for(var j=k-1;j>=0;j--)
    L[i][j]=cmpA[i]===cmpB[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  var i=0,j=0,add=0,del=0;
  function row(cls,pre,txt){var d=document.createElement('div');if(cls)d.className=cls;d.textContent=pre+txt;out.appendChild(d)}
  while(i<n&&j<k){
    if(cmpA[i]===cmpB[j]){row('','  ',A[i]);i++;j++}
    else if(L[i+1][j]>=L[i][j+1]){row('del','- ',A[i]);i++;del++}
    else{row('add','+ ',B[j]);j++;add++}
  }
  while(i<n){row('del','- ',A[i++]);del++}
  while(j<k){row('add','+ ',B[j++]);add++}
  setMsg(m,add+' added, '+del+' removed',true);
}
$('#go').onclick=go;go();
`,
  about: [
    'A diff shows what changed between two versions of a text. Developers use it to review edits, compare config files, check copied code and spot accidental changes in a document.',
    'This tool compares line by line using the longest common subsequence method. Lines starting with a plus sign are new, lines with a minus sign were removed, and unchanged lines are shown for context. Turn on the whitespace option to ignore leading and trailing spaces.',
    'For very large files, a desktop tool or Git is a better fit. This page handles up to 2000 lines per side.',
  ],
  faq: [
    ['Does it compare words or characters?', 'It compares whole lines. A change inside a line shows as one removed line and one added line.'],
    ['Is my text private?', 'Yes. The comparison runs in your browser.'],
    ['Why is there a 2000 line limit?', 'The comparison uses memory proportional to both sides multiplied together, so a limit keeps the page responsive.'],
  ],
};

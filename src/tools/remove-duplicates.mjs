export default {
  slug: 'remove-duplicate-lines', name: 'Remove Duplicate Lines', category: 'Text and security',
  h1: 'Remove duplicate lines',
  title: 'Remove Duplicate Lines Online: Dedupe and Sort a List',
  description: 'Remove duplicate lines from a list, with options to ignore case, trim spaces, drop blank lines and sort. Runs in your browser.',
  intro: 'Paste a list with one item per line and remove repeats. The first copy of each line is kept.',
  html: `<div class="cols">
<div><label for="in">Your list</label><textarea id="in" spellcheck="false">apple
banana
Apple
banana
cherry

cherry</textarea></div>
<div><label for="out">Result</label><textarea id="out" readonly spellcheck="false"></textarea></div>
</div>
<div class="row">
<label style="margin:0"><input type="checkbox" id="ic">Ignore case</label>
<label style="margin:0"><input type="checkbox" id="tr" checked>Trim spaces</label>
<label style="margin:0"><input type="checkbox" id="eb" checked>Remove blank lines</label>
<label style="margin:0"><input type="checkbox" id="so">Sort A to Z</label>
<button id="go">Remove duplicates</button><button class="ghost" data-copy="#out">Copy result</button>
</div>
<div id="msg" class="msg" role="status"></div>`,
  js: String.raw`
function run(){
  var ic=$('#ic').checked,tr=$('#tr').checked,eb=$('#eb').checked,so=$('#so').checked;
  var lines=$('#in').value.split(/\r?\n/),seen={},out=[];
  lines.forEach(function(l){
    var v=tr?l.trim():l;
    if(eb&&v==='')return;
    var key=ic?v.toLowerCase():v;
    if(Object.prototype.hasOwnProperty.call(seen,key))return;
    seen[key]=1;out.push(v);
  });
  if(so)out.sort(function(a,b){return a.localeCompare(b)});
  $('#out').value=out.join('\n');
  setMsg($('#msg'),(lines.length-out.length)+' lines removed, '+out.length+' kept',true);
}
$('#go').onclick=run;run();
`,
  about: [
    'Lists collected from spreadsheets, exports or notes often contain repeats. This tool keeps the first occurrence of each line and removes the rest, so the original order is preserved unless you choose to sort.',
    'Use <strong>Ignore case</strong> to treat Apple and apple as the same line. <strong>Trim spaces</strong> ignores spaces at the start and end of each line, which is a common reason lines look identical but are not. You can also drop blank lines and sort the result alphabetically.',
    'Everything runs in your browser, so email lists or other private data are not uploaded.',
  ],
  faq: [
    ['Which copy is kept?', 'The first one. Later copies are removed.'],
    ['Is the original order kept?', 'Yes, unless you tick Sort A to Z.'],
    ['How big a list can it handle?', 'Tens of thousands of lines work fine in a modern browser.'],
  ],
};

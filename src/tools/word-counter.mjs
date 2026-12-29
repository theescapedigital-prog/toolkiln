export default {
  slug: 'word-counter', name: 'Word and Character Counter', category: 'Text and security',
  h1: 'Word and character counter',
  title: 'Word Counter: Words, Characters, Sentences, Reading Time',
  description: 'Count words, characters, sentences, paragraphs and estimated reading time as you type. Free, private and runs in your browser.',
  intro: 'Type or paste text to see live counts for words, characters, sentences and reading time.',
  html: `<textarea id="in" aria-label="Text to count" spellcheck="true" style="min-height:220px" placeholder="Start typing or paste your text here"></textarea>
<div class="stat" style="margin-top:12px">
<div><b id="w">0</b>Words</div><div><b id="c">0</b>Characters</div><div><b id="cn">0</b>Without spaces</div>
<div><b id="s">0</b>Sentences</div><div><b id="p">0</b>Paragraphs</div><div><b id="r">0</b>Min to read</div>
</div>`,
  js: String.raw`
function go(){
  var t=$('#in').value,tt=t.trim();
  var w=tt?tt.split(/\s+/).length:0;
  $('#w').textContent=w;
  $('#c').textContent=t.length;
  $('#cn').textContent=t.replace(/\s/g,'').length;
  $('#s').textContent=tt?(tt.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g)||[]).length:0;
  $('#p').textContent=tt?tt.split(/\n\s*\n/).filter(function(x){return x.trim()}).length:0;
  $('#r').textContent=w?Math.max(1,Math.round(w/200)):0;
}
$('#in').addEventListener('input',go);go();
`,
  about: [
    'Word limits show up in essays, meta descriptions, social posts, product listings and application forms. This counter updates as you type and reports words, characters with and without spaces, sentences, paragraphs and reading time.',
    'Words are counted as groups of characters separated by whitespace. Reading time assumes about 200 words per minute, a common average for adults reading silently. Sentence counts rely on full stops, question marks and exclamation marks, so abbreviations can add extra sentences.',
    'Your text stays on your device and is not uploaded.',
  ],
  faq: [
    ['How are words counted?', 'Any run of characters separated by spaces or line breaks counts as one word. Hyphenated words count as one.'],
    ['How is reading time estimated?', 'Word count divided by 200 words per minute, rounded to the nearest minute with a minimum of one.'],
    ['Does it work for other languages?', 'Characters are counted for any language. Word counts work best for languages that separate words with spaces.'],
  ],
};

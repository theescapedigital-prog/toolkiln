export default {
  slug: 'unix-timestamp-converter', name: 'Unix Timestamp Converter', category: 'Developer',
  h1: 'Unix timestamp converter',
  title: 'Unix Timestamp Converter: Epoch to Date and Date to Epoch',
  description: 'Convert Unix timestamps (seconds or milliseconds) to readable dates and convert dates back to epoch time. Shows UTC, local time and the current timestamp.',
  intro: 'Convert between Unix epoch time and human-readable dates. Seconds and milliseconds are detected automatically.',
  html: `<div class="row"><strong>Current Unix time:</strong> <code id="now"></code> <button class="ghost" id="usenow">Use now</button></div>
<h2 style="margin-top:12px">Timestamp to date</h2>
<div class="row"><input type="text" id="ts" aria-label="Unix timestamp" placeholder="1700000000" style="max-width:260px"><button id="t2d">Convert</button></div>
<pre class="res" id="r1"></pre>
<h2 style="margin-top:12px">Date to timestamp</h2>
<div class="row"><input type="datetime-local" id="dt" aria-label="Date and time" style="max-width:260px"><button id="d2t">Convert</button></div>
<pre class="res" id="r2"></pre>`,
  js: String.raw`
var now=$('#now');
function tick(){now.textContent=Math.floor(Date.now()/1000)}
tick();setInterval(tick,1000);
$('#usenow').onclick=function(){$('#ts').value=Math.floor(Date.now()/1000);$('#t2d').click()};
function rel(ms){
  var d=ms-Date.now(),a=Math.abs(d)/1000,u='seconds';
  if(a>=86400){a/=86400;u='days'}else if(a>=3600){a/=3600;u='hours'}else if(a>=60){a/=60;u='minutes'}
  var n=Math.round(a);return d<0?n+' '+u+' ago':'in '+n+' '+u;
}
$('#t2d').onclick=function(){
  var v=$('#ts').value.trim(),r=$('#r1');
  if(!/^-?\d+(\.\d+)?$/.test(v)){r.textContent='Enter a number such as 1700000000';return;}
  var n=Number(v),ms=Math.abs(n)>=1e11?n:n*1000,d=new Date(ms);
  if(isNaN(d.getTime())){r.textContent='Out of range';return;}
  r.textContent='Unit detected: '+(Math.abs(n)>=1e11?'milliseconds':'seconds')+'\nUTC:   '+d.toISOString()+'\nLocal: '+d.toString()+'\nRelative: '+rel(ms);
};
$('#d2t').onclick=function(){
  var v=$('#dt').value,r=$('#r2');
  if(!v){r.textContent='Pick a date and time (interpreted in your local time zone).';return;}
  var d=new Date(v);
  r.textContent='Seconds:      '+Math.floor(d.getTime()/1000)+'\nMilliseconds: '+d.getTime()+'\nUTC:          '+d.toISOString();
};
`,
  about: [
    'Unix time counts the seconds since 1 January 1970 at 00:00:00 UTC, known as the epoch. Databases, logs, APIs and JWTs commonly store times this way because it is compact and independent of time zones.',
    'Paste a 10-digit number for seconds or a 13-digit number for milliseconds, and the tool shows the matching UTC date, your local date and how long ago or from now it is. The date picker works the other way and uses your device\'s time zone.',
    'Timestamps are always in UTC. Only the displayed local time changes with your time zone.',
  ],
  faq: [
    ['How do I know if a timestamp is in seconds or milliseconds?', 'Current times in seconds have 10 digits, and in milliseconds 13 digits. The tool treats values of 100 billion or more as milliseconds.'],
    ['What is the year 2038 problem?', 'Systems that store Unix time in a signed 32-bit integer overflow on 19 January 2038. Modern systems use 64-bit values.'],
    ['Does Unix time include leap seconds?', 'No. Every day is treated as exactly 86,400 seconds.'],
  ],
};

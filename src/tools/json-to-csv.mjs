export default {
  slug: 'json-to-csv', name: 'JSON to CSV Converter', category: 'Developer',
  h1: 'JSON to CSV converter',
  title: 'JSON to CSV Converter: Turn a JSON Array into a Spreadsheet',
  description: 'Convert a JSON array of objects into CSV that opens in Excel or Google Sheets. Handles quotes, commas and missing keys. Runs in your browser.',
  intro: 'Paste a JSON array of objects to get CSV you can open in a spreadsheet.',
  html: `<div class="cols">
<div><label for="in">JSON array</label><textarea id="in" spellcheck="false">[{"name":"Asha","city":"Kochi","note":"likes, commas"},{"name":"Ravi","city":"Pune"}]</textarea></div>
<div><label for="out">CSV</label><textarea id="out" readonly spellcheck="false"></textarea></div>
</div>
<div class="row"><button id="go">Convert</button>
<label for="sep" style="margin:0 0 0 8px">Separator</label>
<select id="sep"><option value=",">Comma</option><option value=";">Semicolon</option><option value="&#9;">Tab</option></select>
<label style="margin:0"><input type="checkbox" id="fp">Protect against spreadsheet formulas</label>
<button class="ghost" data-copy="#out">Copy CSV</button></div>
<div id="msg" class="msg" role="status"></div>`,
  js: String.raw`
var i=$('#in'),o=$('#out'),m=$('#msg');
function cell(v,sep){
  if(v===null||v===undefined)return '';
  if(typeof v==='object')v=JSON.stringify(v);
  v=String(v);
  if($('#fp').checked&&/^[=+\-@\t\r]/.test(v)&&!/^-?\d+(\.\d+)?$/.test(v))v="'"+v;
  return (v.indexOf(sep)>=0||/["\n\r]/.test(v))?'"'+v.replace(/"/g,'""')+'"':v;
}
function run(){
  var data,sep=$('#sep').value;
  try{data=JSON.parse(i.value)}catch(e){o.value='';setMsg(m,'Invalid JSON: '+e.message,false);return;}
  if(!Array.isArray(data))data=[data];
  if(!data.length||data.some(function(r){return r===null||typeof r!=='object'||Array.isArray(r)})){
    o.value='';setMsg(m,'Provide an array of objects, for example [{"a":1},{"a":2}].',false);return;
  }
  var keys=[];
  data.forEach(function(r){Object.keys(r).forEach(function(k){if(keys.indexOf(k)<0)keys.push(k)})});
  var lines=[keys.map(function(k){return cell(k,sep)}).join(sep)];
  data.forEach(function(r){lines.push(keys.map(function(k){return cell(r[k],sep)}).join(sep))});
  o.value=lines.join('\n');
  setMsg(m,data.length+' rows, '+keys.length+' columns',true);
}
$('#go').onclick=run;$('#fp').addEventListener('change',run);run();
`,
  about: [
    'APIs return JSON, but spreadsheets and many reporting tools expect CSV. This converter takes an array of objects and writes one row per object, with one column for every key found anywhere in the array.',
    'Values that contain the separator, quotes or line breaks are wrapped in quotes, and quotes inside them are doubled, as the CSV standard requires. Objects or lists nested inside a value are written as JSON text in that cell. Missing keys become empty cells.',
    'Paste the CSV into a file ending in .csv, or straight into Google Sheets. Excel in some regions expects a semicolon separator, which you can choose above.',
  ],
  faq: [
    ['What shape of JSON works?', 'An array of flat objects, like [{"a":1},{"a":2}]. A single object is treated as one row.'],
    ['What happens to nested data?', 'Nested objects and lists are written as JSON text in a single cell.'],
    ['Is it safe to open the CSV in a spreadsheet?', 'A value that starts with =, +, - or @ can be run as a formula by Excel or Google Sheets. If the data comes from people you do not trust, tick "Protect against spreadsheet formulas", which puts an apostrophe in front of such text values.'],
    ['Why do accented characters look wrong in Excel?', 'Save the file as UTF-8, or import it with the UTF-8 option, because Excel may guess the wrong encoding.'],
  ],
};

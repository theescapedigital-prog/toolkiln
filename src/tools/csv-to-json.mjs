export default {
  slug: 'csv-to-json', name: 'CSV to JSON Converter', category: 'Developer',
  h1: 'CSV to JSON converter',
  title: 'CSV to JSON Converter: Turn Spreadsheet Data into JSON',
  description: 'Convert CSV text into a JSON array of objects. Handles quoted fields, commas inside values and custom separators. Runs in your browser.',
  intro: 'Paste CSV copied from a spreadsheet to get a JSON array you can use in code or an API.',
  html: `<div class="cols">
<div><label for="in">CSV</label><textarea id="in" spellcheck="false">name,city,note
Asha,Kochi,"likes, commas"
Ravi,Pune,</textarea></div>
<div><label for="out">JSON</label><textarea id="out" readonly spellcheck="false"></textarea></div>
</div>
<div class="row">
<label for="sep" style="margin:0">Separator</label>
<select id="sep"><option value=",">Comma</option><option value=";">Semicolon</option><option value="&#9;">Tab</option></select>
<label style="margin:0"><input type="checkbox" id="hd" checked>First row is the header</label>
<label style="margin:0"><input type="checkbox" id="nm">Convert numbers and true/false</label>
<button id="go">Convert</button><button class="ghost" data-copy="#out">Copy JSON</button>
</div>
<div id="msg" class="msg" role="status"></div>`,
  js: String.raw`
function parse(text,sep){
  var rows=[],row=[],cur='',q=false,k=0;
  while(k<text.length){
    var c=text.charAt(k);
    if(q){
      if(c==='"'){if(text.charAt(k+1)==='"'){cur+='"';k++}else q=false}
      else cur+=c;
    }else if(c==='"'){q=true}
    else if(c===sep){row.push(cur);cur=''}
    else if(c==='\n'||c==='\r'){
      if(c==='\r'&&text.charAt(k+1)==='\n')k++;
      row.push(cur);rows.push(row);row=[];cur='';
    }else cur+=c;
    k++;
  }
  if(cur!==''||row.length){row.push(cur);rows.push(row)}
  return {rows:rows,open:q};
}
function conv(v,on){
  if(!on)return v;
  if(v==='true')return true;
  if(v==='false')return false;
  if(/^-?\d+(\.\d+)?$/.test(v)&&!/^0\d/.test(v))return Number(v);
  return v;
}
function run(){
  var r=parse($('#in').value.replace(/^\uFEFF/,'').trim(),$('#sep').value),m=$('#msg'),o=$('#out');
  if(r.open){o.value='';setMsg(m,'A quoted value is not closed. Check for a missing quote.',false);return;}
  var rows=r.rows.filter(function(x){return !(x.length===1&&x[0]==='')});
  if(!rows.length){o.value='';setMsg(m,'Paste some CSV first.',false);return;}
  var nm=$('#nm').checked,out;
  if($('#hd').checked){
    var h=rows[0];
    out=rows.slice(1).map(function(x){var ob={};h.forEach(function(k,i){ob[k]=conv(x[i]===undefined?'':x[i],nm)});return ob});
  }else out=rows.map(function(x){return x.map(function(v){return conv(v,nm)})});
  o.value=JSON.stringify(out,null,2);
  setMsg(m,out.length+' rows converted',true);
}
$('#go').onclick=run;run();
`,
  about: [
    'CSV is the simplest way to export a table from Excel or Google Sheets. JSON is what most web code and APIs expect. This converter reads CSV and produces a JSON array with one object per row, using the header row as the keys.',
    'It follows the usual CSV rules: values containing the separator, quotes or line breaks are wrapped in double quotes, and a quote inside a quoted value is written twice. If your file uses semicolons or tabs, choose that separator.',
    'Tick the number option to turn values like 42 and true into real numbers and booleans. Leave it off if you need to keep codes such as 007 as text. Values beginning with 0 are always kept as text.',
  ],
  faq: [
    ['What if my CSV has no header row?', 'Untick "First row is the header" and you will get an array of arrays instead.'],
    ['Why are my numbers in quotes?', 'By default every value is text. Tick the number option to convert numbers and true/false.'],
    ['Is my data uploaded?', 'No. Conversion runs in your browser.'],
  ],
};

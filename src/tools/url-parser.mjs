export default {
  slug: 'url-parser', name: 'URL Parser and Query String Viewer', category: 'Developer',
  h1: 'URL parser and query string viewer',
  title: 'URL Parser: Break a URL into Parts and Query Parameters',
  description: 'Split any URL into protocol, host, path, query parameters and fragment. Shows decoded parameter values. Runs in your browser.',
  intro: 'Paste a URL to see each part and every query parameter, decoded.',
  html: `<label for="in">URL</label>
<input type="text" id="in" value="https://shop.example.com:8080/products/shoes?color=red&size=42&q=caf%C3%A9%20au%20lait#reviews" spellcheck="false">
<div id="msg" class="msg" role="status"></div>
<div id="parts"></div>
<div id="params"></div>`,
  js: String.raw`
var inp=$('#in'),m=$('#msg');
function el(tag,txt){var e=document.createElement(tag);e.textContent=txt;return e}
function go(){
  var parts=$('#parts'),params=$('#params');
  parts.textContent='';params.textContent='';
  var u;
  try{u=new URL(inp.value.trim())}catch(e){setMsg(m,'Enter a full URL starting with http:// or https://',false);return;}
  setMsg(m,'Parsed',true);
  var rows=[['Protocol',u.protocol],['Host',u.hostname],['Port',u.port||'(default)'],['Path',u.pathname],['Query',u.search||'(none)'],['Fragment',u.hash||'(none)'],['Username',u.username||'(none)']];
  var t=document.createElement('table');t.style.width='100%';t.style.borderCollapse='collapse';
  rows.forEach(function(r){
    var tr=document.createElement('tr');
    var a=el('td',r[0]);a.style.cssText='padding:6px 10px;color:var(--muted);width:120px;border-bottom:1px solid var(--line)';
    var b=el('td',r[1]);b.style.cssText='padding:6px 10px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;word-break:break-all;border-bottom:1px solid var(--line)';
    tr.appendChild(a);tr.appendChild(b);t.appendChild(tr);
  });
  parts.appendChild(t);
  var h=el('h2','Query parameters');h.style.marginTop='20px';params.appendChild(h);
  var any=false;
  u.searchParams.forEach(function(v,k){
    any=true;
    var d=document.createElement('pre');d.className='res';d.textContent=k+' = '+v;params.appendChild(d);
  });
  if(!any)params.appendChild(el('p','No query parameters.'));
}
inp.addEventListener('input',go);go();
`,
  about: [
    'A URL has several parts: the protocol (https), the host (example.com), an optional port, the path, the query string that starts with a question mark, and an optional fragment after a hash. Long tracking links and redirects can be hard to read, so this tool splits them up.',
    'Each query parameter is shown on its own line with percent-encoding removed, so <code>caf%C3%A9</code> reads as <code>café</code>. This helps when debugging campaign links, API calls and redirect problems.',
    'The tool only reads the URL you paste. It does not open it or send it anywhere.',
  ],
  faq: [
    ['Why do I need to include https://?', 'The parser needs a protocol to tell where the address starts. Add https:// to the front if it is missing.'],
    ['What if a parameter appears twice?', 'Each copy is listed separately in the order it appears.'],
    ['Does it follow redirects?', 'No. It only splits the text you paste.'],
  ],
};

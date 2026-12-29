export default {
  slug: 'color-converter', name: 'Color Converter (HEX, RGB, HSL)', category: 'Website and SEO',
  h1: 'HEX, RGB and HSL color converter',
  title: 'Color Converter: HEX to RGB to HSL Online',
  description: 'Convert colors between HEX, RGB and HSL and see a live preview. Accepts 3 or 6 digit HEX, rgb() and hsl() values. Runs in your browser.',
  intro: 'Type a color in any format to see it as HEX, RGB and HSL.',
  html: `<div class="row">
<input type="text" id="in" value="#0f6b5b" spellcheck="false" style="max-width:260px" aria-label="Color value">
<input type="color" id="pick" value="#0f6b5b" aria-label="Pick a color" style="width:48px;height:40px;padding:2px">
</div>
<div id="msg" class="msg" role="status"></div>
<div id="sw" style="height:70px;border-radius:10px;border:1px solid var(--line);margin:8px 0"></div>
<div id="res"></div>`,
  js: String.raw`
var inp=$('#in'),m=$('#msg');
function hex2rgb(h){
  h=h.replace('#','');
  if(h.length===3)h=h.split('').map(function(c){return c+c}).join('');
  if(!/^[0-9a-fA-F]{6}$/.test(h))return null;
  return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];
}
function rgb2hsl(r,g,b){
  r/=255;g/=255;b/=255;
  var mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2,d=mx-mn;
  if(d){
    s=l>0.5?d/(2-mx-mn):d/(mx+mn);
    if(mx===r)h=((g-b)/d+(g<b?6:0));else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;
    h*=60;
  }
  return [Math.round(h),Math.round(s*100),Math.round(l*100)];
}
function hsl2rgb(h,s,l){
  s/=100;l/=100;
  var c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),mm=l-c/2,r=0,g=0,b=0;
  if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}
  return [Math.round((r+mm)*255),Math.round((g+mm)*255),Math.round((b+mm)*255)];
}
function parse(v){
  v=v.trim();
  var mt;
  if(/^#?[0-9a-fA-F]{3}$|^#?[0-9a-fA-F]{6}$/.test(v))return hex2rgb(v);
  if((mt=v.match(/^rgb\(\s*(\d{1,3})\s*[, ]\s*(\d{1,3})\s*[, ]\s*(\d{1,3})\s*\)$/i))){
    var a=[+mt[1],+mt[2],+mt[3]];return a.every(function(n){return n<=255})?a:null;
  }
  if((mt=v.match(/^hsl\(\s*(\d{1,3})\s*[, ]\s*(\d{1,3})%\s*[, ]\s*(\d{1,3})%\s*\)$/i))){
    if(+mt[1]>360||+mt[2]>100||+mt[3]>100)return null;
    return hsl2rgb(+mt[1],+mt[2],+mt[3]);
  }
  return null;
}
function hex(rgb){return '#'+rgb.map(function(n){return ('0'+n.toString(16)).slice(-2)}).join('')}
function row(label,val,id){
  var d=document.createElement('div'),l=document.createElement('label'),r=document.createElement('div'),p=document.createElement('pre'),b=document.createElement('button');
  l.textContent=label;r.className='row';r.style.marginTop='0';
  p.className='res';p.id=id;p.style.flex='1';p.style.margin='0';p.textContent=val;
  b.className='ghost';b.setAttribute('data-copy','#'+id);b.textContent='Copy';b.setAttribute('aria-label','Copy '+label);
  r.appendChild(p);r.appendChild(b);d.appendChild(l);d.appendChild(r);
  return d;
}
function go(){
  var rgb=parse(inp.value);
  if(!rgb){setMsg(m,'Use a value like #0f6b5b, rgb(15, 107, 91) or hsl(170, 75%, 24%).',false);return;}
  setMsg(m,'Valid color',true);
  var hsl=rgb2hsl(rgb[0],rgb[1],rgb[2]);
  $('#sw').style.background=hex(rgb);
  $('#pick').value=hex(rgb);
  var res=$('#res');res.textContent='';
  res.appendChild(row('HEX',hex(rgb),'c1'));
  res.appendChild(row('RGB','rgb('+rgb.join(', ')+')','c2'));
  res.appendChild(row('HSL','hsl('+hsl[0]+', '+hsl[1]+'%, '+hsl[2]+'%)','c3'));
}
inp.addEventListener('input',go);
$('#pick').addEventListener('input',function(){inp.value=this.value;go()});
go();
`,
  about: [
    'Colors on the web are written in several formats. HEX (<code>#0f6b5b</code>) is compact and common in design files. RGB (<code>rgb(15, 107, 91)</code>) gives the red, green and blue amounts from 0 to 255. HSL (<code>hsl(170, 75%, 24%)</code>) describes hue, saturation and lightness, which makes it easier to make a color lighter or darker.',
    'Type a value in any of these formats, or use the picker, and the tool shows all three along with a preview swatch. HSL values are rounded to whole numbers, so converting back and forth can differ by a point or so.',
    'This tool does not check contrast between two colors. For text on a background, aim for a contrast ratio of at least 4.5 to 1.',
  ],
  faq: [
    ['Can I use 3 digit HEX?', 'Yes. #0af is expanded to #00aaff.'],
    ['Does it support alpha (transparency)?', 'Not yet. Only opaque colors are converted.'],
    ['Why do my values differ by one?', 'HSL and RGB are rounded to whole numbers, so tiny differences are normal.'],
  ],
};

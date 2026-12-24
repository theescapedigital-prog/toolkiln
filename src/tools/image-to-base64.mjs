export default {
  slug: 'image-to-base64', name: 'Image to Base64 Converter', category: 'Developer',
  h1: 'Image to Base64 data URI converter',
  title: 'Image to Base64: Convert a Picture to a Data URI Online',
  description: 'Convert an image file to a Base64 data URI for use in HTML or CSS. The file is read in your browser and never uploaded.',
  intro: 'Choose an image to get a Base64 data URI you can paste into HTML, CSS or JSON. Your file stays on your device.',
  html: `<div class="row"><input type="file" id="f" accept="image/*" aria-label="Choose an image"></div>
<div id="msg" class="msg" role="status"></div>
<div id="prev" style="margin:8px 0"></div>
<label for="out">Data URI</label>
<textarea id="out" readonly spellcheck="false" style="min-height:150px"></textarea>
<div class="row"><button data-copy="#out">Copy data URI</button><button class="ghost" id="html">Copy as HTML img tag</button><button class="ghost" id="css">Copy as CSS background</button></div>`,
  js: String.raw`
var out=$('#out'),m=$('#msg');
$('#f').addEventListener('change',function(){
  var f=this.files[0];
  out.value='';$('#prev').textContent='';
  if(!f)return;
  if(f.type.indexOf('image/')!==0){setMsg(m,'Please choose an image file.',false);return;}
  var rd=new FileReader();
  rd.onload=function(){
    out.value=rd.result;
    var img=document.createElement('img');
    img.src=rd.result;img.alt='Preview';img.style.maxWidth='200px';img.style.maxHeight='140px';
    $('#prev').appendChild(img);
    var kb=Math.round(f.size/1024),b64=Math.round(rd.result.length/1024);
    setMsg(m,f.name+': '+kb+' KB file, '+b64+' KB as text'+(f.size>100*1024?'. Large images are better served as normal files.':''),f.size<=100*1024);
  };
  rd.onerror=function(){setMsg(m,'Could not read that file.',false)};
  rd.readAsDataURL(f);
});
$('#html').onclick=function(){if(out.value)copyText('<img src="'+out.value+'" alt="">',this)};
$('#css').onclick=function(){if(out.value)copyText('background-image: url("'+out.value+'");',this)};
`,
  about: [
    'A data URI stores a file directly inside text, in the form <code>data:image/png;base64,...</code>. Placing a small image inline saves a separate request to the server, which can help for tiny icons, email templates and single-file pages.',
    'Base64 text is about one third larger than the original file, and inline images cannot be cached separately by the browser. Use data URIs for images under roughly 10 KB. Serve larger pictures as normal files.',
    'The file is read by your browser and is not uploaded anywhere.',
  ],
  faq: [
    ['Which formats work?', 'Any image your browser can read, including PNG, JPEG, GIF, WebP and SVG.'],
    ['Why is the text so long?', 'Base64 represents every 3 bytes of the image as 4 characters, so the text is about 33 percent larger than the file.'],
    ['Is my image uploaded?', 'No. It is read in your browser only.'],
  ],
};

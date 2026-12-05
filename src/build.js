const fs=require('fs'),path=require('path');
const book=require('./book.js');
if(!book.has('icons.json')){
  console.error(book.file('icons.json')+" is missing \u2014 it is generated. Run `make` (or `node src/assemble.js`) first.");
  process.exit(1);
}
const D=JSON.parse(fs.readFileSync(book.file('icons.json'),'utf8'));
const css=fs.readFileSync(__dirname+'/page.css','utf8');
const app=fs.readFileSync(__dirname+'/app.js','utf8');

// fonts
const faces=JSON.parse(fs.readFileSync(__dirname+'/spectral_keep.json','utf8')).map(function(f){ return Object.assign({},f,{path: __dirname+'/'+f.path.replace(/^src\//,'')}); });
const fontCss=faces.map(f=>`@font-face{font-family:'Spectral';font-style:${f.style};font-weight:${f.weight};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(f.path).toString('base64')}) format('woff2');unicode-range:${f.ur};}`).join('\n');

// images
const IMG={};
const missing=[];
for(const [k,v] of Object.entries(D.images)){
  const p=__dirname+'/img/'+v.file;
  if(!fs.existsSync(p)){ missing.push(v.file); continue; }
  IMG[k]='data:image/webp;base64,'+fs.readFileSync(p).toString('base64');
}
// A page that silently drops icons is the one failure this project cannot ship: refuse to
// write it rather than emit a reader with holes where the icons should be.
if(missing.length){
  console.error('MISSING IMAGE FILES in src/img/ ('+missing.length+'):');
  missing.forEach(f=>console.error('  '+f));
  process.exit(1);
}

// attributions. The reader-supplied icon is kept out of the Commons list — it has no Commons
// page and no licence to state — but the prose above the list promises "one exception noted
// below", so it is named in its own line after the list rather than left unmentioned.
const userKeys=Object.keys(D.images).filter(k=>D.images[k].license==='user-supplied');
const whereShown=k=>(D.passages.find(p=>(p.imgs||[]).includes(k))||{}).range||'';
const userNote=userKeys.length
  ? `<p style="margin-top:14px">The exception is ${userKeys.map(k=>esc(D.images[k].label)
      +(whereShown(k)?' at '+esc(whereShown(k)):'')).join(', ')}: supplied by the reader, `
    +`not taken from Wikimedia Commons or the BnF&rsquo;s Gallica.</p>`
  : '';
// Two sentences of the footer describe things a reader may not have yet: galleries of several
// icons of one scene, and type icons. They used to be printed unconditionally with Matthew's
// examples in them, so John's footer named Matthew's galleries and a book with no icons at all
// would claim both. Print each only when this reader really has them, with this book's own
// examples from book.json.
const hasGallery=D.passages.some(p=>(p.imgs||[]).length>1);
const hasTypeIcon=D.passages.some(p=>p.tier==='b');
const galleryClause=hasGallery&&book.galleryExample
  ? `Where the Church has painted a scene more than once, this reader shows several of its icons
  side by side — ${book.galleryExample} — and each one carries its own
  reading saying where it was made and what it does differently. ` : '';
const typeClause=hasTypeIcon&&book.typeExample
  ? `A few
  passages carry an icon the Church attaches to them without depicting their verses (${book.typeExample}); each of those says
  so on the card.` : '';
const attribs=Object.values(D.images).filter(i=>i.license!=='user-supplied')
  .sort((a,b)=>a.title.localeCompare(b.title))
  .map(i=>`<li>${esc(i.title)}${i.date?' · '+esc(i.date):''}${i.artist?' · '+esc(i.artist):''} · ${esc(i.license)}${i.page?` · <a href="${i.page}" target="_blank" rel="noopener">${i.origin==='gallica'?'Source gallica.bnf.fr / BnF':'Commons'}</a>`:''}</li>`).join('\n');
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

// Every reader links to the other three and to the landing page, so opening one Gospel
// doesn't strand a reader with no way back or across — all relative, so it works both hosted
// and opened locally as long as the sibling files sit in the same folder, exactly how the
// project ships them (see HANDOFF.md, Status, "Website" and "Cross-reader navigation").
const ALL_BOOKS=['matthew','mark','luke','john'];
const booklinksHtml=ALL_BOOKS.map(id=>{
  if(id===book.id) return `<span class="cur" aria-current="page">${esc(book.name)}</span>`;
  const m=JSON.parse(fs.readFileSync(__dirname+'/books/'+id+'/book.json','utf8'));
  return `<a href="../${id}/">${esc(m.name)}</a>`;
}).join('\n      ');
const jsonSafe=o=>JSON.stringify(o).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');

const html=`<!DOCTYPE html>
<html lang="en">
<head>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-PHXD9JJ7JR"></script>
<script>
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','G-PHXD9JJ7JR');
</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23f2ece0'/%3E%3Cpath d='M16 4v24M9 10h14M11 16h10M12 22h8' stroke='%23a8792c' stroke-width='2.4' fill='none'/%3E%3C/svg%3E">
<title>${book.title} in Icons · Biblicon</title>
<style>
${fontCss}
${css}
</style>
</head>
<body>
<div class="wrap">
<header>
  <a class="marklink" href="../" aria-label="All four Gospels" title="All four Gospels">
  <svg class="mark" viewBox="0 0 24 24" fill="none" stroke="#a8792c" stroke-width="1.6" aria-hidden="true">
    <path d="M12 2v20M6 7h12M8.5 12h7M9.5 17.5h5"/></svg></a>
  <h1>The Gospel of <em>${book.name}</em></h1>
  <span class="badge">${book.chapters} Chapters · King James Version</span>
  <button class="menubtn" id="menubtn" aria-controls="rail" aria-expanded="false" aria-label="Chapters and progress">
    <span class="burger" aria-hidden="true"></span><span id="mchap">Ch 1</span><span class="mpct" id="mpct">0%</span></button>
  <div class="hprog" aria-hidden="true"><i id="hbar" style="width:0%"></i></div>
</header>
<div class="railscrim" id="railscrim"></div>

<div class="layout">
  <aside id="rail">
    <h2>Reading ${book.name}</h2>
    <div class="sub">All ${book.chapters} chapters · with the icons of the Church</div>
    <div class="progress"><i id="bar" style="width:0%"></i></div>
    <div class="pctline" id="pct">0% through the reading</div>
    <div class="lab" style="margin-bottom:7px">How to read</div>
    <div class="modes">
      <button data-mode="text" aria-pressed="true">Text leads</button>
      <button data-mode="icons" aria-pressed="false">Icons lead</button>
    </div>
    <div class="lab" style="margin-bottom:6px">Chapters · open to see its icons</div>
    <div class="chapters" id="chapters"></div>
    <div class="railnote" id="railnote">The menu follows you as you read; open a chapter to see its icons.</div>
    <div class="booknav">
      <div class="lab" style="margin-bottom:8px">Other Gospels</div>
      <a class="home" href="../">☨&nbsp; All four Gospels</a>
      <div class="booklinks">
      ${booklinksHtml}
      </div>
      <a class="savelink" href="index.html" download="${esc(book.reader)}">⇩ Download this reader to keep offline</a>
    </div>
  </aside>

  <main>
    <div class="mast">
      <div class="kicker">${book.greek}</div>
      <h2>${book.title}</h2>
      <p id="modehint">King James Version · open an icon for its story, the Fathers &amp; its meaning</p>
      <div class="orn"><span></span>☨<span></span></div>
    </div>
    <div id="stream"></div>
    <div class="endorn">· ☨ ·</div>
  </main>
</div>

<footer><div class="inner">
  <h4>About this reader</h4>
  <p>The gospel text is the King James Version. ${book.catenaLong} The icons and frescoes are${userKeys.length?', with one exception noted below,':''} public-domain or
  freely-licensed photographs of Byzantine, Athonite, Serbian, Sicilian-Byzantine and Russian works.
  ${galleryClause}Every icon shown for a passage
  depicts that passage&rsquo;s own scene, and no image appears under two passages. Orthodox
  iconography is built on the feast cycle, the miracles and the saints, and it has no scene-icon
  for most of the parables and teaching passages: those passages are given as plain text
  rather than illustrated with a general image of Christ that would misrepresent them. ${typeClause}</p>
  <h4 style="margin-top:26px">Images</h4>
  <ul>
${attribs}
  </ul>
${userNote}
</div></footer>
<div class="scrim" id="scrim" style="display:none"></div>
</div>
<script>
// Hosted (biblicon.ca), these links are clean ("../", "../mark/") so the address bar never shows
// a filename. Opened locally with no server, file:// URLs don't resolve a bare folder to its
// index.html the way a web server does, so this appends the filename back on for that case only.
if(location.protocol==='file:'){
  document.querySelectorAll('.marklink,.home,.booklinks a').forEach(function(a){
    a.setAttribute('href',a.getAttribute('href')+'index.html');
  });
}
</script>
<script>window.__DATA__=${jsonSafe(D)};window.__IMG__=${jsonSafe(IMG)};</script>
<script>
${app}
</script>
</body>
</html>`;
const out=process.argv[2]||path.join(__dirname,'..',book.id,'index.html');
fs.mkdirSync(path.dirname(out),{recursive:true});
// The owner asked for no em dashes anywhere on the site (2026-09-27). The authored prose in
// src/books/ uses them freely, so they come out here, on the way to the page, rather than by
// rewriting every source file: after a sentence mark the dash just becomes a space, anywhere
// else a comma, which is what a parenthetical or appositive dash reads as. The patristic
// quotations and the KJV text carry none, so nothing quoted verbatim is touched.
const clean=html.replace(/([?!.:;,])[ \t]*—[ \t]*/g,'$1 ').replace(/[ \t]*—[ \t]*/g,', ').replace(/&mdash;|&#8212;|&#x2014;/g,',');
fs.writeFileSync(out,clean);
console.log('wrote',out,(fs.statSync(out).size/1048576).toFixed(2)+' MB','images',Object.keys(IMG).length);

const $=q=>document.querySelector(q), c=content, list=$('#games');
let lang=location.hash==='#lang-en'?'en':location.hash==='#lang-ru'?'ru':navigator.language.startsWith('ru')?'ru':'en', selected=route();
function route(){return Math.max(0,c.games.findIndex(g=>g.id===new URLSearchParams(location.search).get('game')))}
window.onpopstate=()=>select(route(),false);
$('h1').textContent=c.title;
$('#logo img').src=c.logo;
$('#logo').href=$('#support').href=c.boosty;
$('#feedback').href=c.issues;
$('#download').href=c.download;

function select(i,push=true){
 if(push&&i!==selected)history.pushState(null,'','?game='+c.games[i].id+'#lang-'+lang);
 selected=i;
 document.title=c.games[i].id+' · '+c.title;
 const row=list.children[i];
 if(row.offsetTop<list.scrollTop)list.scrollTop=row.offsetTop;
 else if(row.offsetTop+row.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=row.offsetTop+row.offsetHeight-list.clientHeight;
 const game=c.games[i];
 [...list.children].forEach((el,j)=>el.setAttribute('aria-pressed',j===i));
 $('aside b').textContent=game.id;
 const note=$('aside span'),label='SADX Steam Conversion',text=game[lang];
 if(game.installer&&text.includes(label)){
  const index=text.indexOf(label),link=document.createElement('a');
  link.href=game.installer;link.target='_blank';link.rel='noopener noreferrer';link.textContent=label;
  note.replaceChildren(document.createTextNode(text.slice(0,index)),link,document.createTextNode(text.slice(index+label.length)));
 }else note.textContent=text;
 gallery(game.id);controls();
}
function move(step){
 const i=Math.max(0,Math.min(c.games.length-1,selected+step));
 select(i);list.children[i].focus({preventScroll:true});
 list.children[i].scrollIntoView({block:'nearest'});
}
$('#prev').onclick=()=>move(-1);
$('#next').onclick=()=>move(1);
list.onkeydown=e=>{if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();move(e.key==='ArrowDown'?1:-1)}};
c.games.forEach((g,i)=>{
 const b=document.createElement('button');
 for(const text of [String(i+1).padStart(2,'0'),g.name,g.id,'›']){
  const s=document.createElement('span');s.textContent=text;b.append(s);
 }
 b.onclick=()=>select(i);list.append(b);
});
function youtube(src){
 let url;
 try{url=new URL(src)}catch{return null}
 const host=url.hostname.replace(/^(www|m)\./,'');
 const parts=url.pathname.split('/');
 const id=host==='youtu.be'?parts[1]:
   ['youtube.com','youtube-nocookie.com'].includes(host)?
   (['embed','shorts','live'].includes(parts[1])?parts[2]:url.searchParams.get('v')):null;
 return id&&/^[A-Za-z0-9_-]{11}$/.test(id)?id:null;
}
function player(clip,full){
 const id=youtube(clip.src);
 if(id){
  if(!full){
   const img=document.createElement('img');
   img.alt=clip[lang];img.src=clip.poster||'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';return img;
  }
  const frame=document.createElement('iframe');
  frame.title=clip[lang];frame.allowFullscreen=true;
  frame.referrerPolicy='strict-origin-when-cross-origin';
  frame.allow='autoplay; encrypted-media; picture-in-picture';
  frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1';
  return frame;
 }
 const video=/\.(mp4|webm)$/i.test(clip.src);
 const el=document.createElement(video?'video':'img');
 if(video){el.muted=true;el.playsInline=true;el.loop=true;el.controls=full;el.autoplay=full||!matchMedia('(prefers-reduced-motion: reduce)').matches}
 else el.alt=clip[lang];
 el.src=clip.src;return el;
}
const modal=$('dialog');
$('#close').onclick=()=>modal.close();
modal.onclose=()=>$('dialog div').replaceChildren();
let downloads=null;
function showDownloads(){
 if(downloads!==null)$('#count').textContent=(lang==='ru'?'Скачивания с GitHub, включая обновления — ':'GitHub downloads including updates — ')+downloads.toLocaleString(lang);
}
function render(){
 showDownloads();
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=c[lang][el.dataset.t]);
 $('#logo').title=c[lang].support;
 for(const id of ['ru','en']){
  const b=$('#'+id);b.setAttribute('aria-pressed',lang===id);
  b.onclick=()=>{lang=id;history.replaceState(null,'','#lang-'+lang);render()};
 }
 select(selected,false);controls();
}
function gallery(id){
 $('h2').textContent=id+' / '+c[lang].gallery;
 rail.replaceChildren();rail.scrollLeft=0;
 c.clips[id].forEach((clip,i)=>{
  const b=document.createElement('button'), caption=document.createElement('span');
  caption.textContent='0'+(i+1)+'  /  '+clip[lang]+'  ↗';b.title=c[lang].zoom;
  b.append(player(clip,false),caption);
  if(youtube(clip.src)||b.firstChild.tagName==='VIDEO')b.className='play';
  b.onclick=()=>{$('dialog div').replaceChildren(player(clip,true));modal.showModal()};
  $('#media').append(b);
 });
}
const rail=$('#media'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches;
const index=()=>Math.round(rail.scrollLeft/rail.clientWidth)||0;
function controls(){
 $('#position').textContent=(index()+1)+' / '+rail.children.length;
 $('#auto').textContent=lang==='ru'?(paused?'Запустить':'Пауза'):(paused?'Play':'Pause');
 $('#left').ariaLabel=lang==='ru'?'Назад':'Previous';
 $('#right').ariaLabel=lang==='ru'?'Вперёд':'Next';
}
function slide(step){
 const n=rail.children.length;
 rail.scrollTo({left:((index()+step+n)%n)*rail.clientWidth,behavior:reduced.matches?'instant':'smooth'});
}
rail.onscroll=controls;
$('#left').onclick=()=>slide(-1);
$('#right').onclick=()=>slide(1);
$('#auto').onclick=()=>{paused=!paused;controls()};
rail.onkeydown=e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault();rail.children[(index()+(e.key==='ArrowRight'?1:-1)+rail.children.length)%rail.children.length].focus();
 }
};
setInterval(()=>{
 if(!paused&&!modal.open&&!document.hidden&&!rail.matches(':hover,:focus-within'))slide(1);
},6000);
render();
(async()=>{
 let total=0;
 for(let page=1;;page++){
  const r=await fetch('https://api.github.com/repos/Smelt1993/Sonic-VR-Launcher/releases?per_page=100&page='+page);
  if(!r.ok)return;
  const releases=await r.json();
  for(const release of releases)for(const asset of release.assets)
   if(/\.exe$/i.test(asset.name))total+=asset.download_count;
  if(releases.length<100)break;
 }
 downloads=total;showDownloads();
 $('#count').hidden=false;
})().catch(()=>{});




const $=q=>document.querySelector(q), c=content, list=$('#games');
let lang=location.hash==='#lang-en'?'en':location.hash==='#lang-ru'?'ru':navigator.language.startsWith('ru')?'ru':'en', selected=0;
$('h1').textContent=c.title;
$('#logo img').src=c.logo;
$('#logo').href=$('#support').href=c.boosty;
$('#feedback').href=c.issues;
$('#download').href=c.download;

function select(i){
 selected=i;
 const game=c.games[i];
 [...list.children].forEach((el,j)=>el.setAttribute('aria-pressed',j===i));
 $('aside b').textContent=game.id;
 const note=$('aside span'),label='SADX Steam Conversion',text=game[lang];
 if(game.installer&&text.includes(label)){
  const index=text.indexOf(label),link=document.createElement('a');
  link.href=game.installer;link.target='_blank';link.rel='noopener noreferrer';link.textContent=label;
  note.replaceChildren(document.createTextNode(text.slice(0,index)),link,document.createTextNode(text.slice(index+label.length)));
 }else note.textContent=text;
 gallery(game.id);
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
function render(){
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=c[lang][el.dataset.t]);
 $('#logo').title=c[lang].support;
 for(const id of ['ru','en']){
  const b=$('#'+id);b.setAttribute('aria-pressed',lang===id);
  b.onclick=()=>{lang=id;history.replaceState(null,'','#lang-'+lang);render()};
 }
 select(selected);
}
function gallery(id){
 $('h2').textContent=id+' / '+c[lang].gallery;
 $('#media').replaceChildren();
 c.clips[id].forEach((clip,i)=>{
  const b=document.createElement('button'), caption=document.createElement('span');
  caption.textContent='0'+(i+1)+'  /  '+clip[lang]+'  ↗';b.title=c[lang].zoom;
  b.append(player(clip,false),caption);
  if(youtube(clip.src)||b.firstChild.tagName==='VIDEO')b.className='play';
  b.onclick=()=>{$('dialog div').replaceChildren(player(clip,true));modal.showModal()};
  $('#media').append(b);
 });
}
render();



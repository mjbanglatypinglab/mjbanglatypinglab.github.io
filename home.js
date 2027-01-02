/* হোম পেজ: কার্ড থেকে আলাদা পেজে যাওয়া, ছোট টাইপিং পরীক্ষা, অগ্রগতি ও অ্যানিমেশন */
(()=>{
'use strict';
const $=id=>document.getElementById(id),home=$('mjHome');
const old={learn:'learn.html',practice:'practice.html',games:'games.html'}[location.hash.slice(1)];
if(old){location.replace(old);return}
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const arena=read('mjArena95',{}),last=(arena.recent||[])[0];
if(last){$('mhResume').hidden=false;$('mhResumeName').textContent='আপনার শেষ গেমটি আবার খেলুন (নম্বর '+bn(last)+')'}
home.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  const to=d.go==='me'?'games.html?tab=me':d.go?d.go+'.html':d.cat!==undefined?'games.html?cat='+d.cat:d.game?'games.html?play='+d.game:b.id==='mhResume'?'games.html?play='+last:'';
  if(to)location.href=to;
});
/* অগ্রগতি */
function progress(){
  const tests=read('mjTypingReportHistory',[]),course=read('mjEnglishCourseProgress_v3',{});
  const lessons=Array.isArray(course.completed)?course.completed.length:0;
  const best=Math.max(0,arena.bestWpm||0,...tests.map(t=>Number(t?.record?.wpm)||0));
  const rows=[['📘',lessons,'Lesson সম্পন্ন',lessons/16],['⏱️',tests.length,'অনুশীলন পরীক্ষা',tests.length/20],['🎮',arena.played||0,'গেম খেলেছেন',(arena.played||0)/50],['🚀',Math.round(best),'সেরা WPM',best/60]];
  $('mhProg').innerHTML=rows.map(([i,v,t,r])=>'<div><i style="--p:'+Math.min(100,Math.round(r*100))+'"><span>'+i+'</span></i><b>'+bn(v)+'</b><small>'+t+'</small></div>').join('');
}
progress();
/* ছোট টাইপিং পরীক্ষা */
const TEXT={bn:['আমার সোনার বাংলা আমি তোমায় ভালোবাসি','প্রতিদিন অল্প অনুশীলন করলে গতি বাড়ে','নদীর ধারে সবুজ গাছে পাখি গান গায়','ধৈর্য ধরে শিখলে সব কাজ সহজ হয়','বই পড়লে জ্ঞান বাড়ে মন ভালো থাকে'],
 en:['practice makes a person perfect','the quick brown fox jumps over the lazy dog','small steps every day lead to big results','typing without looking saves a lot of time','a calm mind helps you type with accuracy']};
const seg=t=>window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('bn',{granularity:'grapheme'}).segment(t)].map(x=>x.segment):Array.from(t);
let lang='bn',idx=0,t0=0,done=false;
const inp=$('mhTry');
function draw(){
  const target=seg(TEXT[lang][idx]),typed=seg(inp.value.normalize('NFC'));
  let ok=0,total=0;
  $('mhTarget').textContent='';
  target.forEach((c,i)=>{const s=document.createElement('span');s.textContent=c;const u=typed[i];
    if(u!==undefined){const partial=i===typed.length-1&&u!==c&&c.startsWith(u);if(!partial){s.className=u===c?'ok':'no';total+=Array.from(u).length;if(u===c)ok+=Array.from(c).length}}
    if(i===typed.length)s.className='cur';$('mhTarget').appendChild(s)});
  typed.slice(target.length).forEach(u=>total+=Array.from(u).length);
  const mins=t0?Math.max((Date.now()-t0)/60000,1/60):0;
  $('mhWpm').textContent=bn(mins?Math.round(ok/5/mins):0);
  $('mhAcc').textContent=bn(total?Math.round(ok/total*100):100)+'%';
  const last=target.length-1;
  if(!done&&typed.length>=target.length&&!(typed[last]!==target[last]&&target[last].startsWith(typed[last]))){done=true;inp.disabled=true;$('mhDone').hidden=false}
}
function reset(next){if(next)idx=(idx+1)%TEXT[lang].length;inp.value='';inp.disabled=false;t0=0;done=false;$('mhDone').hidden=true;draw()}
inp.addEventListener('input',()=>{if(!t0)t0=Date.now();draw()});
inp.addEventListener('paste',e=>e.preventDefault());inp.addEventListener('drop',e=>e.preventDefault());
$('mhNext').onclick=()=>{reset(true);inp.focus()};
$('mhLang').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;lang=b.dataset.l;idx=0;[...$('mhLang').children].forEach(x=>x.classList.toggle('on',x===b));reset();inp.focus()};
reset();
/* ভাসমান অক্ষর */
const cv=$('mhSky'),cx=cv.getContext('2d'),G='অআকখগমলABCJKF';let W=0,H=0,parts=[];
function size(){W=cv.width=cv.clientWidth;H=cv.height=cv.clientHeight;parts=Array.from({length:Math.min(34,W/30|0)},()=>({x:Math.random()*W,y:Math.random()*H,v:.15+Math.random()*.5,s:12+Math.random()*22,c:G[Math.random()*G.length|0],a:.08+Math.random()*.2}))}
function tick(){if(!document.hidden){cx.clearRect(0,0,W,H);for(const p of parts){p.y-=p.v;if(p.y<-30){p.y=H+30;p.x=Math.random()*W}cx.globalAlpha=p.a;cx.fillStyle='#fff';cx.font='800 '+p.s+'px system-ui';cx.fillText(p.c,p.x,p.y)}}if(!still)requestAnimationFrame(tick)}
size();tick();addEventListener('resize',size);
/* স্ক্রল করলে অংশগুলো ভেসে ওঠে, সংখ্যা গোনা হয় */
if(!still&&'IntersectionObserver'in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('in');
    e.target.querySelectorAll('[data-n]').forEach(el=>{const n=+el.dataset.n,s=performance.now();const f=t=>{const k=Math.min(1,(t-s)/900);el.textContent=bn(Math.round(n*k));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}),{threshold:.08});
  home.querySelectorAll('.mh-stats,.mh-cards,.mh-cats,.mh-steps,.mh-try,.mh-prog').forEach(el=>{el.classList.add('rv');io.observe(el)});
}
const words=['আমার সোনার বাংলা','Practice makes perfect','বাংলায় টাইপ করি','Type fast and right'];let w=0;
if(!still)setInterval(()=>{if(!document.hidden)$('mhType').textContent=words[++w%words.length]},4000);
})();

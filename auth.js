/* প্রোফাইল: প্রতিটি প্রোফাইলের তথ্য এই ব্রাউজারে আলাদা নামে রাখা হয়। গেস্টের তথ্য আগের নামেই থাকে। */
(()=>{
'use strict';
const KEYS=['mjTypingReportHistory','mjTypingSpeedHistory','mjEnglishCourseProgress_v3','mjTypeArenaRecords','mjTypeArenaDaily','mjArena95'];
const P=Storage.prototype,get=P.getItem,set=P.setItem,del=P.removeItem;
const rawGet=k=>{try{return get.call(localStorage,k)}catch(e){return null}};
const users=()=>{try{return JSON.parse(rawGet('mjUsers'))||{}}catch(e){return{}}};
let uid=rawGet('mjSession');const user=uid&&users()[uid];if(!user)uid=null;
const key=(k,id)=>id?'mjU:'+id+':'+k:k;
const map=(store,k)=>store===window.localStorage&&KEYS.includes(k)?key(k,uid):k;
P.getItem=function(k){return get.call(this,map(this,k))};
P.setItem=function(k,v){return set.call(this,map(this,k),v)};
P.removeItem=function(k){return del.call(this,map(this,k))};
window.mjAuth={KEYS,users,uid,user,
  saveUsers:u=>set.call(localStorage,'mjUsers',JSON.stringify(u)),
  login:id=>set.call(localStorage,'mjSession',id),
  logout:()=>del.call(localStorage,'mjSession'),
  read:(k,id)=>rawGet(key(k,id)),
  write:(k,id,v)=>v===null?del.call(localStorage,key(k,id)):set.call(localStorage,key(k,id),v)};
/* অন্য ট্যাবে প্রোফাইল বদলালে এই পেজ নতুন করে খোলা */
addEventListener('storage',e=>{if(e.key==='mjSession')location.reload()});
addEventListener('DOMContentLoaded',()=>{const a=document.getElementById('mjAccountBtn');if(a&&user){a.textContent='👤 '+user.name;a.classList.add('in')}
  if(user&&user.cloud)document.querySelectorAll('div.footer').forEach(f=>{if(f.textContent.includes('কোনো সার্ভারে পাঠানো হয় না'))f.textContent='লগইন করা অবস্থায় আপনার রিপোর্ট ও অগ্রগতি আপনার অ্যাকাউন্টে অনলাইনে জমা থাকে।'});});
})();

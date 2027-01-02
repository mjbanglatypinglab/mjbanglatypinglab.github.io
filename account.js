(()=>{
'use strict';
const $=id=>document.getElementById(id),A=window.mjAuth;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const digits=s=>s.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
function loginId(v){
  v=digits(String(v).trim().toLowerCase());
  if(/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(v))return v;
  const p=v.replace(/[\s-]/g,'').replace(/^\+?88(?=01)/,'');
  return /^01[3-9]\d{8}$/.test(p)?p:null;
}
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
async function hash(pass,salt){
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass.normalize('NFC')),'PBKDF2',false,['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:150000,hash:'SHA-256'},k,256));
}
const json=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const msg=(t,ok)=>{const m=$('acMsg');m.textContent=t;m.className=ok?'ok':'no'};
function tab(name){['login','signup'].forEach(t=>{$('ac-'+t).hidden=t!==name;$('acTab-'+t).classList.toggle('on',t===name)});msg('')}
$('acTab-login').onclick=()=>tab('login');$('acTab-signup').onclick=()=>tab('signup');
$('ac-signup').onsubmit=async e=>{
  e.preventDefault();
  const name=$('suName').value.trim().replace(/[<>]/g,'').slice(0,40),id=loginId($('suId').value),p=$('suPass').value;
  if(!name)return msg('আপনার নাম লিখুন।');
  if(!id)return msg('সঠিক ইমেইল অথবা ১১ সংখ্যার মোবাইল নম্বর দিন।');
  if(p.length<6)return msg('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
  if(p!==$('suPass2').value)return msg('দুটি পাসওয়ার্ড মিলছে না।');
  const cloud=window.mjCloud;
  if(cloud){
    msg('অ্যাকাউন্ট তৈরি হচ্ছে…',true);
    try{await cloud.signup(id,p,name,$('suCopy').checked);location.reload()}catch(err){msg(cloud.friendly(err))}
    return;
  }
  if(!window.crypto||!crypto.subtle)return msg('এই ব্রাউজারে সাইন আপ করা যাচ্ছে না। https ঠিকানা থেকে খুলুন।');
  const users=A.users();
  if(Object.values(users).some(u=>!u.cloud&&u.login===id))return msg('এই নম্বর বা ইমেইলে আগে থেকেই প্রোফাইল আছে। লগইন করুন।');
  const uid='u'+Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36),salt=hex(crypto.getRandomValues(new Uint8Array(16)));
  msg('প্রোফাইল তৈরি হচ্ছে…',true);
  users[uid]={name,login:id,salt,hash:await hash(p,salt),created:Date.now()};
  try{
    if($('suCopy').checked)A.KEYS.forEach(k=>{const v=A.read(k,null);if(v!==null)A.write(k,uid,v)});
    A.saveUsers(users);A.login(uid);location.reload();
  }catch(err){msg('ব্রাউজারে জায়গা নেই বা সংরক্ষণ বন্ধ আছে।')}
};
$('ac-login').onsubmit=async e=>{
  e.preventDefault();
  const cloud=window.mjCloud,cid=loginId($('liId').value);
  if(cloud){
    if(!cid)return msg('সঠিক ইমেইল অথবা ১১ সংখ্যার মোবাইল নম্বর দিন।');
    msg('লগইন হচ্ছে…',true);
    try{await cloud.login(cid,$('liPass').value);location.reload();return}
    catch(err){
      /* আগের শুধু-এই-ডিভাইসের প্রোফাইল থাকলে সেটি চেষ্টা করা */
      if(!Object.values(A.users()).some(u=>!u.cloud&&u.login===cid))return msg(cloud.friendly(err));
    }
  }
  const id=loginId($('liId').value),found=Object.entries(A.users()).find(([,u])=>!u.cloud&&u.login===id);
  if(found&&await hash($('liPass').value,found[1].salt)===found[1].hash){A.login(found[0]);location.reload()}
  else msg('নম্বর/ইমেইল বা পাসওয়ার্ড মিলছে না। প্রোফাইল অন্য ডিভাইসে বানালে এখানে পাওয়া যাবে না।');
};
$('acGuest').onclick=()=>{location.href='index.html'};
/* প্রোফাইল বা গেস্টের রিপোর্ট */
function cell(tr,t){const td=document.createElement('td');td.textContent=t;tr.appendChild(td)}
function show(){
  const u=A.user;
  $('acForms').hidden=!!u;$('acMe').hidden=!u;
  $('acWho').textContent=u?u.name:'গেস্ট';
  $('acSub').textContent=u?u.login+' · যোগ দিয়েছেন '+new Date(u.created).toLocaleDateString('bn-BD'):'লগইন ছাড়াই ব্যবহার করছেন। রিপোর্ট এই ব্রাউজারে গেস্ট হিসেবে থাকছে।';
  const list=json('mjTypingReportHistory',[]),reports=Array.isArray(list)?list.map(x=>x&&x.record||x).filter(Boolean).reverse():[];
  const arena=json('mjArena95',{}),course=json('mjEnglishCourseProgress_v3',{});
  const wpm=reports.map(r=>Number(r.wpm)||0),acc=reports.filter(r=>r.accuracy!=null).map(r=>Number(r.accuracy)).filter(Number.isFinite);
  const stats=[['অনুশীলন পরীক্ষা',reports.length],['সেরা WPM',Math.round(Math.max(0,arena.bestWpm||0,...wpm))],['গড় নির্ভুলতা',(acc.length?Math.round(acc.reduce((a,b)=>a+b,0)/acc.length):0)+'%'],['Lesson সম্পন্ন',(Array.isArray(course.completed)?course.completed.length:0)+'/16'],['গেম খেলেছেন',arena.played||0],['গেমের মোট স্কোর',arena.total||0],['অর্জন',(arena.ach||[]).length]];
  $('acStats').textContent='';
  stats.forEach(([t,v])=>{const d=document.createElement('div'),b=document.createElement('b'),s=document.createElement('small');b.textContent=bn(v);s.textContent=t;d.append(b,s);$('acStats').appendChild(d)});
  const body=$('acRows');body.textContent='';
  reports.slice(0,100).forEach(r=>{const tr=document.createElement('tr');[r.date||'—',r.title||'অনুশীলন',r.language==='bn'?'বাংলা':'ইংরেজি',bn(r.wpm??0),r.accuracy==null?'—':bn(r.accuracy)+'%'].forEach(t=>cell(tr,t));body.appendChild(tr)});
  $('acEmpty').hidden=!!reports.length;$('acTable').hidden=!reports.length;
}
$('acOut').onclick=async()=>{
  if(A.user&&A.user.cloud){
    if(!window.mjCloud)return alert('ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।');
    try{if(await window.mjCloud.logout())location.reload()}catch(e){alert(window.mjCloud.friendly(e))}
  }else{A.logout();location.reload()}
};
$('acDelete').onclick=async()=>{
  if(A.user&&A.user.cloud){
    if(!window.mjCloud)return alert('ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।');
    const pass=prompt('অ্যাকাউন্ট ও অনলাইনের সব রিপোর্ট স্থায়ীভাবে মুছতে পাসওয়ার্ড লিখুন:');
    if(!pass)return;
    try{await window.mjCloud.remove(pass);location.reload()}catch(e){alert(window.mjCloud.friendly(e))}
    return;
  }
  if(!confirm('এই প্রোফাইল ও তার সব রিপোর্ট স্থায়ীভাবে মুছে যাবে। নিশ্চিত?'))return;
  const users=A.users();delete users[A.uid];A.KEYS.forEach(k=>A.write(k,A.uid,null));A.saveUsers(users);A.logout();location.reload();
};
$('acExport').onclick=()=>{
  const data={};A.KEYS.forEach(k=>{const v=localStorage.getItem(k);if(v!==null)data[k]=v});
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'mj-typing-lab',data})],{type:'application/json'}));
  a.download='mj-typing-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
};
/* বাইরের ফাইল থেকে আসা লেখায় HTML ট্যাগ চলতে না দেওয়া */
const clean=v=>typeof v==='string'?v.replace(/</g,'‹').replace(/>/g,'›'):Array.isArray(v)?v.map(clean):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[clean(k),clean(x)])):v;
$('acImport').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  try{
    const j=JSON.parse(await f.text());if(j.app!=='mj-typing-lab'||!j.data)throw 0;
    const items=A.KEYS.filter(k=>typeof j.data[k]==='string').map(k=>{let v=j.data[k];try{v=JSON.stringify(clean(JSON.parse(v)))}catch(x){v=clean(v)}return[k,v]});
    if(!items.length)throw 0;
    if(!confirm('ব্যাকআপের তথ্য বর্তমান তথ্যের জায়গায় বসবে। চালিয়ে যাবেন?'))return;
    items.forEach(([k,v])=>localStorage.setItem(k,v));location.reload();
  }catch(x){alert('ফাইলটি এই সাইটের সঠিক ব্যাকআপ নয়।')}
};
/* অনলাইন অ্যাকাউন্ট চালু থাকলে লেখা ও পাসওয়ার্ড ফেরত পাওয়ার বোতাম */
function cloudUI(){
  if(!window.mjCloud)return;
  $('acNote').innerHTML='অ্যাকাউন্ট খুললে আপনার নাম, মোবাইল নম্বর বা ইমেইল, রিপোর্ট ও অগ্রগতি <b>Google Firebase</b>-এ জমা থাকে, তাই যেকোনো ডিভাইস থেকে লগইন করা যায়। গেস্ট হিসেবে চালালে কিছুই পাঠানো হয় না। মোবাইল নম্বরের অ্যাকাউন্টে পাসওয়ার্ড ভুলে গেলে ফিরে পাওয়া যাবে না।';
  $('acForgot').hidden=false;
  if(A.user&&!A.user.cloud)$('acSub').textContent+=' · এই প্রোফাইল শুধু এই ডিভাইসে আছে। অনলাইনে নিতে ব্যাকআপ নামিয়ে লগআউট করুন, নতুন করে সাইন আপ করে ব্যাকআপ ফেরত আনুন।';
}
$('acForgot').onclick=async()=>{
  const id=loginId($('liId').value);
  if(!id||!id.includes('@'))return msg('পাসওয়ার্ড বদলাতে উপরে আপনার ইমেইল লিখুন। মোবাইল নম্বরে এই সুবিধা নেই।');
  try{await window.mjCloud.reset(id);msg('অ্যাকাউন্ট থাকলে ইমেইলে একটি লিংক যাবে। Spam ফোল্ডারও দেখুন।',true)}catch(e){msg(window.mjCloud.friendly(e))}
};
if(window.mjCloudReady)cloudUI();else addEventListener('mj-cloud',cloudUI);
if(location.hash==='#signup')tab('signup');
show();
})();

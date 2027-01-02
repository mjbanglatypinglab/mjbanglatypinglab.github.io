const $=id=>document.getElementById(id);
function graphemeCount(text){if(!text)return 0;try{return [...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(text)].length}catch(e){return Array.from(text).length}}
function speedFromCounts(counts,seconds){const minutes=Math.max(1/60,seconds/60);return {withSpace:Math.round((counts.withSpace||0)/5/minutes),withoutSpace:Math.round((counts.withoutSpace||0)/5/minutes)}}
function renderSpeedChart(id,rows){
 const host=$(id);if(!host)return;if(!rows||!rows.length){host.innerHTML='<p class="empty">গ্রাফ দেখানোর মতো মিনিটভিত্তিক তথ্য নেই।</p>';return;}
 const d=rows.map((r,i)=>({minute:Number(r.minute??i+1),a:Number(r.wpmWithSpace??0),b:Number(r.wpmWithoutSpace??0),e:Number(r.errors??0)}));
 const maxS=Math.max(1,...d.flatMap(x=>[x.a,x.b])),maxE=Math.max(1,...d.map(x=>x.e)),w=Math.max(340,d.length*100+80),h=230,L=44,R=w-36,T=24,B=178;
 const X=i=>d.length===1?(L+R)/2:L+i*(R-L)/(d.length-1),YS=v=>B-v/maxS*(B-T),YE=v=>B-v/maxE*(B-T);
 const points=(k,fn)=>d.map((v,i)=>X(i)+','+fn(v[k])).join(' ');
 const circles=(k,fn,c,n)=>d.map((v,i)=>`<circle cx="${X(i)}" cy="${fn(v[k])}" r="4" fill="${c}"><title>${v.minute} মিনিট · ${n}: ${v[k]}</title></circle>`).join('');
 const grid=[0,.25,.5,.75,1].map(t=>{let y=B-t*(B-T);return `<line x1="${L}" y1="${y}" x2="${R}" y2="${y}" stroke="#e5ebf0"/><text x="${L-7}" y="${y+4}" text-anchor="end" font-size="10" fill="#718096">${Math.round(maxS*t)}</text><text x="${R+7}" y="${y+4}" font-size="10" fill="#d34b4b">${Math.round(maxE*t)}</text>`}).join('');
 const labels=d.map((v,i)=>`<text x="${X(i)}" y="198" text-anchor="middle" font-size="10" fill="#65748b">${v.minute}</text>`).join('');
 host.innerHTML=`<div class="speed-legend"><span><i style="background:#176b57"></i>স্পেসসহ WPM</span><span><i style="background:#69a7d8"></i>স্পেস ছাড়া WPM</span><span><i style="background:#d34b4b"></i>ভুল শব্দ (ডান স্কেল)</span></div><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="প্রতি মিনিটে টাইপিং স্পিড ও ভুল শব্দের লাইন গ্রাফ">${grid}<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="#b9c7d3"/><polyline points="${points('a',YS)}" fill="none" stroke="#176b57" stroke-width="3"/><polyline points="${points('b',YS)}" fill="none" stroke="#69a7d8" stroke-width="3"/><polyline points="${points('e',YE)}" fill="none" stroke="#d34b4b" stroke-width="2.5" stroke-dasharray="5 4"/>${circles('a',YS,'#176b57','স্পেসসহ WPM')}${circles('b',YS,'#69a7d8','স্পেস ছাড়া WPM')}${circles('e',YE,'#d34b4b','ভুল শব্দ')}${labels}<text x="7" y="15" font-size="10" fill="#65748b">WPM</text><text x="${w-2}" y="15" text-anchor="end" font-size="10" fill="#d34b4b">ভুল</text><text x="${w-2}" y="216" text-anchor="end" font-size="10" fill="#65748b">মিনিট</text></svg>`;
}

(()=>{
 const $c=id=>document.getElementById(id);
let lessonFontSize=19;
 function applyLessonFontSize(){const a=$c('lessonTarget'),b=$c('lessonInput');a.style.fontSize=lessonFontSize+'px';b.style.fontSize=lessonFontSize+'px';$c('lessonFontValue').textContent=bn(lessonFontSize)+' px';}
 $c('lessonFontDown').onclick=()=>{lessonFontSize=Math.max(14,lessonFontSize-1);applyLessonFontSize()};
 $c('lessonFontUp').onclick=()=>{lessonFontSize=Math.min(34,lessonFontSize+1);applyLessonFontSize()};
 $c('lessonFontReset').onclick=()=>{lessonFontSize=19;applyLessonFontSize()};

 const lessons=[
  {
    "name": "হোম রো পরিচিতি — F ও J দিয়ে হাতের অবস্থান",
    "level": "শুরুর স্তর",
    "desc": "হোম রো হলো কিবোর্ডের মাঝের সারি: বাম হাতে A, S, D, F এবং ডান হাতে J, K, L, ;। প্রথমে দুই তর্জনী F ও J-এর উঁচু দাগে রাখুন। F ও J হলো হাতের অবস্থান ঠিক রাখার গাইড; দুই বুড়ো আঙুলের যেকোনো একটি দিয়ে Space চাপুন। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "হোম রোতে বাম হাতের A, S, D, F এবং ডান হাতের J, K, L, ; থাকে। দুই তর্জনী F ও J-এর উঁচু দাগে রাখুন; এই দুটি কী হাতের অবস্থান ঠিক রাখতে সাহায্য করে। Space-এর জন্য বুড়ো আঙুল ব্যবহার করুন।",
    "tasks": [
      "f j f j j f f j",
      "fj jf fj jf",
      "f j fj jf f j"
    ],
    "goal": 8
  },
  {
    "name": "হোম রো — মধ্যমা — D ও K",
    "level": "শুরুর স্তর",
    "desc": "বাম মধ্যমা D, ডান মধ্যমা K চাপবে। F ও J থেকে হাতের অবস্থান ধরে রাখুন। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "দুই মধ্যমা ব্যবহার করুন। বাম মধ্যমা D, ডান মধ্যমা K চাপবে। F ও J থেকে হাতের অবস্থান ধরে রাখুন।",
    "tasks": [
      "d k d k k d",
      "fd jk df kj",
      "dk fj dk jf"
    ],
    "goal": 8
  },
  {
    "name": "হোম রো — অনামিকা — S ও L",
    "level": "শুরুর স্তর",
    "desc": "বাম অনামিকা S, ডান অনামিকা L চাপবে। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "দুই অনামিকা ব্যবহার করুন। বাম অনামিকা S, ডান অনামিকা L চাপবে।",
    "tasks": [
      "s l s l l s",
      "sd kl ds lk",
      "sl fd lk js"
    ],
    "goal": 8
  },
  {
    "name": "হোম রো — কনিষ্ঠা ও রিভিউ — A ও ;",
    "level": "শুরুর স্তর",
    "desc": "বাম কনিষ্ঠা A, ডান কনিষ্ঠা ; চাপবে। পুরো ASDF JKL; হোম রো পুনরাবৃত্তি করুন। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "দুই কনিষ্ঠা ব্যবহার করুন। বাম কনিষ্ঠা A, ডান কনিষ্ঠা ; চাপবে। পুরো ASDF JKL; হোম রো পুনরাবৃত্তি করুন।",
    "tasks": [
      "a ; a ; ; a",
      "asdf jkl; fdsa ;lkj",
      "sad dad fall ask"
    ],
    "goal": 8
  },
  {
    "name": "হোম রো — মাঝের অক্ষর — G ও H",
    "level": "শুরুর স্তর",
    "desc": "বাম তর্জনী F থেকে G এবং ডান তর্জনী J থেকে H চাপবে; তারপর ফিরে আসুন। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "দুই তর্জনী ব্যবহার করুন। বাম তর্জনী F থেকে G এবং ডান তর্জনী J থেকে H চাপবে; তারপর ফিরে আসুন।",
    "tasks": [
      "g h g h h g",
      "fg jh gf hj",
      "hash flag glad"
    ],
    "goal": 8
  },
  {
    "name": "টপ রো — তর্জনী — R ও U",
    "level": "প্রাথমিক স্তর",
    "desc": "বাম তর্জনী R, ডান তর্জনী U চাপবে; তারপর F ও J-তে ফিরুন। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "দুই তর্জনী ব্যবহার করুন। বাম তর্জনী R, ডান তর্জনী U চাপবে; তারপর F ও J-তে ফিরুন।",
    "tasks": [
      "r u r u u r",
      "fr ju rf uj",
      "fur jar hard"
    ],
    "goal": 10
  },
  {
    "name": "টপ রো — মধ্যমা — E ও I",
    "level": "প্রাথমিক স্তর",
    "desc": "বাম মধ্যমা D থেকে E, ডান মধ্যমা K থেকে I চাপবে। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "দুই মধ্যমা ব্যবহার করুন। বাম মধ্যমা D থেকে E, ডান মধ্যমা K থেকে I চাপবে।",
    "tasks": [
      "e i e i i e",
      "de ki ed ik",
      "fire rise ride"
    ],
    "goal": 10
  },
  {
    "name": "টপ রো — অনামিকা — W ও O",
    "level": "প্রাথমিক স্তর",
    "desc": "বাম অনামিকা S থেকে W, ডান অনামিকা L থেকে O চাপবে। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "দুই অনামিকা ব্যবহার করুন। বাম অনামিকা S থেকে W, ডান অনামিকা L থেকে O চাপবে।",
    "tasks": [
      "w o w o o w",
      "sw lo ws ol",
      "low flow show"
    ],
    "goal": 10
  },
  {
    "name": "টপ রো — কনিষ্ঠা — Q ও P",
    "level": "প্রাথমিক স্তর",
    "desc": "বাম কনিষ্ঠা A থেকে Q, ডান কনিষ্ঠা ; থেকে P চাপবে। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "দুই কনিষ্ঠা ব্যবহার করুন। বাম কনিষ্ঠা A থেকে Q, ডান কনিষ্ঠা ; থেকে P চাপবে।",
    "tasks": [
      "q p q p p q",
      "aq ;p qa p;",
      "quip pure ripe"
    ],
    "goal": 10
  },
  {
    "name": "টপ রো — মাঝের অক্ষর ও রিভিউ — T ও Y",
    "level": "প্রাথমিক স্তর",
    "desc": "বাম তর্জনী T, ডান তর্জনী Y চাপবে। পুরো QWERTY UIOP সারি অনুশীলন করুন। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "দুই তর্জনী ব্যবহার করুন। বাম তর্জনী T, ডান তর্জনী Y চাপবে। পুরো QWERTY UIOP সারি অনুশীলন করুন।",
    "tasks": [
      "t y t y y t",
      "qwert yuiop trewq poiuy",
      "write your type"
    ],
    "goal": 10
  },
  {
    "name": "বটম রো — তর্জনী — V ও M",
    "level": "দক্ষতা উন্নয়ন",
    "desc": "বাম তর্জনী V, ডান তর্জনী M চাপবে। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "দুই তর্জনী ব্যবহার করুন। বাম তর্জনী V, ডান তর্জনী M চাপবে।",
    "tasks": [
      "v m v m m v",
      "fv jm vf mj",
      "move time very"
    ],
    "goal": 12
  },
  {
    "name": "বটম রো — মধ্যমা — C ও ,",
    "level": "দক্ষতা উন্নয়ন",
    "desc": "বাম মধ্যমা C, ডান মধ্যমা কমা চাপবে। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "দুই মধ্যমা ব্যবহার করুন। বাম মধ্যমা C, ডান মধ্যমা কমা চাপবে।",
    "tasks": [
      "c , c , , c",
      "dc k, cd ,k",
      "come, rice, care"
    ],
    "goal": 12
  },
  {
    "name": "বটম রো — অনামিকা — X ও .",
    "level": "দক্ষতা উন্নয়ন",
    "desc": "বাম অনামিকা X, ডান অনামিকা ফুলস্টপ চাপবে। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "দুই অনামিকা ব্যবহার করুন। বাম অনামিকা X, ডান অনামিকা ফুলস্টপ চাপবে।",
    "tasks": [
      "x . x . . x",
      "sx l. xs .l",
      "fix. mix. fox."
    ],
    "goal": 12
  },
  {
    "name": "বটম রো — কনিষ্ঠা — Z ও /",
    "level": "দক্ষতা উন্নয়ন",
    "desc": "বাম কনিষ্ঠা Z, ডান কনিষ্ঠা / চাপবে। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "দুই কনিষ্ঠা ব্যবহার করুন। বাম কনিষ্ঠা Z, ডান কনিষ্ঠা / চাপবে।",
    "tasks": [
      "z / z / / z",
      "az ;/ za /;",
      "zoo/zip zero/size"
    ],
    "goal": 12
  },
  {
    "name": "বটম রো — মাঝের অক্ষর ও অ্যালফাবেট রিভিউ — B ও N",
    "level": "দক্ষতা উন্নয়ন",
    "desc": "বাম তর্জনী B, ডান তর্জনী N চাপবে। তিন সারি ও A–Z পুনরাবৃত্তি করুন। কিবোর্ডের দিকে না তাকিয়ে ধীরে ও নির্ভুলভাবে টাইপ করুন।",
    "finger": "দুই তর্জনী ব্যবহার করুন। বাম তর্জনী B, ডান তর্জনী N চাপবে। তিন সারি ও A–Z পুনরাবৃত্তি করুন।",
    "tasks": [
      "b n b n n b",
      "fb jn bf nj",
      "abcdefghijklmnopqrstuvwxyz pack my box with five dozen liquor jugs."
    ],
    "goal": 12
  },
  {
    "name": "Common Words — বহুল ব্যবহৃত ইংরেজি শব্দ",
    "level": "শব্দ অনুশীলন",
    "desc": "ইংরেজিতে প্রতিদিন ব্যবহৃত ছোট ও পরিচিত শব্দ টাইপ করুন। প্রথমে ধীরে নির্ভুলভাবে, পরে ছন্দ বজায় রেখে টাইপ করুন। আগের Lesson-এর সব অক্ষর এখানে ব্যবহার করা হয়েছে।",
    "finger": "প্রতিটি অক্ষরের জন্য নির্ধারিত আঙুল ব্যবহার করুন। শব্দ টাইপ করার সময় চোখ স্ক্রিনে রাখুন এবং শব্দের মাঝে Space চাপুন।",
    "tasks": [
      "the and you for are but not all can one",
      "this that with have from they will your what",
      "time make people know take good work year back"
    ],
    "goal": 14
  }
];
 let completed=new Set(),active=0,task=0,taskStart=0,taskFinished=false,lessonPassed=false,lastAccuracy=100,sessionText='',phaseEnds=[],timer=null,minuteRows=[],snap={words:0,correct:0,errors:0,withSpace:0,withoutSpace:0},lessonTypingCounts={withSpace:0,withoutSpace:0},lastReport=null;
 try{const saved=JSON.parse(localStorage.getItem('mjEnglishCourseProgress_v3')||'{}');completed=new Set(Array.isArray(saved.completed)?saved.completed:[]);active=Number.isInteger(saved.active)?Math.max(0,Math.min(15,saved.active)):0;}catch(e){}
 const save=()=>{try{localStorage.setItem('mjEnglishCourseProgress_v3',JSON.stringify({completed:[...completed],active}));}catch(e){}};
 const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[Number(d)]);
 const current=()=>lessons[active],unlocked=()=>true;
 const newKeys=[['f','j'],['d','k'],['s','l'],['a',';'],['g','h'],['r','u'],['e','i'],['w','o'],['q','p'],['t','y'],['v','m'],['c',','],['x','.'],['z','/'],['b','n']];
 const words="a as ask sad dad fall all add salad alas had has dash flash glad gas glass half shall lad lass flag hall rag hug jug lag hag jar far for or of if is his her red read dear fear ear are sea see we wet yet yes you your use us sure true tree try toy two one now new no on in into it its sit set get let met men man many can cat cut run sun fun fan fine line nine time ten tin win wet net pen pet put top pot not note home come some same name game give live love life like make take lake late little letter quick quiet quite type typing keyboard practice hands fingers back next best test text class learn lesson words word work hard fast slow good go do day way say may my by buy book look cook room door floor food foot moon soon noon rain train road read write right left high light night bright bring brown down town own show how what when where why which this that then them they their there these those think thing three with will well help keep feel need want went sent send end start stop rest repeat every after before first last small big long short short correct mistake correct simple easy daily study student teacher school home house room friend family happy people open close clean clear near dear year yes no never ever even only always often sometimes again about around across above below because while still until since once twice today tomorrow morning evening night sun moon star sky blue green red white black brown color paper pencil table chair computer typing practice makes progress every little step matters keep going".split();
 const sentences=[
 "We type a few keys and rest our hands. Keep the same finger position and move slowly.",
 "A small step every day makes a big change. Read the next word before you type it.",
 "Keep your eyes on the screen and let your fingers find the keys. Take your time and stay calm.",
 "The quick brown fox jumps over the lazy dog. Practice each line with care, then repeat it.",
 "A good typing habit begins with correct finger placement. Speed comes after accuracy and steady practice.",
 "Every lesson builds on the keys you already know. If you make a mistake, correct it and continue.",
 "Typing is a useful skill for study and work. A few minutes of focused practice each day can help you improve.",
 "Use both hands, sit comfortably, and keep your wrists relaxed. Do not rush when a new key appears."
 ];
 function makeText(){
  const keys=newKeys[Math.min(active,newKeys.length-1)],allowed=new Set(newKeys.slice(0,active+1).flat()),legal=w=>[...w.toLowerCase()].every(c=>allowed.has(c)||c===' '),valid=words.filter(legal);
  const first=[keys[0]+' '+keys[1],keys[1]+' '+keys[0],keys[0].repeat(3)+' '+keys[1].repeat(3),keys.join(''),keys.slice().reverse().join('')];
  const fresh=keys.flatMap(k=>Array(10).fill(k));
  const mixed=[...current().tasks.slice(0,2),...fresh,...fresh,...newKeys.slice(0,active+1).flat().map((k,i,a)=>k+a[(i+1)%a.length]),...valid.slice(0,35)];
  const pool=active<2?mixed.filter(legal):valid.length?valid:mixed.filter(legal);
  const sentencePool=sentences.filter(legal);
  const final=sentencePool.length?sentencePool:pool.length?pool:mixed.filter(legal);
  function fill(seed,pool,n){const arr=seed.filter(Boolean);let i=0;while(arr.join(' ').length<n){arr.push(pool[i++%pool.length]);}return arr.join(' ');}
  const a=fill(first,first,active<5?120:220),b=fill(mixed,pool,active<5?180:330),c=fill(final,final,active<5?200:450);
  phaseEnds=[a.length,a.length+1+b.length,a.length+1+b.length+1+c.length];sessionText=a+' '+b+' '+c;
 }
 function renderCourseProgress(){const n=completed.size;$c('courseProgressText').textContent=bn(n)+' / ১৬ Lesson সম্পন্ন';$c('courseProgressBar').style.width=n/16*100+'%';$c('courseProgressHint').textContent=n===16?'অভিনন্দন! ১৬টি Lesson সম্পন্ন হয়েছে।':'নিজের গতিতে অনুশীলন করুন, সময় গণনা স্বয়ংক্রিয়।';}
 function renderLessonList(){const list=$c('lessonList');list.innerHTML='';lessons.forEach((l,i)=>{const done=completed.has(i),b=document.createElement('button');b.type='button';b.className='lesson-item'+(i===active?' active':'')+(done?' done':'');b.disabled=false;b.innerHTML='<span class="lesson-number">'+(done?'✓':bn(i+1))+'</span><span class="lesson-item-text"><b>Lesson-'+(i+1)+'</b></span><span class="lesson-status">'+(done?'✓':'›')+'</span>';b.onclick=()=>{active=i;save();renderLesson();};list.appendChild(b);});}
 const fingerClass={'1':'finger-left-pinky','2':'finger-left-ring','3':'finger-left-middle','4':'finger-left-index','5':'finger-left-index','6':'finger-right-index','7':'finger-right-index','8':'finger-right-middle','9':'finger-right-ring','0':'finger-right-pinky',q:'finger-left-pinky',a:'finger-left-pinky',z:'finger-left-pinky',w:'finger-left-ring',s:'finger-left-ring',x:'finger-left-ring',e:'finger-left-middle',d:'finger-left-middle',c:'finger-left-middle',r:'finger-left-index',f:'finger-left-index',v:'finger-left-index',t:'finger-left-index',g:'finger-left-index',b:'finger-left-index',y:'finger-right-index',h:'finger-right-index',n:'finger-right-index',u:'finger-right-index',j:'finger-right-index',m:'finger-right-index',i:'finger-right-middle',k:'finger-right-middle',',':'finger-right-middle',o:'finger-right-ring',l:'finger-right-ring','.':'finger-right-ring',p:'finger-right-pinky',';':'finger-right-pinky','/':'finger-right-pinky'};
 const keyboardRows=[
  ['Esc','F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12','PrtSc','ScrLk','Pause'],
  ['`','1','2','3','4','5','6','7','8','9','0','-','=','Backspace'],
  ['Tab','q','w','e','r','t','y','u','i','o','p','[',']','\\'],
  ['Caps','a','s','d','f','g','h','j','k','l',';',"'",'Enter'],
  ['Shift','z','x','c','v','b','n','m',',','.','/','Shift'],
  ['Ctrl','Win','Alt','Space','Alt','Menu','Ctrl'],
 ];
 const keyFinger=k=>fingerClass[k.toLowerCase()]||'';
 function renderKeyboard(){
  const host=$c('virtualKeyboard');host.innerHTML='';
  const expectedRaw=sessionText[$c('lessonInput').value.length]||'',expected=expectedRaw.toLowerCase();
  const shifted=expectedRaw!==expectedRaw.toLowerCase()||/[!@#$%^&*()_+{}:"<>?~|]/.test(expectedRaw);
  keyboardRows.forEach((row,ri)=>{
   const line=document.createElement('div');line.className='vk-row'+(ri>=6?' vk-nav-row':'');
   row.forEach(k=>{
    const key=document.createElement('span');const isLetter=k.length===1;
    key.className='vk-key '+(keyFinger(k)||'')+(('asdfjkl;'.includes(k)&&isLetter)?' home':'');
    if((isLetter&&expected===k.toLowerCase())||(k==='Space'&&expected===' ')||(k==='Shift'&&shifted))key.classList.add('active');
    key.textContent=k;
    if(['Backspace','Enter','Shift','Space','Caps','Tab','Ctrl','Alt'].includes(k))key.classList.add('wide');
    if(k==='Space')key.classList.add('space');
    if(['Win','Menu','PrtSc','ScrLk','Pause'].includes(k))key.classList.add('small-key');
    line.appendChild(key);
   });host.appendChild(line);
  });

 }
 function esc(c){return c.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
 let targetRenderedText=null,previousPos=0;
 function renderTarget(){
  const input=$c('lessonInput'),v=input.value,host=$c('lessonTarget'),pos=Math.min(v.length,sessionText.length);
  if(targetRenderedText!==sessionText||host.children.length!==sessionText.length){
   const fragment=document.createDocumentFragment();
   for(const ch of sessionText){const span=document.createElement('span');span.textContent=ch===' '?'\u00a0':ch;span.className='pending';fragment.appendChild(span);}
   host.replaceChildren(fragment);host.scrollLeft=0;input.scrollLeft=0;targetRenderedText=sessionText;previousPos=0;
  }
  const from=Math.min(previousPos,pos),to=Math.max(previousPos,pos);
  for(let i=from;i<to;i++){const span=host.children[i];if(span)span.className=i<v.length?(v[i]===sessionText[i]?'correct':'incorrect'):'pending';}
  for(let i=0;i<Math.min(pos,host.children.length);i++)if(i===pos-1&&host.children[i].classList.contains('current'))host.children[i].classList.remove('current');
  const old=host.querySelector('.current');if(old)old.classList.remove('current');
  if(host.children[pos])host.children[pos].classList.add('current');
  const anchor=Math.round(Math.min(160,Math.max(64,host.clientWidth*.25)));
  host.style.setProperty('--lesson-anchor',anchor+'px');input.style.setProperty('--lesson-anchor',anchor+'px');
  const sample=host.children[0],unit=sample?sample.getBoundingClientRect().width:11.5;
  const offset=Math.max(0,pos*unit);
  host.scrollLeft=offset;input.scrollLeft=offset;
  previousPos=pos;
  $c('lessonTargetLength').textContent=bn(sessionText.length)+' অক্ষর';
  $c('lessonPhase').textContent=pos<phaseEnds[0]?'ধাপ ১: নতুন কী অনুশীলন':pos<phaseEnds[1]?'ধাপ ২: আগের ও নতুন কী, পরিচিত শব্দ':'ধাপ ৩: শব্দ ও উপযুক্ত বাক্য';
 }
 function syncLessonTypingStrokes(){const v=$c('lessonInput').value;lessonTypingCounts.withSpace=graphemeCount(v);lessonTypingCounts.withoutSpace=graphemeCount(v.replace(/\s/gu,''))}
 function stats(){const v=$c('lessonInput').value;let chars=0;for(let i=0;i<v.length;i++)if(v[i]===sessionText[i])chars++;const typed=v.trim()?v.trim().split(/\s+/):[],ref=sessionText.split(' '),correct=typed.filter((w,i)=>w===ref[i]).length;return {chars,words:Math.floor(lessonTypingCounts.withSpace/5),typedWords:typed.length,correct,errors:typed.length-correct,acc:v.length?Math.round(chars/v.length*100):0,strokesWithSpace:lessonTypingCounts.withSpace,strokesWithoutSpace:lessonTypingCounts.withoutSpace};}
 function elapsed(){return taskStart?(Date.now()-taskStart)/1000:0;}
 function formatTime(seconds){return bn(String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0'));}
 function updateLessonStats(){const m=stats(),pct=Math.min(100,Math.floor($c('lessonInput').value.length/sessionText.length*100)),seconds=Math.floor(elapsed());lastAccuracy=m.acc;$c('lessonAccuracy').textContent=bn(m.acc)+'%';$c('lessonWpm').textContent=bn(Math.round(lessonTypingCounts.withSpace/5/Math.max(1/60,elapsed()/60)));$c('lessonWpmNoSpace').textContent=bn(Math.round(lessonTypingCounts.withoutSpace/5/Math.max(1/60,elapsed()/60)));$c('lessonTaskCount').textContent='৩ ধাপ';$c('lessonTypedPercent').textContent=bn(pct)+'%';$c('lessonTypedBar').style.width=pct+'%';$c('lessonClock').textContent=formatTime(seconds);}
 function resetTask(){targetRenderedText=null;clearInterval(timer);taskStart=0;taskFinished=false;lessonTypingCounts={withSpace:0,withoutSpace:0};minuteRows=[];snap={words:0,correct:0,errors:0,withSpace:0,withoutSpace:0};$c('lessonInput').value='';$c('lessonInput').disabled=false;$c('lessonNext').hidden=true;$c('lessonContinue').hidden=true;$c('lessonReport').hidden=true;$c('lessonFeedback').className='lesson-feedback';$c('lessonFeedback').textContent='টাইপ শুরু করলেই সময় গণনা শুরু হবে।';$c('lessonInputHelp').textContent='সম্পূর্ণ লেখা টাইপ করুন। সময় প্রথম অক্ষর থেকে গণনা হবে।';updateLessonStats();renderTarget();renderKeyboard();}
 function renderLesson(){const l=current();makeText();applyLessonFontSize();$c('lessonLevel').textContent=l.level;$c('lessonNumber').textContent='ক্লাস '+bn(active+1)+' / ১৬';$c('lessonName').textContent='Lesson-'+(active+1);$c('lessonDescription').textContent='';$c('lessonNewKeys').textContent=newKeys[Math.min(active,newKeys.length-1)].map(k=>k===' '?'Space':k.toUpperCase()).join(', ');$c('fingerInstruction').textContent=l.finger;resetTask();renderLessonList();renderCourseProgress();}
 function tick(){if(taskFinished)return;const m=stats(),n=Math.floor(elapsed()/60);if(n>minuteRows.length){const dw=Math.max(0,lessonTypingCounts.withSpace-snap.withSpace),dn=Math.max(0,lessonTypingCounts.withoutSpace-snap.withoutSpace);const row={minute:minuteRows.length+1,words:Math.max(0,m.words-snap.words),correct:Math.max(0,m.correct-snap.correct),errors:Math.max(0,m.errors-snap.errors),wpmWithSpace:Math.round(dw/5),wpmWithoutSpace:Math.round(dn/5)};row.acc=row.words?Math.round(row.correct/row.words*100):null;minuteRows.push(row);snap={words:m.words,correct:m.correct,errors:m.errors,withSpace:lessonTypingCounts.withSpace,withoutSpace:lessonTypingCounts.withoutSpace};}updateLessonStats();if($c('lessonInput').value.length>=sessionText.length)finishTask();}
 function finishTask(){if(taskFinished)return;taskFinished=true;clearInterval(timer);const m=stats(),secs=elapsed(),lessonSpeeds=speedFromCounts(lessonTypingCounts,secs),wpm=lessonSpeeds.withSpace,wpmNoSpace=lessonSpeeds.withoutSpace;if(lessonTypingCounts.withSpace!==snap.withSpace){const dw=lessonTypingCounts.withSpace-snap.withSpace,dn=lessonTypingCounts.withoutSpace-snap.withoutSpace,partSeconds=Math.max(1,secs-minuteRows.length*60);const r={minute:minuteRows.length+1,words:Math.max(0,m.words-snap.words),correct:m.correct-snap.correct,errors:m.errors-snap.errors,wpmWithSpace:Math.round(dw/5/(partSeconds/60)),wpmWithoutSpace:Math.round(dn/5/(partSeconds/60))};r.acc=r.words?Math.round(r.correct/r.words*100):null;minuteRows.push(r);} $c('lessonInput').disabled=true;$c('lrWords').textContent=bn(m.words);$c('lrCorrect').textContent=bn(m.correct);$c('lrErrors').textContent=bn(m.errors);$c('lrWpm').textContent=bn(wpm);$c('lrWpmNoSpace').textContent=bn(wpmNoSpace);renderSpeedChart('lessonSpeedChart',minuteRows);$c('lrAcc').textContent=bn(m.acc)+'%';$c('lrTime').textContent=formatTime(Math.floor(secs));$c('lrMinutes').innerHTML=minuteRows.map(r=>'<tr><td>'+bn(r.minute)+' মিনিট</td><td>'+bn(r.words)+'</td><td>'+bn(r.correct)+'</td><td>'+bn(r.errors)+'</td><td>'+(r.acc===null?'—':bn(r.acc)+'%')+'</td><td>'+bn(r.wpmWithSpace??0)+'</td><td>'+bn(r.wpmWithoutSpace??0)+'</td></tr>').join('');const typed=$c('lessonInput').value.trim().split(/\s+/),ref=sessionText.split(' '),wrong=typed.map((w,i)=>({w,expected:ref[i]})).filter(x=>x.w!==x.expected);$c('lrWrong').innerHTML=wrong.length?wrong.map(x=>'<div>'+esc(x.w)+' → <b>'+esc(x.expected||'—')+'</b></div>').join(''):'কোনো ভুল শব্দ নেই।';$c('lessonReport').hidden=false;lastReport={lesson:current().name,m,secs,wpm,wpmNoSpace,rows:minuteRows,wrong};const box=$c('lessonFeedback');{completed.add(active);save();renderLessonList();renderCourseProgress();box.className='lesson-feedback good';box.textContent='অভিনন্দন! ক্লাস সম্পন্ন হয়েছে।';if(active<15)$c('lessonContinue').hidden=false;}$c('lessonReport').scrollIntoView({behavior:'smooth',block:'nearest'});}
 window.addEventListener('resize',renderTarget);
 $c('lessonInput').addEventListener('keydown',e=>{if(taskFinished||e.ctrlKey||e.metaKey||['Shift','Backspace','CapsLock','Tab','Enter','Escape','Delete','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','Insert','PageUp','PageDown'].includes(e.key))return;/* Lesson stroke counts are derived from the current value, not key history. */});
 $c('lessonInput').addEventListener('input',()=>{if(taskFinished)return;if($c('lessonInput').value.length>sessionText.length)$c('lessonInput').value=$c('lessonInput').value.slice(0,sessionText.length);syncLessonTypingStrokes();if(!taskStart&&$c('lessonInput').value.length){taskStart=Date.now();timer=setInterval(tick,1000);}renderTarget();renderKeyboard();tick();});
 $c('lessonReset').onclick=()=>{resetTask();$c('lessonInput').focus();};
 $c('lessonContinue').onclick=()=>{if(active<15&&completed.has(active)){active++;save();renderLesson();$c('lessonInput').focus();}};
 $c('lrDownload').onclick=()=>{if(!lastReport)return;const rows=[['Lesson',lastReport.lesson],['Words',lastReport.m.words],['Correct',lastReport.m.correct],['Errors',lastReport.m.errors],['Accuracy',lastReport.m.acc],['WPM with spaces',lastReport.wpm],['WPM without spaces',lastReport.wpmNoSpace],['Strokes with spaces',lastReport.m.strokesWithSpace],['Strokes without spaces',lastReport.m.strokesWithoutSpace],['Seconds',Math.round(lastReport.secs)],[],['Minute','Words (5 strokes)','Correct','Errors','Accuracy','WPM with spaces','WPM without spaces'],...lastReport.rows.map(r=>[r.minute,r.words,r.correct,r.errors,r.acc,r.wpmWithSpace,r.wpmWithoutSpace]),[],['Typed wrong','Expected'],...lastReport.wrong.map(x=>[x.w,x.expected])];const csv='\ufeff'+rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\n');const u=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='lesson-'+(active+1)+'-report.csv';a.click();URL.revokeObjectURL(u);};
 renderLessonList();renderCourseProgress();renderLesson();$c('lessonInput').focus({preventScroll:true});
})();

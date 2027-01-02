(()=>{
 const $c=id=>document.getElementById(id);
 const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[Number(d)]);
 // TypeArena: bilingual, multi-mode typing game. All game data stays in this browser.
 const gameWordBanks={
  en:{
   easy:"the and you are can book home tree sun moon fish bird water good happy play learn type fast blue green school friend house apple table chair river light smile cloud music paper story clean smart quick bright kind small large open write read jump walk fresh quiet brave share build create dream family garden window yellow travel".split(" "),
   medium:"practice improve keyboard accuracy challenge browser digital learning creative journey future success focus skill progress computer language typing education discover develop measure reliable active helpful careful effort knowledge memory culture science nature service teamwork planning result quality useful prepare improve solve connect manage explain develop explore".split(" "),
   hard:"development opportunity responsibility communication extraordinary determination accessibility productivity achievement technology concentration consistency efficiency creativity independence collaboration infrastructure environment perseverance transformation analytical professional adaptability innovation sustainability coordination capability".split(" ")
  },
  bn:{
   easy:"আমি তুমি সে তারা আমরা বাংলা দেশ বই ফুল ফল নদী পানি আকাশ আলো ভালো ঘর পথ কাজ সময় শিক্ষা মানুষ বন্ধু সকাল বিকাল রাত দিন পাখি গাছ মাঠ মাটি হাসি সুখ শান্তি জীবন আশা খেলা গান ছবি কলম খাতা স্কুল বাড়ি গ্রাম শহর মেঘ বৃষ্টি রোদ চাঁদ তারা পাতা নদী সুর সকাল বিকেল".split(" "),
   medium:"অনুশীলন দক্ষতা নির্ভুলতা কম্পিউটার বিদ্যালয় প্রযুক্তি সৃজনশীলতা অভিজ্ঞতা প্রতিযোগিতা উন্নয়ন স্বাধীনতা অধ্যবসায় পরিকল্পনা সহযোগিতা যোগাযোগ ব্যবস্থাপনা দায়িত্ব অর্জন মনোযোগ কর্মদক্ষতা উদ্যোগ সমস্যা সমাধান গবেষণা জ্ঞান বিজ্ঞান পরিবেশ সমাজ সংস্কৃতি অর্থনীতি নেতৃত্ব শিক্ষা প্রতিষ্ঠান অনলাইন নিরাপত্তা তথ্য সেবা ভবিষ্যৎ সম্ভাবনা সাফল্য প্রচেষ্টা প্রশিক্ষণ কার্যক্রম দক্ষতাবৃদ্ধি প্রস্তুতি".split(" "),
   hard:"আন্তর্জাতিক দায়িত্বশীলতা যোগাযোগব্যবস্থা আত্মবিশ্বাস প্রযুক্তিনির্ভরতা প্রাতিষ্ঠানিক কার্যকারিতা কর্মসংস্থান প্রতিযোগিতামূলক অবকাঠামো জবাবদিহিমূলক অন্তর্ভুক্তিমূলক সৃজনশীলতাভিত্তিক স্বনির্ভরতা বহুমাত্রিক দক্ষতাবিকাশ তথ্যপ্রযুক্তিনির্ভর পরিবেশবান্ধব দীর্ঘমেয়াদী বাস্তবায়নযোগ্য সিদ্ধান্তগ্রহণ আন্তঃসম্পর্ক বিশ্লেষণাত্মক পেশাগত উৎকর্ষতা".split(" ")
  }
 };
 const gameEl=id=>$c(id);
 const gameState={running:false,remaining:60,initial:60,score:0,errors:0,typedChars:0,correctChars:0,lives:3,startedAt:0,elapsed:0,timer:null,targetWords:25,mode:'quick',language:'en',difficulty:'medium',keyboardMode:'unicode',lastWord:'',wordBag:[],currentUnicode:'',lastInputValue:''};
 const gameBn=n=>bn(Math.max(0,Math.round(n)));
 const gameNormalize=t=>String(t||'').normalize('NFC').trim().toLocaleLowerCase();
 const gameShuffle=items=>{const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const gamePick=()=>{const bank=gameWordBanks[gameState.language][gameState.difficulty];if(!gameState.wordBag.length){gameState.wordBag=gameShuffle(bank);if(gameState.wordBag.length>1&&gameState.wordBag[gameState.wordBag.length-1]===gameState.lastWord){const swap=gameState.wordBag.findIndex(w=>w!==gameState.lastWord);if(swap>0)[gameState.wordBag[0],gameState.wordBag[swap]]=[gameState.wordBag[swap],gameState.wordBag[0]];}}const next=gameState.wordBag.pop();gameState.lastWord=next;return next;};
 const gameElapsed=()=>gameState.running?Math.max(.1,(Date.now()-gameState.startedAt)/1000):Math.max(.1,gameState.elapsed||1);
 const gameWpm=()=>Math.round((gameState.correctChars/5)/(gameElapsed()/60));
 const gameAccuracy=()=>gameState.typedChars?Math.max(0,Math.round(gameState.correctChars/gameState.typedChars*100)):100;
 const gameUpdate=()=>{
  gameEl('gameTime').textContent=gameBn(gameState.mode==='practice'?0:gameState.remaining);
  gameEl('gameTimeLabel').textContent=gameState.mode==='practice'?'অনুশীলন':gameState.mode==='words'?'সময়':'সেকেন্ড';
  gameEl('gameScore').textContent=gameBn(gameState.score);
  gameEl('gameWpm').textContent=gameBn(gameWpm());
  gameEl('gameAccuracy').textContent=gameBn(gameAccuracy())+'%';
  gameEl('gameErrors').textContent=gameBn(gameState.errors);
  gameEl('gameLives').textContent=gameState.mode==='survival'?gameBn(gameState.lives):'—';
  let progress=gameState.mode==='words'?Math.min(100,gameState.score/gameState.targetWords*100):gameState.mode==='practice'?Math.min(100,gameState.score):Math.min(100,gameState.score/(gameState.mode==='survival'?30:Math.max(1,gameState.initial/2))*100);
  gameEl('gameProgressBar').style.width=progress+'%';
  gameEl('gameProgressValue').textContent=gameBn(progress)+'%';
  gameEl('gameProgressLabel').textContent=gameState.mode==='words'?gameBn(gameState.score)+' / '+gameBn(gameState.targetWords)+' শব্দ':gameState.mode==='survival'?'অবশিষ্ট জীবন: '+gameBn(gameState.lives):gameState.mode==='practice'?'অনুশীলন সম্পন্ন: '+gameBn(gameState.score)+' শব্দ':'টাইপিং অগ্রগতি';
 };
 const gameSegments=text=>{try{return Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(text),x=>x.segment)}catch(e){return Array.from(text)}};
 const gameClusterKey=ch=>String(ch||'').normalize('NFC');
 const gameCountAttempt=(value,target)=>{
  const typed=gameSegments(value),goal=gameSegments(target);
  gameState.typedChars+=typed.length;
  typed.forEach((ch,i)=>{if(i<goal.length&&gameClusterKey(ch)===gameClusterKey(goal[i]))gameState.correctChars++;});
  gameState.lastInputValue='';
 };
 const gameRenderPrompt=()=>{
  const target=gameSegments(gameEl('gameWord').dataset.target||gameEl('gameWord').textContent),typed=gameSegments(gameEl('gameInput').value);
  gameEl('gameWord').innerHTML='';
  target.forEach((ch,i)=>{
   const span=document.createElement('span');span.textContent=ch;
   span.className=i<typed.length?(gameClusterKey(typed[i])===gameClusterKey(ch)?'arena-char-correct':'arena-char-wrong'):'';
   gameEl('gameWord').appendChild(span);
  });
 };
 const gameNext=()=>{const word=gamePick();gameState.currentUnicode=word;let shown=word;if(gameState.language==='bn'&&gameState.keyboardMode==='classic'){if(typeof window.unicodeToBijoy!=='function')return false;try{shown=window.unicodeToBijoy(word);}catch(e){return false;}if(!shown)return false;}gameEl('gameWord').dataset.target=shown;gameEl('gameWord').textContent=shown;gameEl('gameWord').classList.toggle('classic',gameState.language==='bn'&&gameState.keyboardMode==='classic');gameEl('gameInput').classList.toggle('classic',gameState.language==='bn'&&gameState.keyboardMode==='classic');gameEl('gameInput').value='';gameState.lastInputValue='';gameRenderPrompt();return true;};
 const gameLoadRecords=()=>{try{return JSON.parse(localStorage.getItem('mjTypeArenaRecords')||'[]')}catch(e){return []}};
 const gameSaveRecords=records=>{try{localStorage.setItem('mjTypeArenaRecords',JSON.stringify(records.slice(0,10)))}catch(e){}};
 const gameRenderProfile=()=>{
  const records=gameLoadRecords(),bestWpm=records.reduce((m,r)=>Math.max(m,r.wpm||0),0),bestAcc=records.reduce((m,r)=>Math.max(m,r.accuracy||0),0);
  gameEl('arenaBestWpm').textContent=gameBn(bestWpm);gameEl('arenaBestAccuracy').textContent=gameBn(bestAcc)+'%';gameEl('arenaTotalGames').textContent=gameBn(records.length);
  const list=gameEl('arenaLeaderboard');list.innerHTML='';
  if(!records.length){const li=document.createElement('li');li.textContent='এখনো কোনো স্কোর সংরক্ষিত হয়নি।';list.appendChild(li)}
  records.slice(0,5).forEach(r=>{const li=document.createElement('li');li.textContent=(r.language==='bn'?'বাংলা':'English')+' · '+gameBn(r.wpm)+' WPM · '+gameBn(r.accuracy)+'%';list.appendChild(li)});
  const earned=[records.length>0, bestWpm>=30, bestAcc>=98];
  const names=['🎮 First Game','⚡ Speed Starter','🎯 Accuracy Star'];
  gameEl('arenaAchievements').innerHTML='';
  names.forEach((name,i)=>{const span=document.createElement('span');span.className='arena-achievement'+(earned[i]?'':' locked');span.textContent=earned[i]?name:'🔒 '+name.replace(/^[^ ]+ /,'');gameEl('arenaAchievements').appendChild(span)});
 };
 const gameDailyUpdate=(wpm,accuracy)=>{
  const today=new Date().toISOString().slice(0,10),done=wpm>=25&&accuracy>=90;
  let saved='';try{saved=localStorage.getItem('mjTypeArenaDaily')||'';if(done)localStorage.setItem('mjTypeArenaDaily',today)}catch(e){}
  const complete=saved===today||done;
  gameEl('arenaDailyProgress').style.width=complete?'100%':'0%';
  gameEl('arenaDailyStatus').textContent=complete?'আজকের Daily Challenge সম্পন্ন! অভিনন্দন।':'লক্ষ্য: ২৫ WPM এবং কমপক্ষে ৯০% নির্ভুলতা।';
 };
 const gameStop=(reason='সময় শেষ!')=>{
  if(!gameState.running)return;
  gameState.running=false;clearInterval(gameState.timer);gameState.elapsed=Math.max(1,(Date.now()-gameState.startedAt)/1000);
  gameEl('gameInput').disabled=true;gameUpdate();
  const wpm=gameWpm(),accuracy=gameAccuracy();
  gameEl('arenaResultTitle').textContent=reason==='লক্ষ্য পূরণ! ' ? 'চ্যালেঞ্জ সম্পন্ন!' : 'গেম শেষ!';
  gameEl('arenaResultMessage').textContent=reason+' আপনার ফলাফল সংরক্ষণ করা হয়েছে।';
  gameEl('resultWpm').textContent=gameBn(wpm);gameEl('resultAccuracy').textContent=gameBn(accuracy)+'%';gameEl('resultCorrect').textContent=gameBn(gameState.score);gameEl('resultErrors').textContent=gameBn(gameState.errors);
  gameEl('arenaResult').hidden=false;
  const records=gameLoadRecords();records.unshift({date:new Date().toLocaleDateString(),language:gameState.language,wpm,accuracy,score:gameState.score,mode:gameState.mode});gameSaveRecords(records);
  gameRenderProfile();gameDailyUpdate(wpm,accuracy);
  gameEl('gameMessage').textContent=reason;
 };
 const gameConfigure=()=>{
  const mode=gameEl('arenaMode').value;const isBangla=gameEl('arenaLanguage').value==='bn';gameEl('arenaTypingModeWrap').hidden=!isBangla;gameState.keyboardMode=isBangla?gameEl('arenaTypingMode').value:'unicode';gameEl('gameInputHint').textContent=gameState.keyboardMode==='classic'?'বিজয় ক্লাসিক (ANSI) চালু রেখে SutonnyMJ ফন্টে টাইপ করুন।':'শব্দটি সঠিক হলে পরের শব্দটি স্বয়ংক্রিয়ভাবে আসবে';gameEl('gameInput').classList.toggle('classic',isBangla&&gameState.keyboardMode==='classic');gameEl('gameWord').classList.toggle('classic',isBangla&&gameState.keyboardMode==='classic');if(isBangla&&gameState.keyboardMode==='classic'&&typeof window.unicodeToBijoy!=='function')gameEl('gameMessage').textContent='বিজয় রূপান্তর ব্যবস্থা লোড হয়নি। ইন্টারনেট সংযোগ দিয়ে পেজ রিফ্রেশ করুন।';
  gameEl('arenaDurationWrap').hidden=mode==='words'||mode==='practice';
  gameEl('arenaWordCountWrap').hidden=mode!=='words';
  gameEl('gameTimeLabel').textContent=mode==='words'?'সময়':mode==='practice'?'অনুশীলন':'সেকেন্ড';
  if(!gameState.running){gameState.mode=mode;gameEl('gameTime').textContent=gameBn(mode==='practice'?0:mode==='words'?0:Number(gameEl('arenaDuration').value));gameEl('gameLives').textContent=mode==='survival'?'৩':'—';}
 };
 const gameStart=()=>{
  clearInterval(gameState.timer);
  gameState.mode=gameEl('arenaMode').value;gameState.language=gameEl('arenaLanguage').value;gameState.difficulty=gameEl('arenaDifficulty').value;gameState.keyboardMode=gameState.language==='bn'?gameEl('arenaTypingMode').value:'unicode';gameState.wordBag=[];
  gameState.initial=Number(gameEl('arenaDuration').value);gameState.remaining=gameState.initial;gameState.targetWords=Number(gameEl('arenaWordCount').value);
  gameState.score=0;gameState.errors=0;gameState.typedChars=0;gameState.correctChars=0;gameState.lives=3;gameState.lastWord='';gameState.lastInputValue='';gameState.elapsed=0;
  gameState.startedAt=Date.now();gameState.running=true;
  gameEl('arenaResult').hidden=true;gameEl('gameInput').disabled=false;gameEl('gameMessage').textContent='শুরু হয়েছে! সঠিক শব্দ টাইপ করুন।';
  if(gameState.language==='bn'&&gameState.keyboardMode==='classic'&&typeof window.unicodeToBijoy!=='function'){gameState.running=false;gameEl('gameInput').disabled=true;gameEl('gameMessage').textContent='বিজয় মোড চালু করা যায়নি: Bijoy converter লোড হয়নি। ইন্টারনেট সংযোগ দিয়ে পেজ রিফ্রেশ করুন।';return;}if(!gameNext()){gameState.running=false;gameEl('gameInput').disabled=true;gameEl('gameMessage').textContent='শব্দ প্রস্তুত করা যায়নি। ইউনিকোড মোড ব্যবহার করুন বা পেজ রিফ্রেশ করুন।';return;}gameUpdate();gameEl('gameInput').focus();
  if(gameState.mode!=='practice')gameState.timer=setInterval(()=>{
   if(!gameState.running)return;
   if(gameState.mode!=='words'){gameState.remaining=Math.max(0,gameState.initial-Math.floor((Date.now()-gameState.startedAt)/1000));}
   gameUpdate();
   if(gameState.mode!=='words'&&gameState.remaining<=0)gameStop('সময় শেষ!');
  },250);
 };
 const gameSubmitWrong=()=>{
  const target=gameEl('gameWord').dataset.target||gameEl('gameWord').textContent;
  gameCountAttempt(gameEl('gameInput').value,target);
  gameState.errors++;gameState.lives--;
  gameEl('gameMessage').textContent=gameState.mode==='survival'?'ভুল হয়েছে! আর '+gameBn(gameState.lives)+'টি জীবন বাকি।':'শব্দটি মেলেনি। আবার চেষ্টা করুন।';
  gameEl('gameInput').value='';gameUpdate();
  if(gameState.mode==='survival'&&gameState.lives<=0)gameStop('সব জীবন শেষ!');
 };
 gameEl('arenaMode').addEventListener('change',gameConfigure);
 ['arenaLanguage','arenaDifficulty','arenaDuration','arenaWordCount','arenaTypingMode'].forEach(id=>gameEl(id).addEventListener('change',()=>{if(!gameState.running){gameState.wordBag=[];gameState.lastWord='';gameConfigure();}}));window.addEventListener('bijoy-converter-ready',()=>{if(!gameState.running)gameConfigure();});
 gameEl('gameStart').addEventListener('click',gameStart);
 gameEl('gameReset').addEventListener('click',()=>{clearInterval(gameState.timer);gameState.running=false;gameEl('gameInput').disabled=true;gameEl('gameInput').value='';gameEl('gameWord').textContent='READY?';gameEl('arenaResult').hidden=true;gameState.remaining=Number(gameEl('arenaDuration').value);gameState.wordBag=[];gameState.lastWord='';gameState.lastInputValue='';gameEl('gameWord').classList.remove('classic');gameEl('gameInput').classList.remove('classic');gameState.score=0;gameState.errors=0;gameState.typedChars=0;gameState.correctChars=0;gameState.lives=3;gameState.elapsed=0;gameUpdate();gameEl('gameMessage').textContent='রিসেট হয়েছে। আবার গেম শুরু করুন।'});
 gameEl('gamePlayAgain').addEventListener('click',gameStart);
 gameEl('gameInput').addEventListener('input',()=>{
  if(!gameState.running)return;
  const field=gameEl('gameInput'),typed=field.value,target=gameEl('gameWord').dataset.target||gameEl('gameWord').textContent;
  gameRenderPrompt();
  if(gameNormalize(typed)===gameNormalize(target)){
   gameCountAttempt(typed,target);gameState.score++;gameUpdate();
   gameEl('gameMessage').textContent='দারুণ! পরের শব্দটি টাইপ করুন।';
   if(gameState.mode==='words'&&gameState.score>=gameState.targetWords){gameStop('লক্ষ্য পূরণ! ');return;}
   gameNext();gameUpdate();
  }
 });
 gameEl('gameInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&gameState.running&&gameEl('gameInput').value.trim())gameSubmitWrong()});
 gameEl('gameShare').addEventListener('click',async()=>{
  const text='আমার TypeArena ফলাফল: '+gameEl('resultWpm').textContent+' WPM, Accuracy '+gameEl('resultAccuracy').textContent+'।';
  try{await navigator.clipboard.writeText(text);gameEl('gameMessage').textContent='ফলাফল কপি হয়েছে।'}catch(e){gameEl('gameMessage').textContent=text}
 });
 gameConfigure();gameUpdate();gameRenderProfile();gameDailyUpdate(0,0);
 $c('gameInput').disabled=true;
})();

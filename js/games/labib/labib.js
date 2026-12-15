/* ================= LABEEB ================= */
const LB_RAW=`بحر جبل نهر صحراء غابة شمس قمر نجمة غيمة مطر ثلج ريح رعد برق وادي جزيرة شاطئ موج رمل حجر بركان كهف واحة بئر شلال تلة
بيت باب شباك مفتاح قفل درج سطح حيط مطبخ حمام غرفة سرير مخدة بطانية كرسي طاولة كنبة سجادة مراية ساعة لمبة شمعة مروحة تلفزيون راديو تلفون كمبيوتر كاميرا ثلاجة غسالة فرن صحن كاسة فنجان ملعقة شوكة سكين طنجرة إبريق دلة
خبز رز لحمة دجاج سمك بيض حليب لبنة جبنة زيت زعتر فلافل حمص شاورما منسف مقلوبة كنافة قطايف معمول بقلاوة شاي قهوة عصير ملح سكر عسل تمر زيتون ليمون برتقال تفاح موز بطيخ عنب تين رمان فراولة خيار بندورة بصل ثوم بطاطا جزر فشار بوظة شوكولا
أسد نمر فيل زرافة جمل حصان حمار بقرة خروف ماعز كلب قطة فأر أرنب ثعلب ذئب دب قرد تمساح أفعى سلحفاة ضفدع نحلة نملة فراشة عنكبوت صقر نسر حمامة بومة ديك بطة ببغاء حوت دلفين قرش أخطبوط بطريق كنغر غزال
سيارة باص قطار طيارة سفينة قارب دراجة شاحنة تكسي صاروخ مطار محطة جسر شارع دوار
مدرسة جامعة مستشفى سوق مطعم مقهى فندق بنك مكتبة متحف ملعب حديقة سينما مسرح مخبز صيدلية قلعة برج قصر هرم خيمة مدينة قرية حارة دكان
طبيب معلم مهندس طباخ شرطي طيار بحار فلاح نجار خياط حلاق رسام مغني ممثل لاعب حارس ملك أمير قاضي
كرة مرمى صافرة حكم ميدالية كأس سباق شطرنج نرد
قلم دفتر كتاب ورقة مسطرة ممحاة حقيبة لوح
قميص بنطلون فستان جاكيت حذاء قبعة نظارة خاتم عقد كوفية عباية شماغ
رأس عين أنف أذن فم سن لسان يد إصبع قلب ظهر شعر
سيف درع قوس سهم تاج كنز خريطة بوصلة فانوس هلال قافلة
عود طبلة ناي كمان بيانو غيتار
ذهب فضة حديد نحاس ألماس لؤلؤ
ليل نهار صيف شتاء خريف ربيع
عيد عرس حفلة سحور إفطار هدية بالون كيك
فيلم مسلسل أغنية رواية قصة حلم سر لغز
زر مقص إبرة خيط مسمار شاكوش منشار سلم حبل سلسلة مكنسة صابون منشفة فرشاة مشط عطر مظلة ميزان
شجرة وردة زهرة نخلة صبار عشب
فلوس محفظة بطاقة روبوت فضاء كوكب نيزك
جرس علم بطل شبح ساحر قرصان مارد مغارة سجن مختبر نار جليد ظل صوت ضحكة دمعة`;
const LB_WORDS=[...new Set(LB_RAW.split(/\s+/).filter(Boolean))];
const CODE_CH='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const LB_COLOR_NAMES=['فيروزي','عنّابي','زيتي'];
function seedOf(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h;}
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function newCode(n){let s='';for(let i=0;i<4;i++)s+=CODE_CH[Math.floor(Math.random()*CODE_CH.length)];return n+'-'+s;}
function parseCode(raw){const c=String(raw||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length!==5)return null;if(c[0]!=='2'&&c[0]!=='3')return null;for(const ch of c.slice(1))if(!CODE_CH.includes(ch))return null;return c[0]+'-'+c.slice(1);}
function lbDeal(code){
  const n=+code[0],rnd=mulberry32(seedOf('labeeb:'+code)),total=n===2?25:30;
  const pool=LB_WORDS.slice();
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  const start=Math.floor(rnd()*n);
  const counts=Array(n).fill(8);counts[start]=9;
  const colors=[];counts.forEach((c,t)=>{for(let k=0;k<c;k++)colors.push(t);});
  while(colors.length<total-1)colors.push(-1);colors.push(-2);
  for(let i=colors.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[colors[i],colors[j]]=[colors[j],colors[i]];}
  return {n,words:pool.slice(0,total),colors,start,counts,cols:n===2?5:6};
}
const kcls=c=>c>=0?'k'+c:c===-1?'kn':'kt';
function keyCells(d,showDone){return d.words.map((w,i)=>`<span class="${kcls(d.colors[i])}${showDone&&d.revealed&&d.revealed[i]?' done':''}">${d.colors[i]===-2?'⚠ ':''}${esc(w)}</span>`).join('');}
function keyLegendHtml(d){
  const names=i=>d.teams?esc(d.teams[i].name):LB_COLOR_NAMES[i];
  let h='<div class="keyLegend">';
  for(let i=0;i<d.n;i++) h+=`<span><i style="background:var(--lb${i})"></i>${names(i)} · ${d.counts[i]}${i===d.start?' (بيبدأ)':''}</span>`;
  return h+`<span><i style="background:var(--neutral)"></i>كلام فاضي</span><span><i style="background:var(--trap);box-shadow:inset 0 0 0 2px #FF6B6B"></i>الفخ</span></div>`;
}

/* --- setup --- */
const LB_DEF=()=>({n:2,timer:0,teams:[{name:'الصقور',players:['سارة','عمر','لين'],mushir:0},{name:'النشامى',players:['يزن','رهف','كريم'],mushir:0},{name:'الفرسان',players:['ليث','جود','سلمى'],mushir:0}]});
let lbCfg=Object.assign(LB_DEF(),loadJSON('lb-cfg',{}));
if(!Array.isArray(lbCfg.teams)||lbCfg.teams.length<3) lbCfg.teams=LB_DEF().teams;
function saveLb(){store('lb-cfg',JSON.stringify(lbCfg));}
function lbRenderSetup(){
  const n=lbCfg.n, box=$('lbTeams'); box.style.setProperty('--n',n);
  box.innerHTML=lbCfg.teams.slice(0,n).map((t,ti)=>`<div class="tcard lcard lt${ti}">
    <div class="head"><div class="hexBadge"></div><div style="flex:1;min-width:0"><input class="tname" id="lbtn${ti}" value="${esc(t.name)}" maxlength="22" aria-label="اسم الفريق ${ti+1}"><div class="goal">لون الفريق: ${LB_COLOR_NAMES[ti]}</div></div></div>
    <div class="players">${t.players.map((p,i)=>`<div class="prow"><span class="num">${i+1}</span><input id="lbp${ti}_${i}" value="${esc(p)}" maxlength="18" placeholder="اسم اللاعب ${i+1}" aria-label="لاعب ${i+1}"><button class="btn rm" type="button" data-lrm="${ti}_${i}" ${t.players.length<=1?'disabled':''} aria-label="احذف اللاعب">×</button></div>`).join('')}</div>
    <div class="foot"><button class="btn" type="button" data-ladd="${ti}" ${t.players.length>=MAXP?'disabled':''}>+ أضف لاعب</button>
      <label class="mushirSel">المُشير<select id="lbm${ti}">${t.players.map((p,i)=>`<option value="${i}" ${i===t.mushir?'selected':''}>${esc(p||('لاعب '+(i+1)))}</option>`).join('')}</select></label></div></div>`).join('');
  $('lbOptN').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v===n)));
  $('lbOptT').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v===lbCfg.timer)));
  $('lbNNote').textContent=n===2?'25 كلمة · الكلاسيكي':'30 كلمة · للجمعات الكبيرة';
  const sizes=lbCfg.teams.slice(0,n).map(t=>t.players.length);
  $('lbBalance').textContent=Math.min(...sizes)<2?'كل فريق بيحتاج لاعبين على الأقل: مُشير، وحدا يخمّن.':(new Set(sizes).size>1?`الفرق مش متساوية (${sizes.join(' / ')}). اللعبة بتشتغل، بس الأعدل يكون العدد نفسه.`:'');
}
$('lbTeams').addEventListener('input',e=>{
  let m=e.target.id.match(/^lbtn(\d)$/); if(m){lbCfg.teams[+m[1]].name=e.target.value;saveLb();return;}
  m=e.target.id.match(/^lbp(\d)_(\d+)$/); if(m){const t=+m[1],i=+m[2];lbCfg.teams[t].players[i]=e.target.value;saveLb();const o=$('lbm'+t).options[i];if(o)o.textContent=e.target.value||('لاعب '+(i+1));}
});
$('lbTeams').addEventListener('change',e=>{const m=e.target.id.match(/^lbm(\d)$/);if(m){lbCfg.teams[+m[1]].mushir=+e.target.value;saveLb();}});
$('lbTeams').addEventListener('click',e=>{
  const rm=e.target.dataset&&e.target.dataset.lrm, add=e.target.dataset&&e.target.dataset.ladd;
  if(rm){const [t,i]=rm.split('_').map(Number);const tm=lbCfg.teams[t];tm.players.splice(i,1);if(tm.mushir>=tm.players.length)tm.mushir=0;else if(tm.mushir>i)tm.mushir--;saveLb();lbRenderSetup();}
  if(add!==undefined){const t=+add;if(lbCfg.teams[t].players.length<MAXP){lbCfg.teams[t].players.push('');saveLb();lbRenderSetup();const ins=document.querySelectorAll(`#lbTeams .lt${t} .players input`);ins[ins.length-1].focus();}}
});
$('lbOptN').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;lbCfg.n=+b.dataset.v;saveLb();lbRenderSetup();});
$('lbOptT').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;lbCfg.timer=+b.dataset.v;saveLb();lbRenderSetup();});
$('lbStart').onclick=()=>lbStart(false);

/* --- game --- */
let LG=null, lbRaf=0;
function lbStart(keepWins){
  const n=lbCfg.n;
  const teams=lbCfg.teams.slice(0,n).map((t,ti)=>{const players=t.players.map((p,i)=>(p||'').trim()||`لاعب ${i+1}`);return {name:(t.name||'').trim()||`فريق ${LB_COLOR_NAMES[ti]}`,players,mushir:Math.min(t.mushir||0,players.length-1)};});
  const code=newCode(n), d=lbDeal(code);
  const wins=keepWins&&LG&&LG.wins.length===n?LG.wins:Array(n).fill(0);
  cancelAnimationFrame(lbRaf);
  LG={code,...d,teams,revealed:Array(d.words.length).fill(false),turn:d.start,alive:Array(n).fill(true),clue:null,log:[],winner:-1,endReason:'',
      sel:-1,timer:lbCfg.timer,remain:0,until:0,started:false,paused:false,keyOpen:false,history:[],wins,toast:''};
  $('pauseOv').hidden=true; $('lbPauseBtn').textContent='إيقاف مؤقت';
  show('lgame'); lbRenderAll(true); lbIntro();
}
function lbIntro(){
  const b=$('keyOvBody');
  b.innerHTML=`<div class="pashaBox mini" id="introPasha" style="min-height:0;justify-content:center"></div><span class="eyebrow">كود اللعبة</span><div class="codeBig">${LG.code}</div>
    <p class="note" style="font-size:16px;max-width:56ch">على موبايل كل مُشير: افتح نفس الرابط، وروح على "شاشة المُشير"، واكتب الكود. المُشيرين: ${LG.teams.map((t,i)=>`<b style="color:var(--lb${i})">${esc(t.players[t.mushir])}</b> (${esc(t.name)})`).join('، ')}.</p>
    <p class="note" style="font-size:16px">بيبدأ <b style="color:var(--lb${LG.start})">${esc(LG.teams[LG.start].name)}</b> لأنه عنده 9 كلمات.</p>
    <div class="row" style="justify-content:center"><button class="btn gold big" id="kStart" type="button">جاهزين، يلا نبلش</button><button class="btn big" id="kShowHere" type="button">ما في موبايل؟ اعرض المفتاح هون</button></div>`;
  $('keyOv').hidden=false; $('kStart').focus(); setTimeout(()=>sfx('hello'),700);
  mountPasha('introPasha','pi',PASHA_LINES.intro[0]);
  $('kStart').onclick=()=>{$('keyOv').hidden=true;sfx('start');lbTimerStart();lbRenderDesk();
    mountPasha('lbPashaBox','pg',null); pashaSay('lbPashaBox',turnLine(),'talk');};
  $('kShowHere').onclick=()=>lbKeyHere(true);
}
function lbKeyHere(fromIntro){
  const b=$('keyOvBody');
  b.innerHTML=`<span class="eyebrow">المفتاح · للمُشيرين بس</span><div class="big" style="font-size:clamp(28px,5vw,46px)">الباقيين يديروا وجوههم!</div>
    <div class="keyGrid" style="--cols:${LG.cols}">${keyCells(LG,true)}</div>${keyLegendHtml(LG)}
    <div class="row" style="justify-content:center"><button class="btn gold big" id="kHide" type="button">أخفِ المفتاح</button></div>`;
  $('keyOv').hidden=false; $('kHide').focus(); sfx('unlock');
  $('kHide').onclick=()=>{ if(fromIntro) lbIntro(); else { $('keyOv').hidden=true; LG.keyOpen=false; lbThaw(); } };
}
$('lbKeyBtn').onclick=()=>{ if(!LG)return; sfx('click'); if(!LG.started){lbKeyHere(true);return;} lbFreeze(); LG.keyOpen=true; lbKeyHere(false); };
function lbFreeze(){ if(LG.timer&&LG.until) LG.remain=Math.max(0,LG.until-performance.now()); cancelAnimationFrame(lbRaf); }
function lbThaw(){ if(!LG||LG.paused||LG.keyOpen||!LG.started||!LG.timer||LG.winner>=0) return; LG.until=performance.now()+LG.remain; lbLoop(); }
function lbTimerStart(){
  LG.started=true; cancelAnimationFrame(lbRaf);
  if(!LG.timer||LG.winner>=0) return;
  LG.remain=LG.timer*1000; LG.until=performance.now()+LG.remain; lbLoop();
}
function lbLoop(){
  if(!LG||LG.paused||LG.keyOpen||!LG.timer||LG.winner>=0) return;
  LG.remain=Math.max(0,LG.until-performance.now()); lbPaintTimer();
  if(LG.remain<=0){ LG.toast='خلص الوقت! خلص دوركم.'; pashaSay('lbPashaBox',pick(PASHA_LINES.timeout),'sad'); sfx('neutral'); lbEndTurn(); return; }
  lbRaf=requestAnimationFrame(lbLoop);
}
function lbPaintTimer(){
  const bar=$('lbTBar'),num=$('lbTNum'),box=$('lbTBox'); if(!bar||!LG.timer) return;
  const frac=LG.started?LG.remain/(LG.timer*1000):1, secs=LG.started?Math.ceil(LG.remain/1000):LG.timer;
  bar.style.transform=`scaleX(${frac})`; num.textContent=secs; box.classList.toggle('low',LG.started&&secs<=10);
  if(LG.started&&secs<=10&&secs>0&&LG.lastTick!==secs){ LG.lastTick=secs; sfx('tick'); }
}
function lbPause(force){
  if(!LG||view!=='lgame') return;
  const p=force!==undefined?force:!LG.paused; if(p===LG.paused) return;
  LG.paused=p; sfx(p?'pause':'resume'); if(p) speak(PASHA_LINES.pause[0],350); else stopSpeak();
  if(p){ lbFreeze(); $('keyOv').hidden=true; LG.keyOpen=false;
    $('pauseScore').textContent=LG.teams.map((t,i)=>`${t.name} ${LG.wins[i]}`).join(' · ')+` · كود \u2066${LG.code}\u2069`;
    $('pauseOv').hidden=false; $('resumeBtn').focus(); }
  else { $('pauseOv').hidden=true; if(!LG.started&&LG.winner<0) lbIntro(); else lbThaw(); }
  $('lbPauseBtn').textContent=LG.paused?'كمّل':'إيقاف مؤقت';
}
$('lbPauseBtn').onclick=()=>lbPause();
$('lbMenuBtn').onclick=()=>{ if(LG&&!LG.paused&&LG.winner<0) lbPause(true); show('lmenu'); };
function nextAlive(t){for(let k=1;k<=LG.n;k++){const x=(t+k)%LG.n;if(LG.alive[x])return x;}return t;}
function teamLeft(t){let k=0;LG.colors.forEach((c,i)=>{if(c===t&&!LG.revealed[i])k++;});return k;}
function lbPick(i){
  if(!LG||LG.winner>=0||LG.paused||!LG.started||LG.revealed[i]) return;
  if(LG.sel!==i){const old=LG.sel;LG.sel=i;if(old>=0)paintCard(old);paintCard(i);sfx('select');return;}
  lbReveal(i);
}
function lbReveal(i){
  LG.history.push({i,turn:LG.turn,clue:LG.clue?{...LG.clue}:null,alive:LG.alive.slice(),toast:LG.toast});
  LG.sel=-1; LG.revealed[i]=true; sfx('flip');
  const c=LG.colors[i], t=LG.turn, el=$('wc'+i);
  if(el&&!RM){ el.classList.add('flip'); setTimeout(()=>paintCard(i,true),300); setTimeout(()=>el.classList.remove('flip'),650); } else paintCard(i);
  lbReact(c===t?'own':c>=0?'other':c===-1?'neutral':'trap',i);
  let end=false;
  if(c===t){
    if(teamLeft(t)===0) return lbWin(t,'all');
    if(LG.clue&&LG.clue.left>0){ LG.clue.left--; if(LG.clue.left===0){LG.toast='صح! بس خلصت محاولاتكم لهالإشارة.';end=true;} else LG.toast='صح! كمّلوا.'; }
    else LG.toast='صح! كمّلوا.';
  } else if(c>=0){
    if(LG.alive[c]&&teamLeft(c)===0) return lbWin(c,'gift');
    LG.toast=`هاي كلمة ${LG.teams[c].name}! خلص دوركم.`; end=true;
  } else if(c===-1){ LG.toast='كلام فاضي. خلص دوركم.'; end=true; }
  else {
    LG.alive[t]=false;
    const alive=LG.alive.map((a,k)=>a?k:-1).filter(k=>k>=0);
    if(alive.length===1) return lbWin(alive[0],'trap',t);
    LG.toast=`${LG.teams[t].name} وقع بالفخ وطلع من اللعبة!`; end=true;
  }
  if(end) lbEndTurn(); else { lbRenderScores(); lbRenderDesk(); }
}
function lbEndTurn(){ LG.clue=null; LG.sel=-1; LG.turn=nextAlive(LG.turn); LG.lastTick=0; lbTimerStart(); lbRenderAll(false);
  clearTimeout(turnSayT); turnSayT=setTimeout(()=>{ if(LG&&LG.winner<0){ sfx('turn'); pashaSay('lbPashaBox',turnLine(),'talk'); } },1600); }
function lbWin(t,reason,loser){
  LG.winner=t; LG.endReason=reason; LG.loser=loser; LG.wins[t]++; cancelAnimationFrame(lbRaf);
  lbRenderAll(false); clearTimeout(turnSayT);
  setTimeout(()=>{ if(!LG||LG.winner!==t) return; sfx('win'); lanterns(LBCOL[t]); confetti(0,true,'--lb'+t);
    pashaSay('lbPashaBox',pick(PASHA_LINES.win),'win'); }, reason==='trap'?900:450);
}
$('lbUndo').onclick=()=>{
  if(!LG) return; const h=LG.history.pop(); if(!h) return; sfx('undo');
  if(LG.winner>=0){LG.wins[LG.winner]=Math.max(0,LG.wins[LG.winner]-1);LG.winner=-1;}
  LG.revealed[h.i]=false; LG.turn=h.turn; LG.clue=h.clue; LG.alive=h.alive; LG.toast=h.toast; LG.sel=-1;
  if(LG.started) lbTimerStart();
  lbRenderAll(false);
};
function paintCard(i,keepFlip){
  const el=$('wc'+i); if(!el) return;
  const c=LG.colors[i], rev=LG.revealed[i], cc=c>=0?'c'+c:c===-1?'cn':'ct', gc=c>=0?'g'+c:c===-1?'gn':'gt';
  keepFlip=keepFlip||el.classList.contains('flip');
  el.className='wcard'+(rev?' rev '+cc:'')+(LG.sel===i?' sel':'')+(!rev&&LG.winner>=0?' ghost '+gc:'')+(keepFlip?' flip':'');
  const tag=rev&&c===-2?'<span class="tagx">الفخ</span>':rev&&c===-1?'<span class="tagx">كلام فاضي</span>':'';
  el.innerHTML=esc(LG.words[i])+tag+(LG.sel===i&&!rev?'<span class="hint">اكبس كمان مرة</span>':'');
  el.setAttribute('aria-label',LG.words[i]+(rev?(c>=0?'، لفريق '+LG.teams[c].name:c===-1?'، كلام فاضي':'، الفخ'):''));
  el.disabled=rev||LG.winner>=0;
}
function lbRenderGrid(intro){
  const g=$('lbGrid'); g.style.setProperty('--cols',LG.cols);
  g.innerHTML=LG.words.map((w,i)=>`<button class="wcard" type="button" id="wc${i}" data-i="${i}"${intro?` style="animation-delay:${i*22}ms"`:''}></button>`).join('');
  for(let i=0;i<LG.words.length;i++) paintCard(i);
  clearTimeout(lbRenderGrid.t);
  if(intro) setTimeout(()=>sfx('deal'),60);
  if(intro&&!RM){ g.classList.add('intro'); lbRenderGrid.t=setTimeout(()=>{g.classList.remove('intro');g.querySelectorAll('.wcard').forEach(el=>el.style.animationDelay='');},LG.words.length*22+700); }
  else g.classList.remove('intro');
}
$('lbGrid').addEventListener('click',e=>{const b=e.target.closest('.wcard');if(b)lbPick(+b.dataset.i);});
function lbRenderScores(){
  const s=$('lbScores'); s.style.setProperty('--n',LG.n);
  s.innerHTML=LG.teams.map((t,i)=>`<div class="lsc lt${i}${LG.turn===i&&LG.winner<0?' turn':''}${LG.alive[i]?'':' out'}">
    <div style="min-width:0"><div class="nm">${esc(t.name)}</div><small>المُشير: ${esc(t.players[t.mushir])}${LG.wins[i]?` · فاز ${LG.wins[i]}`:''}${LG.alive[i]?'':' · طلع بالفخ'}</small></div>
    <div class="left">${teamLeft(i)}<small>باقي</small></div></div>`).join('');
  $('lbUndo').disabled=!LG.history.length;
  $('lbGrid').classList.toggle('done',LG.winner>=0);
}
function lbRenderDesk(){
  const d=$('lbDesk'), t=LG.turn, tm=LG.teams[t];
  if(LG.winner>=0){
    const w=LG.winner, why=LG.endReason==='trap'?`${esc(LG.teams[LG.loser].name)} وقع بالفخ.`:LG.endReason==='gift'?'الفريق الثاني كشفله آخر كلمة!':'كشفوا كل كلماتهم.';
    d.innerHTML=`<span class="eyebrow">انتهت اللعبة</span><div class="turnBig" style="color:var(--lb${w});font-size:40px">${esc(LG.teams[w].name)} هو اللبيب!</div>
      <p class="note" style="font-size:16px">${why}</p>
      <div class="clog">${LG.teams.map((x,i)=>`<div class="lt${i}"><i></i><span>${esc(x.name)}</span><span style="margin-inline-start:auto">${LG.wins[i]} فوز</span></div>`).join('')}</div>
      <p class="note">الكلمات الملونة بإطار هي اللي ما انكشفت.</p>
      <div class="row"><button class="btn gold big" id="lbAgain" type="button">لعبة جديدة بنفس الفرق</button><button class="btn big" id="lbToMenu" type="button">القائمة</button></div>`;
    $('lbAgain').onclick=()=>lbStart(true); $('lbToMenu').onclick=()=>show('lmenu');
    return;
  }
  const timer=LG.timer?`<div class="ltimer" id="lbTBox"><div class="bar"><i id="lbTBar"></i></div><b id="lbTNum">${LG.timer}</b></div>`:'';
  const toast=LG.toast?`<div class="toast">${esc(LG.toast)}</div>`:'';
  const clue=LG.clue?`<div class="clueNow"><b>${esc(LG.clue.w)}</b><span class="n">${LG.clue.num||'∞'}</span><small>${LG.clue.left>0?`باقي ${LG.clue.left} محاولات`:'محاولات مفتوحة'}</small></div>`
    :`<div class="stack" style="gap:8px"><span class="eyebrow">الإشارة (اختياري)</span><div class="clueRow"><input id="lbClueIn" maxlength="20" placeholder="مثلاً: بحر" aria-label="الإشارة"><select id="lbClueN" aria-label="الرقم">${[1,2,3,4,5,6,7,8,9].map(k=>`<option value="${k}">${k}</option>`).join('')}<option value="0">مفتوح</option></select></div>
      <button class="btn" id="lbClueOk" type="button">اعتمد الإشارة</button><p class="note" style="font-size:13px">المُشير بيقول الإشارة بصوت عالي. إذا كتبتها هون، بتظهر للكل وبينحسب عدد المحاولات.</p></div>`;
  const log=LG.log.length?`<div><span class="eyebrow">سجل الإشارات</span><div class="clog" style="margin-top:6px">${LG.log.slice().reverse().map(x=>`<div class="lt${x.t}"><i></i><b>${esc(x.w)}</b><span>${x.num||'∞'}</span><span class="note" style="margin-inline-start:auto">${esc(LG.teams[x.t].name)}</span></div>`).join('')}</div></div>`:'';
  d.innerHTML=`<span class="eyebrow">دور الفريق</span><div class="turnBig" style="color:var(--lb${t})">${esc(tm.name)}</div>
    <p class="note" style="margin-top:-8px">المُشير: <b>${esc(tm.players[tm.mushir])}</b></p>${timer}${toast}${clue}
    <div class="row"><button class="btn gold" id="lbEnd" type="button" ${LG.started?'':'disabled'}>خلّصنا الدور</button></div>${log}`;
  $('lbEnd').onclick=()=>{LG.toast=`${tm.name} خلّص دوره.`;lbEndTurn();};
  if($('lbClueOk')) $('lbClueOk').onclick=()=>{
    const w=$('lbClueIn').value.trim(); if(!w){$('lbClueIn').focus();return;}
    const num=+$('lbClueN').value; sfx('clue'); LG.clue={w,num,left:num>0?num+1:-1}; LG.log.push({t:LG.turn,w,num}); LG.toast=''; lbRenderDesk();
  };
  if($('lbClueIn')) $('lbClueIn').addEventListener('keydown',e=>{if(e.key==='Enter')$('lbClueOk').click();});
  lbPaintTimer();
}
function lbRenderAll(build){ if(build) lbRenderGrid(true); else for(let i=0;i<LG.words.length;i++) paintCard(i); lbRenderScores(); lbRenderDesk(); $('lbCodeLab').textContent=`كود \u2066${LG.code}\u2069`; }
function refreshLMenu(){
  const live=!!(LG&&LG.winner<0);
  $('lContinue').hidden=!live;
  if(live) $('lContinueSub').textContent=`كود \u2066${LG.code}\u2069 · دور ${LG.teams[LG.turn].name}`;
  replayIn('#v-lmenu',live?'#lContinue':'#lLocal');
}

/* --- mushir key screen (phone) --- */
function keyReset(){ $('keyEntry').hidden=false; $('keyView').hidden=true; $('keyWarn').textContent=''; setTimeout(()=>$('keyCode').focus({preventScroll:true}),40); }
function keyOpen(){
  const code=parseCode($('keyCode').value);
  if(!code){sfx('error');const kc=$('keyCode');kc.classList.remove('quake');void kc.offsetWidth;kc.classList.add('quake');$('keyWarn').textContent='الكود لازم يكون رقم 2 أو 3 وبعده 4 حروف إنجليزي، مثلاً 2-K7QX.';return;}
  const d=lbDeal(code);
  $('keyCodeLab').textContent=code;
  $('keyStart').innerHTML=`بيبدأ الفريق <b style="color:var(--lb${d.start})">${LB_COLOR_NAMES[d.start]}</b> (9 كلمات). لون فريقك هو نفس لونه على الشاشة الكبيرة.`;
  $('keyGrid').style.setProperty('--cols',d.cols); $('keyGrid').innerHTML=keyCells(d,false);
  $('keyLegend').outerHTML=keyLegendHtml(d).replace('class="keyLegend"','class="keyLegend" id="keyLegend"');
  $('keyEntry').hidden=true; $('keyView').hidden=false; sfx('unlock');
}
$('keyShow').onclick=keyOpen;
$('keyCode').addEventListener('keydown',e=>{if(e.key==='Enter')keyOpen();});
$('keyHide').onclick=keyReset;


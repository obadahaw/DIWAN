/* ---------------- قدّر السعر ---------------- */
const PR_ITEMS=[ // أسعار تقريبية بالدينار الأردني
 {n:'سندويشة فلافل',e:'🥙',p:0.35,c:'food',d:'من مطعم شعبي'},{n:'سندويشة شاورما دجاج',e:'🌯',p:1.25,c:'food',d:'عادية'},{n:'صحن حمص',e:'🥣',p:1.5,c:'food',d:'بمطعم شعبي'},
 {n:'حصة كنافة',e:'🍰',p:1.25,c:'food',d:'قطعة وحدة'},{n:'كيلو كنافة نابلسية',e:'🧀',p:9,c:'food',d:'من محل حلويات'},{n:'منسف لشخص',e:'🍚',p:7,c:'food',d:'بمطعم'},
 {n:'كيلو بندورة',e:'🍅',p:0.6,c:'food',d:'من سوق الخضرة'},{n:'كيلو موز',e:'🍌',p:1,c:'food',d:'من سوق الخضرة'},{n:'كيلو تفاح',e:'🍎',p:1.2,c:'food',d:'من سوق الخضرة'},
 {n:'كيلو لحمة خروف بلدي',e:'🥩',p:11,c:'food',d:'من الملحمة'},{n:'كيلو دجاج',e:'🍗',p:2.2,c:'food',d:'طازة'},{n:'كرتونة بيض',e:'🥚',p:3,c:'food',d:'30 بيضة'},
 {n:'كيلو قهوة عربية',e:'☕',p:10,c:'food',d:'محمّصة ومطحونة'},{n:'علبة مشروب غازي',e:'🥤',p:0.35,c:'food',d:'من الدكانة'},{n:'تنكة زيت زيتون',e:'🫒',p:95,c:'food',d:'16 كيلو'},
 {n:'كاسة شاي بمقهى',e:'🍵',p:0.5,c:'food',d:'بمقهى شعبي'},{n:'ربطة خبز',e:'🍞',p:0.4,c:'food',d:'كيلو عربي'},
 {n:'آيفون جديد',e:'📱',p:900,c:'tech',d:'أحدث موديل، الأساسي'},{n:'جهاز بلايستيشن 5',e:'🎮',p:450,c:'tech',d:'جديد'},{n:'تلفزيون 55 إنش',e:'📺',p:350,c:'tech',d:'ذكي، نوع متوسط'},
 {n:'غسالة أوتوماتيك',e:'🧺',p:300,c:'tech',d:'7 كيلو، نوع متوسط'},{n:'سماعات لاسلكية',e:'🎧',p:40,c:'tech',d:'نوع متوسط'},{n:'لابتوب للجامعة',e:'💻',p:450,c:'tech',d:'مواصفات متوسطة'},
 {n:'لتر بنزين 90',e:'⛽',p:0.9,c:'life',d:'من المحطة'},{n:'جرّة غاز',e:'🔥',p:7,c:'life',d:'تعبئة'},{n:'تكسي من البلد للعبدلي',e:'🚕',p:2,c:'life',d:'مشوار عادي'},
 {n:'مشوار باص بعمّان',e:'🚌',p:0.5,c:'life',d:'تذكرة وحدة'},{n:'تذكرة سينما',e:'🎬',p:7,c:'life',d:'فيلم عادي'},{n:'قصّة شعر رجالي',e:'💈',p:4,c:'life',d:'عند حلاق عادي'},
 {n:'تذكرة البتراء للأردني',e:'🏜️',p:1,c:'life',d:'دخول يوم'},{n:'تذكرة البتراء للسائح',e:'🏛️',p:50,c:'life',d:'دخول يوم واحد'},{n:'ليلة بفندق 5 نجوم بالبحر الميت',e:'🏨',p:150,c:'life',d:'غرفة لشخصين'},
 {n:'اشتراك نت منزلي',e:'📶',p:20,c:'life',d:'شهرياً'},{n:'خاروف العيد',e:'🐑',p:250,c:'life',d:'كامل'},{n:'سيارة تويوتا كورولا جديدة',e:'🚗',p:23000,c:'life',d:'من الوكالة'},
 {n:'إيجار شقة غرفتين بعمّان',e:'🏢',p:350,c:'life',d:'شهرياً، منطقة متوسطة'}];
const PR_CAT={all:'كل شي',food:'أكل وسوق',tech:'أجهزة',life:'خدمات ومشاوير'};
let prCfg=Object.assign({teams:['الصقور','النشامى'],rounds:10,cat:'all'},loadJSON('pr-cfg',{}));
const prSave=()=>store('pr-cfg',JSON.stringify(prCfg));
let PR=null;
const fmtJD=v=>{ const r=Math.round(v*100)/100; return (r>=100?Math.round(r).toLocaleString('en-US'):String(r)); };
function prSetupInit(){
  namesUI($('prTeams'),prCfg.teams,2,4,'فريق',prSave);
  segSet($('prRounds'),prCfg.rounds); segBind($('prRounds'),v=>{prCfg.rounds=+v;prSave();});
  segSet($('prCat'),prCfg.cat); segBind($('prCat'),v=>{prCfg.cat=v;prSave();});
  $('prStart').onclick=()=>{ const pool=shuffle(PR_ITEMS.filter(x=>prCfg.cat==='all'||x.c===prCfg.cat));
    PR={teams:prCfg.teams.slice(),rounds:Math.min(prCfg.rounds,pool.length),pool,round:0,total:prCfg.teams.map(()=>0)}; sfx('swoosh'); show('prg'); prItem(); };
}
function prStage(h){ $('prStage').innerHTML=h; }
function prItem(){
  const it=PR.pool[PR.round]; PR.round++; $('prRoundLbl').textContent=`الجولة ${PR.round} من ${PR.rounds}`; sfx('hpop');
  prStage(`<div class="prItem"><div class="prCard"><span class="prEmoji" aria-hidden="true">${it.e}</span><h3>${esc(it.n)}</h3><p>${esc(it.d)}</p><span class="prQ">قديش سعره؟</span></div>
    <div class="prGuesses">${PR.teams.map((t,i)=>`<label class="prG"><b>${esc(t)}</b><span class="prIn"><input type="text" inputmode="decimal" id="prIn${i}" placeholder="0" autocomplete="off"><i>دينار</i></span></label>`).join('')}</div>
    <p class="note center" id="prWarn"></p><div class="row center"><button class="btn gold big" id="prReveal">اكشف السعر</button></div></div>`);
  $('prIn0').focus(); $('prReveal').onclick=()=>prReveal(it);
}
function prReveal(it){
  const g=PR.teams.map((t,i)=>parseFloat(String($('prIn'+i).value).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d.]/g,'')));
  if(g.some(x=>!isFinite(x))){ sfx('error'); $('prWarn').textContent='كل فريق لازم يكتب رقم.'; return; }
  const diff=g.map(x=>Math.abs(x-it.p)), best=Math.min(...diff), pts=g.map((x,i)=>diff[i]===best?(diff[i]<=it.p*0.1?2:1):0);
  pts.forEach((p,i)=>PR.total[i]+=p);
  prStage(`<div class="prItem"><div class="prCard rev"><span class="prEmoji" aria-hidden="true">${it.e}</span><h3>${esc(it.n)}</h3><p>${esc(it.d)}</p><span class="prPrice"><b id="prCount">0</b> دينار</span><small class="note">سعر تقريبي</small></div>
    <div class="prGuesses">${PR.teams.map((t,i)=>`<div class="prG res ${pts[i]?'win':''}"><b>${esc(t)}</b><span class="prGv">${fmtJD(g[i])} دينار</span><small>${g[i]===it.p?'بالضبط! 🎯':(g[i]>it.p?'أغلى بـ ':'أرخص بـ ')+(g[i]===it.p?'':fmtJD(diff[i]))}</small>${pts[i]?`<em dir="ltr">+${pts[i]}</em>`:''}</div>`).join('')}</div>
    <div class="row center"><button class="btn gold big" id="prNext">${PR.round>=PR.rounds?'شوف النتيجة':'المنتج الجاي'}</button></div></div>`);
  const el=$('prCount'), t0=performance.now(), D=RM?1:1100; sfx('roll');
  (function tick(){ const k=Math.min(1,(performance.now()-t0)/D), e=1-Math.pow(1-k,3); el.textContent=fmtJD(it.p*e); if(k<1) requestAnimationFrame(tick); else { el.textContent=fmtJD(it.p); sfx(pts.some(p=>p===2)?'hgood':'hreveal'); } })();
  $('prNext').onclick=()=>{ if(PR.round>=PR.rounds) prFinal(); else prItem(); };
}
function prFinal(){ sfx('fanfare'); $('prRoundLbl').textContent='النهاية';
  const rows=PR.teams.map((n,i)=>({n,v:PR.total[i]})), best=Math.max(...rows.map(r=>r.v)), w=rows.filter(r=>r.v===best).map(r=>r.n);
  prStage(`<div class="nbBetween"><span class="mgEyebrow">النتيجة النهائية</span><h3 class="mgWin">${w.map(esc).join(' و ')} ${w.length>1?'تعادلوا':'ربح'}</h3>${rankHTML(rows)}
    <div class="row center"><button class="btn gold big" id="prAgain">لعبة جديدة</button><button class="btn big" data-back="prs">رجوع للتجهيز</button></div></div>`);
  $('prAgain').onclick=()=>$('prStart').click(); }


/* ---------------- مين البرّاني؟ ---------------- */
const SP_PACKS=[
 {n:'أماكن',items:['عرس','مطعم شاورما','مدرسة','مستشفى','مطار','سينما','ملعب كرة','سوق الخضرة','صالون حلاقة','البحر','البتراء','وادي رم','جامعة','مول','باص النقل العام','فرن','مسبح','حديقة حيوانات','عيادة أسنان','محطة بنزين','بنك','مكتبة','جيم','مقهى شعبي','البحر الميت','كراج سيارات','مخيّم بالبر','مطبخ مطعم','حفلة تخرج','عزومة غدا يوم الجمعة']},
 {n:'أكلات',items:['منسف','مقلوبة','فلافل','شاورما','كنافة','حمص','فتة','ورق عنب','كبة','مسخن','شيش طاووق','بيتزا','برغر','مجدرة','فول','قطايف','تبولة','فتوش','ملوخية','زرب','مناقيش زعتر','شوربة عدس','معمول','بوظة','كعك بسمسم']},
 {n:'مهن',items:['طبيب','معلم','شرطي','طباخ','طيار','حلاق','ميكانيكي','نجار','مهندس','ممرض','سائق تكسي','مزارع','صحفي','مصوّر','رسام','لاعب كرة','مذيع','خبّاز','صيدلاني','دهّان','رجل إطفاء','محامي','مبرمج','خيّاط','بائع خضرة']}];
const SP_Q=['آخر مرة رحت عليه/جرّبته، كان معك حدا؟','شو أكثر شي بيعجبك فيه؟','بتنصح حدا فيه؟ ليش؟','شو بتلبس عادة لهناك؟','قديش بيكلّف تقريباً؟','بأي وقت بالنهار بيكون أحلى؟','لو بدك تشكي منه، شو بتحكي؟','مين أكثر حدا بتعرفه بيحبه؟','بتروح عليه/بتعمله لحالك ولا مع جماعة؟','شو الريحة اللي بتتذكرها منه؟','بالشتا ولا بالصيف أحلى؟','شو أول كلمة بتخطر ببالك لما تفكر فيه؟'];
function spCfgOf(code){ const idx=seedOf('spycfg:'+code)%60; return {N:3+idx%10,pack:Math.floor(idx/10)%3,spies:1+Math.floor(idx/30)}; }
const spValid=code=>/^[A-Z2-9]{4}$/.test(code)&&[...code].every(c=>CODE_CH.includes(c))&&seedOf('spychk:'+code)%7===0;
function spNewCode(N,pack,spies){ for(let t=0;t<20000;t++){ let c=''; for(let i=0;i<4;i++) c+=CODE_CH[Math.floor(Math.random()*CODE_CH.length)];
  if(!spValid(c)) continue; const s=spCfgOf(c); if(s.N===N&&s.pack===pack&&s.spies===spies) return c; } return null; }
function spDeal(code){ const s=spCfgOf(code), rnd=mulberry32(seedOf('spy:'+code)), items=SP_PACKS[s.pack].items; const topic=items[Math.floor(rnd()*items.length)];
  const idx=[...Array(s.N).keys()]; for(let i=idx.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [idx[i],idx[j]]=[idx[j],idx[i]]; }
  return Object.assign(s,{topic,spySet:idx.slice(0,s.spies)}); }
let spCfg=Object.assign({players:['سامر','رهف','يزن','لين','كريم'],pack:0,mode:'pass',mins:7,spies:1},loadJSON('sp-cfg',{}));
const spSave=()=>store('sp-cfg',JSON.stringify(spCfg));
let SP=null, spScore={grp:0,spy:0};
function spSyncSpies(){ const b2=$('spSpies').querySelector('[data-v="2"]'); b2.disabled=spCfg.players.length<6; if(b2.disabled&&spCfg.spies===2){ spCfg.spies=1; segSet($('spSpies'),1); spSave(); } }
function spSetupInit(){
  namesUI($('spPlayers'),spCfg.players,3,12,'لاعب',()=>{spSave();spSyncSpies();});
  segSet($('spPack'),spCfg.pack); segBind($('spPack'),v=>{spCfg.pack=+v;spSave();});
  segSet($('spMode'),spCfg.mode); segBind($('spMode'),v=>{spCfg.mode=v;spSave();});
  segSet($('spMins'),spCfg.mins); segBind($('spMins'),v=>{spCfg.mins=+v;spSave();});
  segSet($('spSpies'),spCfg.spies); segBind($('spSpies'),v=>{spCfg.spies=+v;spSave();}); spSyncSpies();
  $('spStart').onclick=spNew;
  $('spRoleBtn').onclick=()=>{ show('spr'); spRoleReset(); };
  $('spRoleOpen').onclick=spRoleOpen; $('spRoleCode').addEventListener('keydown',e=>{ if(e.key==='Enter') spRoleOpen(); });
}
function spStage(h){ $('spStage').innerHTML=h; }
function spRoleCard(name,isSpy,topic,pack){ return isSpy?`<div class="spCard spy"><span class="mgEyebrow">${esc(name)}</span><div class="spMask">🕵️</div><h3>إنت البرّاني!</h3><p>ما بتعرف السالفة. اسمع منيح، جاوب بذكاء، وحاول تلقط شو هي قبل ما يكشفوك. الموضوع: ${SP_PACKS[pack].n}.</p></div>`
  :`<div class="spCard"><span class="mgEyebrow">${esc(name)} · السالفة</span><h3>${esc(topic)}</h3><p>إنت مع الجماعة. اسأل وجاوب بدون ما تفضح السالفة للبرّاني.</p></div>`; }
function spNew(){
  mgStop(); const N=spCfg.players.length, code=spNewCode(N,spCfg.pack,spCfg.spies); if(!code) return;
  SP=Object.assign(spDeal(code),{code,names:spCfg.players.slice(),mode:spCfg.mode,mins:spCfg.mins,i:0}); sfx('swoosh'); show('spg');
  if(SP.mode==='pass') spPass(); else spPhones();
}
function spPass(){
  const nm=SP.names[SP.i];
  spStage(`<div class="spPass"><span class="mgEyebrow">لاعب ${SP.i+1} من ${SP.N}</span><h3>مرّر الجهاز لـ <b>${esc(nm)}</b></h3><p class="note">باقي اللاعبين يطلّعوا لبعيد 👀</p><button class="btn gold big" id="spShow">أنا ${esc(nm)}، ورجيني دوري</button></div>`);
  $('spShow').onclick=()=>{ sfx('flip'); const isSpy=SP.spySet.includes(SP.i);
    spStage(`<div class="spPass">${spRoleCard(nm,isSpy,SP.topic,SP.pack)}<button class="btn big" id="spHide">${SP.i+1<SP.N?'شفت، خبّيه ومرّر':'شفت، يلا نبلش'}</button></div>`);
    $('spHide').onclick=()=>{ sfx('click'); SP.i++; if(SP.i<SP.N) spPass(); else spTalk(); }; };
}
function spPhones(){
  spStage(`<div class="spPass"><span class="mgEyebrow">كل واحد من موبايله</span><div class="spCode" dir="ltr">${SP.code}</div>
    <p class="note">افتحوا ديوان على موبايلاتكم ← مين البرّاني؟ ← <b>شاشة دوري</b>، اكتبوا الكود واختاروا رقمكم:</p>
    <ol class="spNums">${SP.names.map((n,i)=>`<li><b>${i+1}</b>${esc(n)}</li>`).join('')}</ol>
    <button class="btn gold big" id="spAll">الكل شاف دوره، يلا نبلش</button></div>`);
  $('spAll').onclick=spTalk;
}
function spTalk(){
  sfx('start'); const first=pick(SP.names);
  spStage(`<div class="spTalk">${ringHTML('spRing','دقيقة')}<p class="note center">بيبلّش بالسؤال: <b>${esc(first)}</b>. كل واحد بيسأل اللي بدّه، والجواب ما لازم يفضح السالفة.</p>
    <div class="spQ" id="spQ" aria-live="polite">${pick(SP_Q)}</div>
    <div class="row center"><button class="btn" id="spNextQ">سؤال مقترح ثاني</button><button class="btn gold big" id="spVote">صار وقت التصويت</button></div></div>`);
  const tot=SP.mins*60; mgTm=mgTimer(tot,l=>{ ringSet('spRing',l,tot); if(l<=10&&l>0) sfx('htick'); },()=>{ sfx('htimeout'); spVote(true); });
  $('spNextQ').onclick=()=>{ $('spQ').textContent=pick(SP_Q); sfx('select'); }; $('spVote').onclick=()=>spVote(false);
}
function spVote(timeUp){
  mgStop();
  spStage(`<div class="spTalk">${timeUp?'<div class="mgBanner">خلص الوقت!</div>':''}<h3 class="center">مين البرّاني برأيكم؟</h3><p class="note center">اتفقوا على واحد واكبسوا عليه.</p>
    <div class="spVoteGrid">${SP.names.map((n,i)=>`<button type="button" class="btn big" data-i="${i}">${esc(n)}</button>`).join('')}</div></div>`);
  $('spStage').querySelector('.spVoteGrid').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; spReveal(+b.dataset.i); });
}
function spSpyNames(){ return SP.spySet.map(i=>SP.names[i]).map(esc).join(' و '); }
function spReveal(i){
  const caught=SP.spySet.includes(i);
  if(!caught){ spScore.spy++; sfx('trap'); spEnd(`<span class="mgEyebrow">غلط!</span><h3>${esc(SP.names[i])} كان معكم 😅</h3><p>البرّاني كان <b>${spSpyNames()}</b> والسالفة كانت <b>${esc(SP.topic)}</b>.</p><div class="mgBanner bad">البرّاني ربح!</div>`); return; }
  sfx('own'); const pool=SP_PACKS[SP.pack].items.filter(x=>x!==SP.topic); shuffle(pool); const opts=shuffle(pool.slice(0,8).concat(SP.topic));
  spStage(`<div class="spTalk"><span class="mgEyebrow">مسكتوه!</span><h3 class="center">${esc(SP.names[i])} هو البرّاني 🕵️</h3><p class="note center">بس إله فرصة أخيرة: إذا حزر السالفة، بيربح هو.</p>
    <div class="spVoteGrid">${opts.map(o=>`<button type="button" class="btn big" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`);
  $('spStage').querySelector('.spVoteGrid').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return;
    if(b.dataset.o===SP.topic){ spScore.spy++; sfx('trap'); spEnd(`<span class="mgEyebrow">يا ساتر!</span><h3>البرّاني لقطها: ${esc(SP.topic)}</h3><div class="mgBanner bad">البرّاني ربح!</div>`); }
    else { spScore.grp++; sfx('win'); spEnd(`<span class="mgEyebrow">جواب البرّاني: ${esc(b.dataset.o)}</span><h3>غلط! السالفة كانت ${esc(SP.topic)}</h3><div class="mgBanner">الجماعة ربحت! 🎉</div>`); } });
}
function spEnd(h){ spStage(`<div class="spTalk center">${h}<p class="spTally">الجماعة <b>${spScore.grp}</b> · البرّاني <b>${spScore.spy}</b></p><div class="row center"><button class="btn gold big" id="spAgain">جولة جديدة</button><button class="btn big" data-back="sps">رجوع للتجهيز</button></div></div>`); $('spAgain').onclick=spNew; }
function spRoleReset(){ $('spRoleCode').value=''; $('spRoleWarn').textContent=''; $('spRoleNums').innerHTML=''; $('spRoleCard').innerHTML=''; $('spRoleEntry').hidden=false; setTimeout(()=>$('spRoleCode').focus(),50); }
function spRoleOpen(){
  const code=$('spRoleCode').value.toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(!spValid(code)){ sfx('error'); $('spRoleWarn').textContent='الكود مش صحيح. تأكد منه من الشاشة الكبيرة.'; return; }
  $('spRoleWarn').textContent=''; const d=spDeal(code); sfx('unlock');
  $('spRoleNums').innerHTML=`<p class="note">شو رقمك باللستة؟</p><div class="spVoteGrid">${[...Array(d.N).keys()].map(i=>`<button type="button" class="btn big" data-i="${i}">${i+1}</button>`).join('')}</div>`;
  $('spRoleNums').querySelector('.spVoteGrid').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const i=+b.dataset.i; sfx('flip');
    $('spRoleEntry').hidden=true; $('spRoleCard').innerHTML=spRoleCard('لاعب رقم '+(i+1),d.spySet.includes(i),d.topic,d.pack)+`<div class="row center"><button class="btn big" id="spRoleHide">خبّي</button></div>`;
    $('spRoleHide').onclick=spRoleReset; };
}


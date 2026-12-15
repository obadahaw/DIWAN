/* ---------------- بنت ولد ---------------- */
const NB_CATS=['إنسان','حيوان','نبات','جماد','بلاد','أكلة','مهنة'];
const NB_LETTERS='ا ب ت ج ح خ د ر ز س ش ص ط ع ف ق ك ل م ن ه و ي'.split(' ');
const NB_EX={ // إنسان، حيوان، نبات، جماد، بلاد، أكلة، مهنة
 'ا':['أحمد','أرنب','أرز','إبريق','الأردن','أوزي','أستاذ'],'ب':['باسل','بطة','بطيخ','باب','البحرين','بامية','بائع'],'ت':['تامر','تمساح','تفاح','تلفزيون','تونس','تبولة','تاجر'],
 'ج':['جميل','جمل','جزر','جرس','الجزائر','جاج مشوي','جزّار'],'ح':['حسن','حصان','حمص','حذاء','حلب','حمّص بطحينة','حلّاق'],'خ':['خالد','خروف','خيار','خاتم','الخرطوم','خبز','خيّاط'],
 'د':['داود','دب','دراق','دفتر','الدنمارك','دجاج','دهّان'],'ر':['رامي','ريم','رمان','راديو','روسيا','رز بحليب','رسّام'],'ز':['زياد','زرافة','زيتون','زر','زامبيا','زعتر ومناقيش','زبّال'],
 'س':['سامر','سنجاب','سمسم','سرير','سوريا','سمك','سائق'],'ش':['شادي','شمبانزي','شمندر','شمعة','الشارقة','شاورما','شرطي'],'ص':['صالح','صقر','صنوبر','صحن','الصين','صفيحة','صيدلي'],
 'ط':['طارق','طاووس','طماطم','طاولة','طرابلس','طبّاخ… طبيخ','طبيب'],'ع':['علي','عصفور','عنب','علبة','عمّان','عدس','عامل'],'ف':['فادي','فيل','فراولة','فنجان','فرنسا','فلافل','فلّاح'],
 'ق':['قاسم','قرد','قمح','قلم','قطر','قطايف','قاضي'],'ك':['كريم','كلب','كوسا','كرسي','الكويت','كنافة','كهربائي'],'ل':['لؤي','لقلق','ليمون','لمبة','لبنان','لبنة','لحّام'],
 'م':['محمد','ماعز','موز','مفتاح','مصر','منسف','مهندس'],'ن':['نادر','نمر','نعناع','نظارة','النمسا','نابلسية','نجّار'],'ه':['هاني','هدهد','هيل','هاتف','الهند','هريسة','هندي… مهندس'],
 'و':['وليد','وطواط','ورد','وسادة','وهران','ورق عنب','وزير'],'ي':['يوسف','يمامة','يقطين','يافطة','اليمن','يخنة','ياور']};
let nbCfg=Object.assign({players:['سامر','رهف','يزن','لين'],cats:[0,1,2,3,4],time:60,rounds:5},loadJSON('nb-cfg',{}));
const nbSave=()=>store('nb-cfg',JSON.stringify(nbCfg));
let NB=null;
function nbSetupInit(){
  namesUI($('nbPlayers'),nbCfg.players,2,8,'لاعب',nbSave);
  const cats=$('nbCats'); cats.innerHTML=NB_CATS.map((c,i)=>`<button type="button" class="tChip" data-i="${i}" aria-pressed="${nbCfg.cats.includes(i)}">${c}</button>`).join('');
  cats.addEventListener('click',e=>{ const b=e.target.closest('.tChip'); if(!b) return; const i=+b.dataset.i, on=nbCfg.cats.includes(i);
    if(on&&nbCfg.cats.length<=3){ $('nbWarn').textContent='لازم 3 خانات على الأقل.'; return; } $('nbWarn').textContent='';
    nbCfg.cats=on?nbCfg.cats.filter(x=>x!==i):nbCfg.cats.concat(i).sort((a,b)=>a-b); b.setAttribute('aria-pressed',String(!on)); nbSave(); });
  segSet($('nbTime'),nbCfg.time); segBind($('nbTime'),v=>{nbCfg.time=+v;nbSave();});
  segSet($('nbRounds'),nbCfg.rounds); segBind($('nbRounds'),v=>{nbCfg.rounds=+v;nbSave();});
  $('nbStart').onclick=()=>{ NB={players:nbCfg.players.slice(),cats:nbCfg.cats.slice(),time:nbCfg.time,rounds:nbCfg.rounds,round:0,used:[],total:nbCfg.players.map(()=>0)}; sfx('swoosh'); show('nbg'); nbRoll(); };
}
function nbStage(h){ $('nbStage').innerHTML=h; }
function nbRoll(){
  mgStop(); NB.round++; $('nbRoundLbl').textContent=`الجولة ${NB.round} من ${NB.rounds}`;
  const left=NB_LETTERS.filter(l=>!NB.used.includes(l)); const L=pick(left.length?left:NB_LETTERS); NB.used.push(L); NB.letter=L; NB.cell=NB.players.map(()=>NB.cats.map(()=>0));
  nbStage(`<div class="nbRoll"><span class="mgEyebrow">الحرف هو…</span><div class="nbTile spin" id="nbTile">؟</div><div class="row center"><button class="btn gold big" id="nbGo" disabled>ابدأ الوقت</button></div></div>`);
  const tile=$('nbTile'); let k=0; const n=RM?1:22;
  const step=()=>{ if(k<n){ tile.textContent=pick(NB_LETTERS); sfx('move'); k++; setTimeout(step,40+k*6); } else { tile.textContent=L; tile.classList.remove('spin'); tile.classList.add('land'); sfx('hreveal'); $('nbGo').disabled=false; $('nbGo').focus(); } };
  step(); $('nbGo').onclick=nbWrite;
}
function nbWrite(){
  sfx('start'); nbStage(`<div class="nbWrite"><div class="nbTile small">${NB.letter}</div>${ringHTML('nbRing','ثانية')}
    <div class="nbCatsShow">${NB.cats.map(i=>`<span><b>${NB_CATS[i]}</b><i>${NB.letter}…</i></span>`).join('')}</div>
    <p class="note center">اكتبوا على ورقة أو على الموبايل. كل جواب لازم يبلّش بحرف <b>${NB.letter}</b>.</p>
    <div class="row center"><button class="btn big" id="nbStop">خلصنا قبل الوقت</button></div></div>`);
  mgTm=mgTimer(NB.time,l=>{ ringSet('nbRing',l,NB.time); if(l<=5&&l>0) sfx('htick'); },()=>{ sfx('htimeout'); nbScore(true); });
  $('nbStop').onclick=()=>{ mgStop(); nbScore(false); };
}
function nbScore(timeUp){
  mgStop(); const ex=NB_EX[NB.letter]||[];
  nbStage(`<div class="nbScore">${timeUp?'<div class="mgBanner">خلص الوقت! نزّلوا الأقلام ✋</div>':''}
    <p class="note">كل واحد يقرأ أجوبته. اكبسوا على الخانة: <b>10</b> جواب ما حدا غيره كتبه · <b>5</b> جواب مكرر · <b>—</b> ما في أو غلط.</p>
    <div class="mgTableWrap"><table class="mgTable"><thead><tr><th>اللاعب</th>${NB.cats.map(i=>`<th>${NB_CATS[i]}</th>`).join('')}<th>المجموع</th></tr></thead>
    <tbody>${NB.players.map((p,r)=>`<tr><th>${esc(p)}</th>${NB.cats.map((c,k)=>`<td><button type="button" class="cellB" data-r="${r}" data-k="${k}" aria-label="${esc(p)}، ${NB_CATS[c]}">—</button></td>`).join('')}<td class="sum" id="nbSum${r}">0</td></tr>`).join('')}</tbody></table></div>
    <details class="mgEx"><summary>أمثلة صحيحة لحرف ${NB.letter}</summary><div class="exList">${NB.cats.map(i=>`<span><b>${NB_CATS[i]}:</b> ${ex[i]||'—'}</span>`).join('')}</div></details>
    <div class="row center"><button class="btn gold big" id="nbNext">${NB.round>=NB.rounds?'شوف النتيجة':'احسب وكمّل'}</button></div></div>`);
  const cyc=[0,10,5];
  $('nbStage').querySelector('.mgTable').addEventListener('click',e=>{ const b=e.target.closest('.cellB'); if(!b) return; const r=+b.dataset.r,k=+b.dataset.k;
    const v=cyc[(cyc.indexOf(NB.cell[r][k])+1)%3]; NB.cell[r][k]=v; b.textContent=v||'—'; b.dataset.v=v; sfx(v===10?'own':v===5?'select':'undo');
    $('nbSum'+r).textContent=NB.cell[r].reduce((a,c)=>a+c,0); });
  $('nbNext').onclick=()=>{ NB.cell.forEach((row,r)=>NB.total[r]+=row.reduce((a,c)=>a+c,0)); if(NB.round>=NB.rounds) nbFinal(); else nbBetween(); };
}
function nbBetween(){ sfx('turn'); nbStage(`<div class="nbBetween"><span class="mgEyebrow">النتيجة لحد هلق</span>${rankHTML(NB.players.map((n,i)=>({n,v:NB.total[i]})))}<div class="row center"><button class="btn gold big" id="nbNextR">الجولة ${NB.round+1}</button></div></div>`); $('nbNextR').onclick=nbRoll; }
function nbFinal(){ sfx('hwin'); $('nbRoundLbl').textContent='النهاية';
  const rows=NB.players.map((n,i)=>({n,v:NB.total[i]})), best=Math.max(...rows.map(r=>r.v)), w=rows.filter(r=>r.v===best).map(r=>r.n);
  nbStage(`<div class="nbBetween"><span class="mgEyebrow">مبروك!</span><h3 class="mgWin">${w.map(esc).join(' و ')} ${w.length>1?'تعادلوا عالمركز الأول':'ربح'}</h3>${rankHTML(rows)}
    <div class="row center"><button class="btn gold big" id="nbAgain">لعبة جديدة</button><button class="btn big" data-back="nbs">رجوع للتجهيز</button></div></div>`);
  $('nbAgain').onclick=()=>$('nbStart').click(); }


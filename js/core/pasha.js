/* ================= LABEEB PASHA (character) ================= */
const SPR={idle:'assets/img/lb-idle.webp',talk:'assets/img/lb-talk.webp',happy:'assets/img/lb-point.webp',sad:'assets/img/lb-sad.webp',shock:'assets/img/lb-shock.webp',win:'assets/img/lb-win.webp'},SPR_FULL='assets/img/labeeb-full.webp';
const FX_BANG='<svg class="fx bang" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#D62839" stroke="#fff" stroke-width="2.5"/><path d="M20 9v14" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="30" r="3" fill="#fff"/></svg>';
const FX_DROP='<svg class="fx drop" viewBox="0 0 20 28"><path d="M10 1C10 1 2 12 2 18a8 8 0 0 0 16 0C18 12 10 1 10 1z" fill="#7FD3F0" stroke="#fff" stroke-width="1.6"/><path d="M6 17a4 4 0 0 0 3 4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/></svg>';
const star=(x,y,s,d)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-10C1.5-3 3-1.5 10 0 3 1.5 1.5 3 0 10-1.5 3-3 1.5-10 0-3-1.5-1.5-3 0-10Z" fill="#FFD95A" stroke="#fff" stroke-width="1" style="animation-delay:${d}s"/>`;
const FX_SPARK='<svg class="fx spark" viewBox="0 0 100 100" preserveAspectRatio="none">'+star(10,16,1,0)+star(6,42,.65,.15)+star(92,26,.8,.1)+star(95,52,.5,.25)+star(22,5,.45,.2)+'</svg>';
const CHARS={
  host:{ar:'360/364',m:{idle:'assets/img/hb-idle.webp',talk:'assets/img/hb-talk.webp',happy:'assets/img/hb-happy.webp',sad:'assets/img/hb-sad.webp',shock:'assets/img/hb-worry.webp',win:'assets/img/hb-win.webp'}},
  queen:{ar:'360/493',m:{idle:'assets/img/qb-idle.webp',talk:'assets/img/qb-announce.webp',happy:'assets/img/qb-announce.webp',sad:'assets/img/qb-idle.webp',shock:'assets/img/qb-announce.webp',win:'assets/img/qb-crown.webp'}},
  kid:{ar:'300/344',m:{idle:'assets/img/kb-fly.webp',talk:'assets/img/kb-cheer.webp',happy:'assets/img/kb-cheer.webp',sad:'assets/img/kb-sad.webp',shock:'assets/img/kb-sad.webp',win:'assets/img/kb-jump.webp'}}};
function pashaSVG(p,box){
  const ch=box&&box.dataset&&CHARS[box.dataset.char];
  if(ch){ const imgs=Object.keys(ch.m).map(m=>`<img class="ps${m==='idle'?' on':''}" data-m="${m}" src="${ch.m[m]}" alt="" draggable="false">`).join('');
    return `<div class="pasha isfull bee bee-${box.dataset.char}" style="--ar:${ch.ar}" aria-hidden="true"><div class="pglow"></div><div class="prays"></div><div class="pw1"><div class="pw2"><div class="pw3">${imgs}</div></div></div>${FX_SPARK}${FX_DROP}${FX_BANG}</div>`; }
  const full=!!(box&&box.classList.contains('big'));
  const imgs=full?`<img class="ps on" data-m="idle" src="${SPR_FULL}" alt="" draggable="false">`:Object.keys(SPR).map(m=>`<img class="ps${m==='idle'?' on':''}" data-m="${m}" src="${SPR[m]}" alt="" draggable="false">`).join('');
  return `<div class="pasha${full?' isfull':''}" aria-hidden="true"><div class="pglow"></div><div class="prays"></div><div class="pw1"><div class="pw2"><div class="pw3">${imgs}</div></div></div>${FX_SPARK}${FX_DROP}${FX_BANG}</div>`;
}
function pashaMood(el,mood){
  el.classList.remove('happy','sad','shock','win','talk','pop'); void el.offsetWidth;
  if(mood) el.classList.add(mood,'pop');
  const im=el.querySelectorAll('.ps'); if(im.length>1) im.forEach(i=>i.classList.toggle('on',i.dataset.m===(mood||'idle')));
}
setTimeout(()=>Object.values(SPR).concat(SPR_FULL).forEach(s=>{const i=new Image();i.src=s;}),600);
const PASHA_LINES={
  hello:['أهلين بالأكابر! أنا لبيب باشا، وعين العقاب ما بتغلط.','اللبيب بالإشارة بيفهم، والعقاب بيلقطها من بعيد!','نوّرتو السهرة يا جماعة!'],
  own:['عفارم عليكن!','عين عقاب!','برافو! كمّلو.','والله وطلعتو لبيبين!','لقطتوها من بعيد!'],
  other:['لا لا لا… هاي مش إلكن!','عطيتوهن ياها هدية!','يا خسارة، راحت للخصم.'],
  neutral:['كلام فاضي يا جماعة.','ولا شي… مرّت على خير.','هاي ما بتقدّم ولا بتأخّر.'],
  trap:['يا عيب الشوم! وقعتو بالفخ!','ولك شو عملتو؟!','الفخ! راحت عليكن!'],
  timeout:['خلص الوقت يا أكابر!','الوقت ما بيستنى حدا!'],
  pause:['استراحة قصيرة، وبنرجع.'],
  turn:['يلا يا جماعة، فرجونا شطارتكن!','الدور إلكن هلّق.','يا مُشير، شو عندك إشارة؟'],
  win:['مبروك! إنتو اللبيبين الليلة!','مبروك يا أبطال! عين العقاب ما بتغلط!'],
  intro:['أهلين بالأكابر! عطو الكود للمُشيرين.']
};
const pick=a=>a[Math.floor(Math.random()*a.length)];
function mountPasha(boxId,prefix,text,noBubble){
  const box=$(boxId); if(!box) return;
  const ch=box.dataset&&box.dataset.char, def=ch?pick(ch==='queen'?BEE_LINES.how:BEE_LINES.idle):pick(PASHA_LINES.hello);
  if(!box.querySelector('.pasha')) box.innerHTML=pashaSVG(prefix,box)+(noBubble?'':`<div class="bubble">${def}</div>`);
  if(text) pashaSay(boxId,text);
}

/* --- home hero: Labeeb reacts to hover / idles with lines --- */
const HERO_LINES={hover:['يلا نلعب؟','أنا جاهز يا أكابر!','اكبس وخلّينا نبلّش!','عين العقاب مستنيتك!'],
  idle:['جمّع الشلة ويلا!','اللبيب بالإشارة يفهم!','عندي كلمات بتحيّر!','تعال جرّب حظك معي.','مين فيكم المُشير؟']};
let heroNext=0,heroT=0,heroHover=false,heroSpeak=false;
function heroSay(text,mood,ms,talk){
  const box=$('hPashaBox'); if(!box) return;
  heroSpeak=!!talk; pashaSay('hPashaBox',text,mood); heroSpeak=false; box.classList.add('say');
  clearTimeout(heroT); heroT=setTimeout(()=>box.classList.remove('say'),ms||2400);
}
function heroInit(){
  const c=$('gLb'); if(!c) return;
  const enter=()=>{ if(heroHover) return; heroHover=true; heroSay(pick(HERO_LINES.hover),'happy',2600,true); sfx('hello','lb'); };
  c.addEventListener('pointerenter',enter); c.addEventListener('focus',()=>{ if(c.matches(':focus-visible')) enter(); });
  c.addEventListener('pointerleave',()=>{heroHover=false;}); c.addEventListener('blur',()=>{heroHover=false;});
  setTimeout(()=>{ if(view==='home') heroSay(pick(PASHA_LINES.hello.slice(1)),'talk',3000); },1400);
  heroNext=performance.now()+9000;
  setInterval(()=>{ if(view!=='home'||document.hidden||heroHover||RM) return; const now=performance.now(); if(now<heroNext) return;
    heroNext=now+9000+Math.random()*4000; heroSay(pick(HERO_LINES.idle),Math.random()<.7?'talk':'happy',2800); },700);
}


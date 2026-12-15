/* ================= خلية الحروف: the bee cast ================= */
const BEE_LINES={
  menu:['أهلين! جاهزين لمسابقة الحروف؟','حرف بحرف… لحد ما توصلوا!','جمّعوا الفريقين ويلا نبلّش!'],
  hover:['يلا نلعب؟','عندي أسئلة بتحيّر!','مين أشطر فريق الليلة؟'],
  how:['أنا الملكة، وهاي قوانين الخلية. اقرأوها منيح!','الأخضر من فوق لتحت، والبرتقالي من اليمين لليسار.'],
  open:['حرف {L}! اسمعوا السؤال…','يلا، سؤال حرف {L}!','حرف {L}… مين بيعرفها؟'],
  reveal:['هاد هو الجواب!','شو رأيكم؟ صح ولا لأ؟'],
  good:['صح! عفارم!','برافو عليكم!','جواب ذهب!','الخلية إلكم!'],
  none:['ولا حدا؟ يا خسارة!','ما حدا عرفها… الدور للفريق الثاني.'],
  worry:['الوقت عم يخلص!','بسرعة بسرعة!'],
  timeout:['خلص الوقت!'],
  idle:['اختاروا حرف!','شو الحرف الجاي؟','الدور على الفريق… يلا!']};
const fillL=(t,L)=>t.replace('{L}',L||'');
function hostSay(line,mood){ mountPasha('hxHostBox','hg',null); pashaSay('hxHostBox',line,mood); }
function trioSay(boxId,text,mood,ms){ const b=$(boxId); if(!b) return; pashaSay(boxId,text,mood); b.classList.add('say'); clearTimeout(b._t); b._t=setTimeout(()=>b.classList.remove('say'),ms||2600); }
function mountTrio(q,h,k,bubble){ mountPasha(q,'tq',null,true); mountPasha(h,'th',null,!bubble); mountPasha(k,'tk',null,true); }
function beeMenu(){ mountTrio('mQueen','mHost','mKid',true);
  ['mQueen','mHost','mKid'].forEach(id=>{const e=$(id).querySelector('.pasha'); if(e){e.style.animation='none';void e.offsetWidth;e.style.animation='';}});
  setTimeout(()=>{ if(view==='menu') trioSay('mHost',pick(BEE_LINES.menu),'talk',3000); },650);
  setTimeout(()=>{ if(view==='menu') pashaSay('mKid',null,'happy'); },900); }
let qpT=0;
function queenPop(text,mood,ms){
  const pop=$('queenPop'); mountPasha('qPopBox','qp',null);
  clearTimeout(qpT); pop.classList.remove('out'); pop.hidden=false; pop.style.animation='none'; void pop.offsetWidth; pop.style.animation='';
  pashaSay('qPopBox',text,mood||'talk');
  qpT=setTimeout(()=>{ pop.classList.add('out'); qpT=setTimeout(()=>{pop.hidden=true;pop.classList.remove('out');},420); },ms||3200);
}
let kidAnim=null;
function kidFlyTo(target,mood){
  if(RM) return; const fly=$('kidFly'); mountPasha('kidBox','kf',null,true);
  const r=target?target.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0,height:0};
  const kw=100,kh=115, tx=r.left+r.width/2-kw/2, ty=r.top-kh*.75;
  const fromRight=Math.random()<.5, sx=fromRight?innerWidth+60:-160, ex=fromRight?-160:innerWidth+60;
  fly.hidden=false; if(kidAnim) kidAnim.cancel();
  const box=$('kidBox'); pashaMood(box.querySelector('.pasha'),null);
  const flip=fromRight?'scaleX(1)':'scaleX(-1)';
  kidAnim=fly.animate([
    {transform:`translate(${sx}px,${ty-120}px) ${flip}`},
    {transform:`translate(${tx}px,${ty}px) ${flip}`,offset:.32},
    {transform:`translate(${tx}px,${ty-6}px) scaleX(1)`,offset:.4},
    {transform:`translate(${tx}px,${ty-6}px) scaleX(1)`,offset:.72},
    {transform:`translate(${ex}px,${ty-200}px) ${fromRight?'scaleX(1)':'scaleX(-1)'}`}],{duration:2600,easing:'ease-in-out'});
  setTimeout(()=>pashaSay('kidBox',null,mood||'happy'),850);
  setTimeout(()=>pashaMood(box.querySelector('.pasha'),null),1900);
  kidAnim.onfinish=()=>{fly.hidden=true;};
}
function kidParty(){ if(RM) return; const b=document.querySelector('#board'); kidFlyTo(b,'win'); }
function hexHeroInit(){
  mountTrio('hxQueen','hxHost','hxKid'); const c=$('gHex'); if(!c) return; let on=false;
  const enter=()=>{ if(on) return; on=true; pashaSay('hxHost',null,'happy'); pashaSay('hxKid',null,'win'); pashaSay('hxQueen',null,'talk'); sfx('beeHello','hx'); };
  c.addEventListener('pointerenter',enter); c.addEventListener('focus',()=>{ if(c.matches(':focus-visible')) enter(); });
  c.addEventListener('pointerleave',()=>{on=false;}); c.addEventListener('blur',()=>{on=false;});
  setInterval(()=>{ if(view!=='home'||document.hidden||on||RM) return; if(Math.random()<.5) pashaSay('hxKid',null,'happy'); },6000);
}

const moodT={};
function pashaSay(boxId,text,mood){
  const box=$(boxId); if(!box) return;
  const b=box.querySelector('.bubble'), svg=box.querySelector('.pasha');
  if(b&&text!=null){ b.textContent=text; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); if(boxId!=='hPashaBox'||heroSpeak) speak(text,mood==='win'?900:mood==='shock'?650:380,mood==='talk'||!mood); }
  if(svg&&mood){ pashaMood(svg,mood);
    clearTimeout(moodT[boxId]); moodT[boxId]=setTimeout(()=>pashaMood(svg,null),mood==='win'?3600:mood==='talk'?2000:2400); }
}



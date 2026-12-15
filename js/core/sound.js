/* ================= SOUND (synthesised: oud + darbuka) ================= */
let AC=null;
function actx(force){ if(!sndOn()&&!prefs.vo&&!force) return null; try{ if(!AC) AC=new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume(); }catch(e){ return null; } return AC; }
document.addEventListener('pointerdown',()=>{ if(sndOn()||prefs.vo) actx(); },true);
function pluck(f,t,dur,vol){
  const c=AC,sr=c.sampleRate,len=Math.floor(sr*dur),buf=c.createBuffer(1,len,sr),d=buf.getChannelData(0),N=Math.max(2,Math.round(sr/f));
  for(let i=0;i<N;i++) d[i]=Math.random()*2-1;
  for(let i=N;i<len;i++) d[i]=0.994*0.5*(d[i-N]+d[i-N+1]);
  const s=c.createBufferSource(),g=c.createGain(),lp=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=f*6;
  s.buffer=buf; g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.0008,t+dur);
  s.connect(lp).connect(g).connect(c.destination); s.start(t);
}
function dum(t,vol){ const c=AC,o=c.createOscillator(),g=c.createGain(); o.type='sine'; o.frequency.setValueAtTime(150,t); o.frequency.exponentialRampToValueAtTime(52,t+.28);
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+.4); o.connect(g).connect(c.destination); o.start(t); o.stop(t+.42); }
function tek(t,vol){ const c=AC,len=Math.floor(c.sampleRate*.06),buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3);
  const s=c.createBufferSource(),hp=c.createBiquadFilter(),g=c.createGain(); hp.type='highpass'; hp.frequency.value=2200; s.buffer=buf; g.gain.value=vol;
  s.connect(hp).connect(g).connect(c.destination); s.start(t); }
const HJ=[293.66,311.13,369.99,392,440,466.16,523.25,587.33]; // D hijaz
function blip(f,t,dur,vol,type,f2){ const c=AC,o=c.createOscillator(),g=c.createGain(); o.type=type||'sine'; o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+.008); g.gain.exponentialRampToValueAtTime(0.0001,t+dur); o.connect(g).connect(c.destination); o.start(t); o.stop(t+dur+.02); }
function bell(f,t,dur,vol){ blip(f,t,dur,vol,'sine'); blip(f*2.76,t,dur*.45,vol*.28,'sine'); blip(f*5.4,t,dur*.18,vol*.12,'sine'); }
function mar(f,t,vol){ blip(f,t,.38,vol,'sine'); blip(f*4,t,.07,vol*.35,'triangle'); }
function noiseSweep(t,dur,vol,f0,f1,q){ const c=AC,len=Math.floor(c.sampleRate*dur),buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++) d[i]=Math.random()*2-1;
  const s=c.createBufferSource(),bp=c.createBiquadFilter(),g=c.createGain(); bp.type='bandpass'; bp.Q.value=q||1.4; bp.frequency.setValueAtTime(f0,t); bp.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+dur*.35); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  s.buffer=buf; s.connect(bp).connect(g).connect(c.destination); s.start(t); }
function buzz(t,dur,vol){ const c=AC,o=c.createOscillator(),o2=c.createOscillator(),lp=c.createBiquadFilter(),g=c.createGain(); o.type='sawtooth'; o2.type='square'; o.frequency.value=104; o2.frequency.value=98; lp.type='lowpass'; lp.frequency.value=900;
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+.02); g.gain.setValueAtTime(vol,t+dur-.06); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(lp); o2.connect(lp); lp.connect(g).connect(c.destination); o.start(t); o2.start(t); o.stop(t+dur+.02); o2.stop(t+dur+.02); }
const PENT=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5]; // bright pentatonic for خلية الحروف
let sfxLast={};
function beeBuzz(t,dur,vol,f0){ const c=AC,o=c.createOscillator(),l=c.createOscillator(),lg=c.createGain(),lp=c.createBiquadFilter(),g=c.createGain();
  o.type='sawtooth'; o.frequency.setValueAtTime(f0||210,t); o.frequency.linearRampToValueAtTime((f0||210)*1.25,t+dur*.5); o.frequency.linearRampToValueAtTime((f0||210)*.9,t+dur);
  l.frequency.value=34; lg.gain.value=14; l.connect(lg).connect(o.frequency); lp.type='bandpass'; lp.frequency.value=900; lp.Q.value=1.2;
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+dur*.25); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(lp).connect(g).connect(c.destination); o.start(t); l.start(t); o.stop(t+dur+.02); l.stop(t+dur+.02); }
function sfx(name,flv){
  if(!sndOn()) return; const c=actx(); if(!c) return; const t=c.currentTime+.02, now=performance.now();
  const gap={hover:70,move:40,click:40,deal:300}[name]||0; if(gap&&now-(sfxLast[name]||0)<gap) return; sfxLast[name]=now;
  const F=flv||ctxG(), lb=F==='lb', hx=F==='hx';
  switch(name){
  /* --- platform / ui --- */
  case 'hover': if(lb) pluck(HJ[4+Math.floor(Math.random()*3)]*2,t,.25,.07); else if(hx){ mar(PENT[5+Math.floor(Math.random()*3)],t,.05); beeBuzz(t,.12,.012,260); } else blip(1500+Math.random()*300,t,.05,.035,'sine'); break;
  case 'move': tek(t,.08); break;
  case 'click': if(lb){ tek(t,.16); pluck(HJ[4],t,.3,.12); } else if(hx){ mar(PENT[4],t,.14); tek(t,.08); } else { tek(t,.12); blip(1180,t,.06,.05,'triangle'); } break;
  case 'nav': if(lb){ noiseSweep(t,.32,.05,400,2000); pluck(HJ[0],t,.7,.28); pluck(HJ[4],t+.07,.6,.26); pluck(HJ[7],t+.14,.7,.22); dum(t,.25); }
    else if(hx){ beeBuzz(t,.38,.03,230); [2,4,5,7].forEach((k,i)=>mar(PENT[k],t+.05+i*.06,.15)); }
    else { noiseSweep(t,.26,.05,600,3000); bell(880,t,.6,.09); bell(1318.5,t+.08,.7,.07); } break;
  case 'back': if(lb){ noiseSweep(t,.25,.05,2000,400); pluck(HJ[6],t,.5,.24); pluck(HJ[3],t+.08,.6,.22); }
    else if(hx){ beeBuzz(t,.28,.025,260); mar(PENT[5],t,.13); mar(PENT[2],t+.08,.12); }
    else { noiseSweep(t,.24,.045,3000,600); bell(1318.5,t,.5,.07); bell(880,t+.08,.6,.07); } break;
  case 'toggle': blip(880,t,.07,.09,'triangle'); blip(1320,t+.05,.08,.07,'triangle'); break;
  case 'toggleOff': blip(1320,t,.07,.08,'triangle'); blip(740,t+.05,.09,.07,'triangle'); break;
  case 'error': buzz(t,.22,.09); dum(t,.35); break;
  case 'unlock': [0,2,4,7].forEach((k,i)=>bell(HJ[k]*2,t+i*.07,.9,.12)); noiseSweep(t,.6,.04,1500,6000,3); break;
  case 'pause': dum(t,.45); pluck(lb?HJ[4]:PENT[3]/2,t,.8,.3); pluck(lb?HJ[0]:PENT[0]/2,t+.12,1,.3); break;
  case 'resume': pluck(lb?HJ[0]:PENT[0]/2,t,.7,.3); pluck(lb?HJ[4]:PENT[3]/2,t+.1,.9,.32); tek(t+.1,.15); break;
  case 'undo': blip(900,t,.12,.08,'triangle',450); tek(t+.02,.1); break;
  case 'bye': [7,5,4,2,0].forEach((k,i)=>pluck(HJ[k],t+i*.16,1.3,.28)); break;
  case 'beeHello': beeBuzz(t,.55,.035,200); beeBuzz(t+.1,.45,.02,320); [0,2,4,7].forEach((k,i)=>mar(PENT[k],t+.15+i*.07,.13)); break;
  case 'hello': pluck(HJ[2]*2,t,.5,.16); pluck(HJ[4]*2,t+.08,.6,.14); tek(t,.08); break;
  case 'swoosh': noiseSweep(t,.35,.07,300,3200); break;
  /* --- خلية الحروف --- */
  case 'hpop': mar(PENT[3],t,.2); blip(400,t,.09,.1,'sine',900); break;
  case 'hreveal': bell(PENT[4],t,.9,.16); bell(PENT[7],t+.1,1,.12); break;
  case 'hgood': [0,2,4,5].forEach((k,i)=>mar(PENT[k],t+i*.07,.22)); bell(PENT[7],t+.3,1.1,.12); break;
  case 'hbad': buzz(t,.3,.08); blip(330,t,.35,.12,'triangle',180); break;
  case 'htick': blip(1250,t,.04,.07,'square'); tek(t,.1); break;
  case 'htimeout': buzz(t,.55,.1); break;
  case 'hdeal': for(let k=0;k<14;k++) mar(PENT[Math.floor(Math.random()*8)],t+k*.045,.06); break;
  case 'roll': for(let k=0;k<26;k++) tek(t+k*.05,.06+k*.006); dum(t+1.35,.7); bell(PENT[5],t+1.38,1.1,.16); break;
  case 'hwin': [0,2,4,5,7].forEach((k,i)=>mar(PENT[k],t+i*.1,.22)); [0,4,7].forEach(k=>bell(PENT[k],t+.6,1.6,.1)); dum(t+.6,.6); break;
  case 'fanfare': [[0,0],[2,.14],[4,.28],[5,.42],[4,.62],[5,.76],[7,.9]].forEach(([k,o])=>mar(PENT[k],t+o,.24)); [0,2,4,7].forEach(k=>bell(PENT[k],t+1.05,2,.09)); dum(t,.7); dum(t+.9,.8); noiseSweep(t+1,1.2,.05,800,7000,2); break;
  /* --- لبيب --- */
  case 'select': tek(t,.25); pluck(HJ[4]*2,t,.25,.08); break;
  case 'flip': noiseSweep(t,.22,.07,900,3500,2); break;
  case 'deal': for(let k=0;k<20;k++) tek(t+k*.03+Math.random()*.01,.05+Math.random()*.06); pluck(HJ[0],t+.62,1.1,.3); break;
  case 'clue': pluck(HJ[2],t,.7,.3); pluck(HJ[5],t+.1,.8,.28); tek(t+.1,.12); break;
  case 'own': pluck(HJ[0],t,1.1,.5); pluck(HJ[2],t+.09,1,.45); pluck(HJ[4],t+.18,1.2,.5); break;
  case 'other': pluck(HJ[4],t,.9,.45); pluck(HJ[1],t+.16,1.2,.5); dum(t+.16,.5); break;
  case 'neutral': dum(t,.7); tek(t+.18,.15); break;
  case 'trap': dum(t,1); dum(t+.12,.8); pluck(HJ[0]/2,t,1.6,.6); pluck(HJ[1]/2,t+.02,1.6,.5); pluck(HJ[5]/2,t+.04,1.6,.4); break;
  case 'turn': tek(t,.3); tek(t+.12,.22); break;
  case 'tick': tek(t,.18); break;
  case 'start': dum(t,.7); tek(t+.22,.3); tek(t+.33,.3); dum(t+.45,.6); [0,1,2,3,4].forEach((k,i)=>pluck(HJ[k],t+.5+i*.12,.9,.35)); break;
  case 'win': { const r=[['d',0],['t',.2],['t',.3],['d',.45],['t',.65],['d',.8],['t',1],['t',1.1],['d',1.25]];
    r.forEach(([k,o])=>k==='d'?dum(t+o,.8):tek(t+o,.3)); [0,2,3,4,6,7,6,4].forEach((k,i)=>pluck(HJ[k],t+.1+i*.16,1.1,.38)); break; }
  }
}
/* --- ambient for menus and waiting screens (very low, generative) --- */
function ambWant(){
  if(!sndOn()||!ambOn()||document.hidden) return '';
  if(!$('pauseOv').hidden) return document.body.classList.contains('lbt')?'lb':'hx';
  if(view==='lgame') return (!$('keyOv').hidden&&LG&&!LG.started)?'lb':'';
  if(['lmenu','lsetup','lhow','key','lsettings'].includes(view)) return 'lb';
  if(['home','menu','setup','how','online','settings','qs','hsettings'].includes(view)) return 'hx';
  return '';
}
let ambNext=0,ambStep=0;
function ambPhrase(style){
  const c=AC,t=c.currentTime+.05;
  if(style==='lb'){
    const ph=[[0,2,3,4],[4,3,2,1],[2,4,5,4],[7,6,4,3],[0,1,2,0]][ambStep%5];
    ph.forEach((k,i)=>pluck(HJ[k],t+i*.42+Math.random()*.05,1.6,.11));
    dum(t,.16); tek(t+.84,.05); tek(t+1.05,.05); dum(t+1.26,.12);
    if(ambStep%2) pluck(HJ[0]/2,t,2.4,.12);
  } else {
    const ph=[[0,2,4],[3,2,0],[1,3,5],[4,2,1]][ambStep%4];
    ph.forEach((k,i)=>mar(PENT[k]/2,t+i*.36,.05));
    bell(PENT[ph[0]]/2,t,2.2,.03);
  }
  ambStep++;
}
setInterval(()=>{
  const want=ambWant(); if(!want||!AC||AC.state!=='running') { ambNext=Math.max(ambNext,performance.now()+1500); return; }
  const now=performance.now(); if(now<ambNext) return;
  ambPhrase(want); ambNext=now+(want==='lb'?5200:6400)+Math.random()*1200;
},400);
/* --- global UI sound delegation --- */
const SND_SKIP='.wcard,.hex,.pbtn,#dReveal,#dNone,#dCancel,#kStart,#kShowHere,#resumeBtn,#pauseBtn,#lbPauseBtn,#lbSound,[data-pref] button,#prefVoice button,#keyShow,#undoBtn,#lbUndo,#lbClueOk,#startBtn,#lbStart,#rematch,#lbAgain,#lbKeyBtn,[data-go],[data-back],#hPlayLb';
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a,[role=button],select'); if(!b||b.disabled) return;
  if(b.closest('.seg')&&!b.closest('[data-pref]')){ sfx(b.getAttribute('aria-pressed')==='true'?'toggleOff':'toggle'); return; }
  const fl=b.closest('#gLb')?'lb':b.closest('#gHex')?'hx':(b.dataset.go&&LB_VIEWS.includes(b.dataset.go)?'lb':b.dataset.go&&HX_VIEWS.includes(b.dataset.go)?'hx':undefined);
  if(b.matches('[data-go]')){ sfx(b.dataset.go==='bye'?'bye':b.classList.contains('backIc')?'back':'nav',fl); return; }
  if(b.matches('[data-back]')){ sfx('back',fl); return; }
  if(b.matches(SND_SKIP)) return;
  sfx('click');
},true);
let hovEl=null;
document.addEventListener('pointerover',e=>{
  if(e.pointerType!=='mouse') return;
  const b=e.target.closest('.gcard,.mitem,.btn,.seg button,.wcard:not([disabled]),.hex.free,.pbtn'); if(b===hovEl) return; hovEl=b;
  if(b&&!b.disabled) sfx('hover',b.closest('#gLb')?'lb':b.closest('#gHex')?'hx':undefined);
});
document.addEventListener('keydown',e=>{ if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key)&&e.target.closest&&e.target.closest('[data-nav]')) sfx('move'); });
function paintSoundBtn(){ const b=$('lbSound'); if(!b) return; const on=!!prefs.snd.lb; b.setAttribute('aria-pressed',String(on));
  b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>${on?'<path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>':'<path d="M16 9l5 6M21 9l-5 6"/>'}</svg>${on?'الصوت':'مكتوم'}`; }
$('lbSound').onclick=()=>{ prefs.snd.lb=!prefs.snd.lb; store('hx-prefs',JSON.stringify(prefs)); applyPrefs(); if(prefs.snd.lb){actx();sfx('toggle');} };
document.querySelectorAll('.seg[data-pref]').forEach(sg=>sg.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b||b.disabled) return;
  const g=sg.dataset.g, on=b.dataset.v==='on'; if(sg.dataset.pref==='snd') prefs.snd[g]=on; else prefs.ambs[g]=on;
  store('hx-prefs',JSON.stringify(prefs)); applyPrefs(); if(on){ actx(); sfx('toggle'); } ambNext=0; }));
$('voiceTestBtn').onclick=voiceTest;
$('prefVoice').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;prefs.vo=b.dataset.v==='on';store('hx-prefs',JSON.stringify(prefs));applyPrefs();if(prefs.vo){ actx(true); voPre=false; voPreload(); speak(PASHA_LINES.hello[2],0); } else stopSpeak();});


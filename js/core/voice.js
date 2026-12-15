/* ================= LABEEB VOICE (recorded Shami clips in assets/vo/, played through WebAudio) ================= */
const VO_KEYS={hxgood:['hxgood1','hxgood2','hxgood3'],hxnone:['hxnone1','hxnone2'],hxtime:['hxtime1'],hxround:['hxround1','hxround2'],hxmatch:['hxmatch1'],hxtoss:['hxtoss1']};
let VO_MAP=null; const voBuf={}; let voSrc=null, speakT=0, speaking=false, voPre=false;
function voMap(){ if(VO_MAP) return VO_MAP; VO_MAP={};
  Object.keys(PASHA_LINES).forEach(k=>PASHA_LINES[k].forEach((t,i)=>VO_MAP[t]=k+(i+1)));
  HERO_LINES.hover.forEach((t,i)=>VO_MAP[t]='hover'+(i+1)); return VO_MAP; }
function voLoad(id){
  if(voBuf[id]) return voBuf[id];
  voBuf[id]=fetch('assets/vo/'+id+'.mp3').then(r=>{ if(!r.ok) throw new Error('vo '+r.status); return r.arrayBuffer(); })
    .then(b=>new Promise((res,rej)=>AC.decodeAudioData(b,res,rej)));
  voBuf[id].catch(()=>{ delete voBuf[id]; });
  return voBuf[id];
}
function voPreload(){ if(voPre||!AC||!prefs.vo) return; voPre=true;
  const ids=Object.values(voMap()).concat(...Object.values(VO_KEYS)); let k=0;
  const next=()=>{ if(k>=ids.length) return; voLoad(ids[k++]).catch(()=>{}).finally(()=>setTimeout(next,40)); }; next(); next(); }
document.addEventListener('pointerdown',()=>setTimeout(voPreload,200),true);
function voStop(){ if(voSrc){ try{voSrc.stop();}catch(e){} voSrc=null; } speaking=false; }
function stopSpeak(){ clearTimeout(speakT); voStop(); }
function speak(text,delay,soft,key,tries){
  if(!prefs.vo) return;
  const id=key?pick(VO_KEYS[key]||[]):voMap()[text]; if(!id) return;
  if(soft&&speaking&&(tries||0)<20){ clearTimeout(speakT); speakT=setTimeout(()=>speak(text,0,true,key,(tries||0)+1),300); return; }
  clearTimeout(speakT);
  speakT=setTimeout(()=>{ const c=actx(true); if(!c) return;
    voLoad(id).then(buf=>{ if(!prefs.vo) return; voStop();
      const s=c.createBufferSource(),g=c.createGain(); g.gain.value=1.15; s.buffer=buf; s.connect(g).connect(c.destination);
      s.onended=()=>{ if(voSrc===s){ voSrc=null; speaking=false; } };
      voSrc=s; speaking=true; ambNext=performance.now()+4000; s.start(); }).catch(()=>{});
  },delay==null?380:delay);
}
function speakK(key,delay){ speak('',delay,false,key); }
function voPlay(id){ const c=actx(true); if(!c) return Promise.reject(new Error('ac'));
  return voLoad(id).then(buf=>{ voStop(); const sn=c.createBufferSource(),g=c.createGain(); g.gain.value=1.15; sn.buffer=buf; sn.connect(g).connect(c.destination);
    sn.onended=()=>{ if(voSrc===sn){ voSrc=null; speaking=false; } }; voSrc=sn; speaking=true; sn.start(); return buf.duration; }); }
let vsT=0;
function voiceTest(){
  const st=$('voiceStatus'); if(!st) return; clearTimeout(vsT); st.classList.remove('err');
  st.textContent='عم بحمّل صوت لبيب…';
  voPlay('hello1').then(d=>{ st.textContent=prefs.vo?'هاد صوت لبيب. إذا ما سمعت شي، علّي صوت الجهاز.':'هاد صوت لبيب. شغّله من الزر إذا بدك ياه باللعب.';
      vsT=setTimeout(()=>{st.textContent='';},Math.max(4000,d*1000+1500)); })
    .catch(()=>{ st.classList.add('err'); st.textContent='ما قدرت أشغّل الصوت. تأكد من النت وجرّب كمان مرة.'; vsT=setTimeout(()=>{st.textContent='';},5000); });
}


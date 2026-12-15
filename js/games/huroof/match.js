/* ================= MATCH ================= */
function cleanTeams(){
  return cfg.teams.map((t,ti)=>({
    name:(t.name||'').trim()||(ti?'الفريق البرتقالي':'الفريق الأخضر'),
    players:t.players.map((p,i)=>(p||'').trim()||`لاعب ${i+1}`)
  }));
}
function startMatch(){
  const teams=cleanTeams();
  G={teams,size:cfg.size,target:cfg.target,timer:cfg.timer,source:cfg.source,
     roundsWon:[0,0],pts:teams.map(t=>t.players.map(()=>0)),teamPts:[0,0],round:1,R:null,cur:null,paused:false,used:{},view:'game',firstTurn:Math.random()<.5?0:1,tossPending:true};
  $('matchOv').hidden=true; sfx('swoosh');
  show('game'); newRound(G.firstTurn);
}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function newRound(turn){
  const n=G.size*G.size;
  G.R={letters:shuffle(LETTERS.slice()).slice(0,n),owner:Array(n).fill(-1),history:[],turn,winner:-1,comp:[],path:[]};
  G.cur=null; stopTimer();
  buildBoard(true); renderAll(); setTimeout(()=>sfx(G.tossPending&&G.round===1?'roll':'hdeal'),120);
}

/* ---------- geometry ---------- */
const HR=46,HW=Math.sqrt(3)*HR,PAD=38;
function nbrs(i){
  const n=G.size,r=Math.floor(i/n),c=i%n;
  const d=r%2?[[-1,0],[-1,1],[0,-1],[0,1],[1,0],[1,1]]:[[-1,-1],[-1,0],[0,-1],[0,1],[1,-1],[1,0]];
  const out=[];for(const [dr,dc] of d){const nr=r+dr,nc=c+dc;if(nr>=0&&nr<n&&nc>=0&&nc<n)out.push(nr*n+nc);}return out;
}
function hexPts(cx,cy,r){const p=[];for(let k=0;k<6;k++){const a=Math.PI/180*(60*k-90);p.push((cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1));}return p.join(' ');}
let hexEls=[],centers=[];
function buildBoard(intro){
  const n=G.size,R=G.R;
  const bw=n*HW+HW/2,bh=1.5*HR*(n-1)+2*HR,vw=bw+PAD*2,vh=bh+PAD*2;
  let s=`<svg viewBox="0 0 ${vw.toFixed(1)} ${vh.toFixed(1)}" role="grid" aria-label="لوحة الحروف"><defs>
    <linearGradient id="gN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hex-hi)"/><stop offset="1" style="stop-color:var(--hex)"/></linearGradient>
    <linearGradient id="gG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--g)"/><stop offset="1" style="stop-color:var(--g-deep)"/></linearGradient>
    <linearGradient id="gO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--o)"/><stop offset="1" style="stop-color:var(--o-deep)"/></linearGradient></defs>`;
  s+=`<rect class="band1" x="0" y="0" width="${vw}" height="${vh}" rx="18"/>`;
  s+=`<polygon class="band0" points="0,0 ${vw},0 ${vw-PAD-HW*.55},${PAD+HR*.9} ${PAD+HW*.55},${PAD+HR*.9}"/>`;
  s+=`<polygon class="band0" points="0,${vh} ${vw},${vh} ${vw-PAD-HW*.55},${vh-PAD-HR*.9} ${PAD+HW*.55},${vh-PAD-HR*.9}"/>`;
  s+=`<rect class="plate" x="${PAD-7}" y="${PAD-7}" width="${bw+14}" height="${bh+14}" rx="12"/>`;
  const e=(PAD-7)/2, gl=`هدف ${esc(G.teams[0].name)}: من فوق لتحت`, ol=`هدف ${esc(G.teams[1].name)}: من اليمين لليسار`;
  s+=`<text class="edgeLab" x="${vw/2}" y="${e}" direction="rtl">↓ ${gl} ↓</text><text class="edgeLab" x="${vw/2}" y="${vh-e}" direction="rtl">↓ ${gl} ↓</text>`;
  s+=`<text class="edgeLab" x="${e}" y="${vh/2}" direction="rtl" transform="rotate(-90 ${e} ${vh/2})">${ol}</text><text class="edgeLab" x="${vw-e}" y="${vh/2}" direction="rtl" transform="rotate(90 ${vw-e} ${vh/2})">${ol}</text>`;
  const mid=(n-1)/2; centers=[];
  for(let i=0;i<n*n;i++){
    const r=Math.floor(i/n),c=i%n,cx=PAD+HW/2+c*HW+(r%2?HW/2:0),cy=PAD+HR+r*1.5*HR;
    centers.push([cx,cy]);
    const delay=intro&&!RM?Math.round(120+Math.hypot(r-mid,c-mid)*110+Math.random()*60):0;
    s+=`<g class="cw${intro&&!RM?' in':''}" style="animation-delay:${delay}ms"><g class="hex" data-i="${i}" id="hx${i}" tabindex="0" role="button">
      <polygon class="face" points="${hexPts(cx,cy,HR-3)}"/><polygon class="shine" points="${hexPts(cx,cy-HR*.42,HR*.42)}"/>
      <text x="${cx.toFixed(1)}" y="${(cy+4).toFixed(1)}">${R.letters[i]}</text></g></g>`;
  }
  s+='</svg>';
  $('board').innerHTML=s; hexEls=[...$('board').querySelectorAll('.hex')];
}

/* ---------- questions ---------- */
function norm(s){return s.trim().replace(/^ال/,'').replace(/^[إآا]/,'أ').charAt(0);}
function matchesLetter(a,L){const f=norm(a);return f===L||(L==='ه'&&f==='ة');}
function poolFor(L,src){let p=[];if(src!=='custom')p=p.concat(BANK.filter(q=>q.l===L));if(src!=='builtin')p=p.concat(custom.filter(q=>q.l===L));return p;}
function pickQ(L,ex){
  const p=poolFor(L,G.source);if(!p.length)return null;
  let f=p.filter(q=>!G.used[q.id]&&q.id!==ex);
  if(!f.length){p.forEach(q=>delete G.used[q.id]);f=p.filter(q=>q.id!==ex);if(!f.length)f=p;}
  const q=f[Math.floor(Math.random()*f.length)];G.used[q.id]=1;return q;
}

/* ---------- timer (pausable) ---------- */
let raf=0;
function startTimer(){
  stopTimer(); if(!G.timer||!G.cur) return;
  G.cur.total=G.timer*1000; G.cur.remain=G.cur.total; G.cur.until=performance.now()+G.cur.remain; G.cur.out=false;
  loop();
}
function stopTimer(){cancelAnimationFrame(raf);raf=0;}
function loop(){
  if(!G||!G.cur||G.paused||!G.timer) return;
  G.cur.remain=Math.max(0,G.cur.until-performance.now());
  paintTimer();
  if(G.cur.remain>0) raf=requestAnimationFrame(loop);
  else if(!G.cur.out){G.cur.out=true;sfx('htimeout');hostSay(pick(BEE_LINES.timeout),'sad');speakK('hxtime',600);paintTimer();const r=document.querySelector('.ring');if(r){r.classList.remove('out');void r.offsetWidth;r.classList.add('out');}}
}
function paintTimer(){
  const c=G.cur;if(!c||!G.timer)return;
  const prog=document.querySelector('.ring .prog'),num=$('tNum'),lab=$('tLab'),ring=document.querySelector('.ring'),tl=document.querySelector('.tleft');
  if(!prog)return;
  const frac=c.total?c.remain/c.total:0, secs=Math.ceil(c.remain/1000), low=secs<=5&&secs>0;
  prog.style.strokeDashoffset=String(100*(1-frac));
  num.textContent=secs; lab.textContent=secs>0?'ثانية':'خلص الوقت';
  if(low&&c.lastTick!==secs&&!G.paused){c.lastTick=secs;sfx('htick');if(!c.worried){c.worried=true;hostSay(pick(BEE_LINES.worry),'shock');}}
  ring.classList.toggle('low',low); tl.classList.toggle('low',low||secs===0);
}

/* ---------- pause ---------- */
function togglePause(force){
  if(!G||view!=='game') return;
  const p=force!==undefined?force:!G.paused;
  if(p===G.paused) return;
  G.paused=p; sfx(p?'pause':'resume');
  if(p){ if(G.cur&&G.timer){G.cur.remain=Math.max(0,G.cur.until-performance.now());} stopTimer();
    $('pauseScore').textContent=`${G.teams[0].name} ${G.roundsWon[0]} · ${G.teams[1].name} ${G.roundsWon[1]} · الجولة ${G.round}`;
    $('pauseOv').hidden=false; $('resumeBtn').focus(); }
  else { $('pauseOv').hidden=true; if(G.cur&&G.timer&&!G.cur.shown&&G.cur.remain>0){G.cur.until=performance.now()+G.cur.remain;loop();} }
  $('pauseBtn').textContent=G.paused?'كمّل':'إيقاف مؤقت';
}
$('pauseBtn').onclick=()=>togglePause();
function anyPause(force){ if(view==='lgame') lbPause(force); else togglePause(force); }
$('resumeBtn').onclick=()=>anyPause(false);
document.addEventListener('keydown',e=>{
  if((view!=='game'&&view!=='lgame')||e.target.matches('input,textarea,select'))return;
  if(e.key==='p'||e.key==='P'||e.key==='ح'){e.preventDefault();anyPause();}
});

/* ---------- actions ---------- */
function openCell(i){
  const R=G.R; if(G.paused||R.winner>=0||R.owner[i]!==-1) return;
  R.wrong=-1;
  G.cur={i,L:R.letters[i],q:pickQ(R.letters[i]),shown:false,total:0,remain:0};
  G.tossPending=false; sfx('hpop'); hostSay(fillL(pick(BEE_LINES.open),G.R.letters[i]),'talk');
  updateCells(); renderDesk(); startTimer();
}
function anotherQ(){if(!G.cur)return;sfx('hpop');G.cur.q=pickQ(G.cur.L,G.cur.q&&G.cur.q.id);G.cur.shown=false;renderDesk();startTimer();}
function reveal(){if(!G.cur)return;sfx('hreveal');hostSay(pick(BEE_LINES.reveal),'talk');G.cur.shown=true;stopTimer();const a=document.querySelector('.answer');if(a){a.classList.remove('hidden');a.classList.add('shown');}const b=$('dReveal');if(b)b.remove();}
function award(team,player){
  if(!G.cur||G.paused) return;
  const R=G.R,i=G.cur.i;
  R.history.push({i,prevTurn:R.turn,team,player});
  R.owner[i]=team; R.turn=team; G.teamPts[team]++; if(player>=0) G.pts[team][player]++;
  G.cur=null; stopTimer();
  updateCells(); claimFx(i,team); sfx('hgood'); hostSay(pick(BEE_LINES.good),'happy'); kidFlyTo(hexEls[i],'happy');
  const w=findWin(team);
  if(w){ R.winner=team; R.comp=w.comp; R.path=w.path; G.roundsWon[team]++; renderScores(true); renderDesk(); setTimeout(()=>sfx('hwin'),380); playWin(team); if(G.roundsWon[team]<G.target) speakK('hxround',700);
    hostSay('يا سلام! جولة نظيفة!','win'); setTimeout(()=>{ if(G&&G.R.winner===team&&G.roundsWon[team]<G.target) queenPop(`الجولة لـ ${G.teams[team].name}! مبروك!`,'win',3400); kidParty(); },900); }
  else {
    speakK('hxgood',420);
    R.wrong=-1;
    if(!(R.warned||[])[team] && connect(team,team===0?'rl':'tb')){ R.warned=R.warned||[false,false]; R.warned[team]=true; R.wrong=team; }
    renderScores(); renderDesk();
  }
}
function nobody(){if(!G.cur)return;sfx('hbad');hostSay(pick(BEE_LINES.none),'sad');speakK('hxnone',380);G.R.turn=1-G.R.turn;G.cur=null;stopTimer();updateCells();renderScores();renderDesk();}
function cancelQ(){sfx('back');G.cur=null;stopTimer();updateCells();renderDesk();}
function undo(){
  const R=G.R,h=R.history.pop(); if(!h) return; sfx('undo');
  if(R.winner>=0){G.roundsWon[R.winner]=Math.max(0,G.roundsWon[R.winner]-1);R.winner=-1;R.comp=[];R.path=[];clearTimeout(winT);$('board').classList.remove('done');hexEls.forEach(g=>g.classList.remove('lit'));}
  R.owner[h.i]=-1; R.turn=h.prevTurn; R.wrong=-1; G.teamPts[h.team]--; if(h.player>=0) G.pts[h.team][h.player]--;
  G.cur=null; stopTimer(); renderAll();
}
function findWin(team){return connect(team,team===0?'tb':'rl');}
function connect(team,axis){
  const n=G.size,R=G.R;
  const isS=i=>axis==='tb'?Math.floor(i/n)===0:i%n===n-1, isE=i=>axis==='tb'?Math.floor(i/n)===n-1:i%n===0;
  const starts=[];for(let i=0;i<n*n;i++)if(isS(i)&&R.owner[i]===team)starts.push(i);
  const par=new Map(),q=[];starts.forEach(s=>{par.set(s,-1);q.push(s);});
  let end=-1;
  while(q.length){const k=q.shift();if(isE(k)){end=k;break;}for(const j of nbrs(k))if(!par.has(j)&&R.owner[j]===team){par.set(j,k);q.push(j);}}
  if(end<0) return null;
  const path=[];for(let k=end;k!==-1;k=par.get(k))path.unshift(k);
  const comp=new Set(path),st=[...path];while(st.length){const k=st.pop();for(const j of nbrs(k))if(!comp.has(j)&&R.owner[j]===team){comp.add(j);st.push(j);}}
  return {path,comp:[...comp]};
}

/* ---------- FX ---------- */
function claimFx(i,team){
  const g=hexEls[i]; if(!g||RM) return;
  g.classList.remove('claim'); void g.getBBox(); g.classList.add('claim');
  const [cx,cy]=centers[i];
  const b=document.createElementNS('http://www.w3.org/2000/svg','polygon');
  b.setAttribute('points',hexPts(cx,cy,HR-3)); b.setAttribute('class','burst'); b.style.stroke=team?'var(--o)':'var(--g)';
  g.parentNode.parentNode.appendChild(b); setTimeout(()=>b.remove(),850);
  setTimeout(()=>g.classList.remove('claim'),720);
}
let winT=0;
function playWin(team){
  const R=G.R; $('board').classList.add('done');
  const seq=R.path.concat(R.comp.filter(i=>!R.path.includes(i)));
  let k=0;
  const step=()=>{ if(k>=seq.length){ confetti(team); return; } hexEls[seq[k]].classList.add('lit'); k++; winT=setTimeout(step,RM?0:(k<=R.path.length?140:50)); };
  step();
}
const fx=$('fx'),ctx=fx.getContext('2d');let parts=[],fxRaf=0;
function confetti(team,final,varName){
  if(RM) return final?0:afterWinFx();
  const dpr=window.devicePixelRatio||1; fx.width=innerWidth*dpr; fx.height=innerHeight*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
  const cs=getComputedStyle(document.documentElement);
  const cols=[cs.getPropertyValue(varName||(team?'--o':'--g')).trim(),cs.getPropertyValue('--gold').trim(),'#FFFFFF'];
  parts=[];for(let i=0;i<150;i++){parts.push({x:innerWidth/2+(Math.random()-.5)*innerWidth*.4,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:4+Math.random()*7,a:Math.random()*6,va:(Math.random()-.5)*.3,c:cols[i%3],life:0});}
  const t0=performance.now();
  const draw=t=>{ctx.clearRect(0,0,innerWidth,innerHeight);
    for(const p of parts){p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle=p.c;ctx.beginPath();
      for(let k=0;k<6;k++){const an=Math.PI/3*k;ctx.lineTo(Math.cos(an)*p.r,Math.sin(an)*p.r);}ctx.closePath();ctx.fill();ctx.restore();}
    if(t-t0<2600) fxRaf=requestAnimationFrame(draw); else {ctx.clearRect(0,0,innerWidth,innerHeight); if(!final) afterWinFx();}};
  cancelAnimationFrame(fxRaf); fxRaf=requestAnimationFrame(draw);
}
function afterWinFx(){ if(G&&!G.matchOver&&G.R.winner>=0&&G.roundsWon[G.R.winner]>=G.target) showMatchEnd(); }

/* ---------- rendering ---------- */
function updateCells(){
  const R=G.R;
  hexEls.forEach((g,i)=>{
    const o=R.owner[i];
    g.classList.toggle('own0',o===0); g.classList.toggle('own1',o===1);
    g.classList.toggle('free',o===-1&&R.winner<0);
    g.classList.toggle('active',!!(G.cur&&G.cur.i===i));
    g.setAttribute('aria-label',`حرف ${R.letters[i]}`+(o>=0?`، للفريق ${G.teams[o].name}`:''));
    g.tabIndex=o===-1&&R.winner<0?0:-1;
  });
  $('board').classList.toggle('done',R.winner>=0);
  if(R.winner>=0&&!winT) R.comp.forEach(i=>hexEls[i].classList.add('lit'));
}
function renderScores(pop){
  const R=G.R;
  for(const t of [0,1]){
    $('nm'+t).textContent=G.teams[t].name;
    $('sc'+t).classList.toggle('turn',R.turn===t&&R.winner<0);
    $('pips'+t).innerHTML=Array.from({length:G.target},(_,k)=>`<span class="pip ${k<G.roundsWon[t]?'on':''} ${pop&&R.winner===t&&k===G.roundsWon[t]-1?'pop':''}"></span>`).join('');
    $('ch'+t).innerHTML=G.teams[t].players.map((p,k)=>`<span class="pchip">${esc(p)}<b>${G.pts[t][k]}</b></span>`).join('');
  }
  $('targetLab').textContent=`أول من يربح ${G.target}`;
  $('roundLab').textContent=`الجولة ${G.round}`;
  $('undoBtn').disabled=!R.history.length;
}
function renderDesk(){
  const d=$('desk'),R=G.R;
  if(R.winner>=0){
    const t=R.winner,last=G.roundsWon[t]>=G.target;
    d.innerHTML=`<div class="idle roundEnd"><span class="eyebrow">انتهت الجولة ${G.round}</span>
      <div class="big c${t}">${esc(G.teams[t].name)} ربح الجولة!</div>
      <p class="note">النتيجة: ${esc(G.teams[0].name)} ${G.roundsWon[0]} · ${esc(G.teams[1].name)} ${G.roundsWon[1]}</p>
      ${last?'<p class="note">وهيك حسم المباراة…</p>':`<div class="row"><button class="btn gold big" id="dNext" type="button">الجولة ${G.round+1}</button></div><p class="note">الفريق الخسران بيبدأ الجولة الجاية.</p>`}</div>`;
    if($('dNext')) $('dNext').onclick=()=>{G.round++;newRound(1-t);};
    return;
  }
  if(!G.cur){
    const t=R.turn;
    if(G.tossPending&&G.round===1&&!R.history.length){
      d.innerHTML=`<div class="idle"><span class="eyebrow">قرعة البداية</span><div class="toss ${RM?'':'spin'} bg${t}" id="toss">؟</div>
        <div class="big" id="tossTxt" style="visibility:hidden">${esc(G.teams[t].name)} بيبدأ!</div>
        <p class="note">الفريق بيختار حرف، والمقدّم بيكبس عليه باللوحة.</p></div>`;
      setTimeout(()=>{const x=$('toss'),y=$('tossTxt');if(x){x.textContent=G.teams[t].name.slice(0,6);}if(y)y.style.visibility='visible';speakK('hxtoss',0);queenPop(`القرعة طلعت: ${G.teams[t].name} بيبدأ!`,'talk',3000);},RM?0:1400);
      return;
    }
    const w=R.wrong;
    const wrong = w>=0 ? `<div class="wrongNote"><b class="c${w}">${esc(G.teams[w].name)}</b> وصّل ${w===0?'من اليمين لليسار':'من فوق لتحت'}، بس هاد مش هدفه. هدفه ${w===0?'من فوق لتحت (الأطراف الخضرا)':'من اليمين لليسار (الأطراف البرتقالية)'}، فالجولة مستمرة.</div>` : '';
    d.innerHTML=`<div class="idle"><span class="eyebrow">بانتظار اختيار حرف</span>
      <div class="big">الدور على <span class="c${t}">${esc(G.teams[t].name)}</span> يختار حرف</div>
      <p class="note">اكبس على الحرف اللي اختاره الفريق. الجواب بيظل مخفي لحد ما تكشفه.</p>${wrong}</div>`;
    return;
  }
  const c=G.cur,q=c.q;
  const ring=`<div class="ring"><svg viewBox="0 0 100 100"><polygon class="track" points="${hexPts(50,50,44)}"/><polygon class="prog" pathLength="100" stroke-dasharray="100" points="${hexPts(50,50,44)}" style="stroke-dashoffset:0;${G.timer?'':'display:none'}"/></svg><div class="L">${c.L}</div></div>`;
  const tleft=G.timer?`<div class="tleft"><b id="tNum">${G.timer}</b><span id="tLab">ثانية</span></div>`:'';
  const aw=t=>`<div class="aw t${t}"><span class="tn">${esc(G.teams[t].name)}</span><div class="who">${G.teams[t].players.map((p,k)=>`<button class="pbtn" type="button" data-aw="${t}_${k}">${esc(p)}</button>`).join('')}<button class="pbtn team" type="button" data-aw="${t}_-1">الفريق</button></div></div>`;
  d.innerHTML=`<div class="qhead">${ring}<div><span class="eyebrow">سؤال حرف</span><div style="font-family:var(--f-display);font-size:28px;line-height:1.1">${c.L}</div></div>${tleft}</div>
    ${q?`<p class="qtext">${esc(q.q)}</p><div class="answer ${c.shown?'shown':'hidden'}"><span><span class="eyebrow">الجواب: </span><b>${esc(q.a)}</b></span>${c.shown?'':'<button class="btn gold" id="dReveal" type="button">اكشف الجواب</button>'}</div>`
       :`<p class="qtext">ما في أسئلة لحرف ${c.L} بالمصدر المختار.</p><p class="note">اسأل سؤال من عندك، أو أضف أسئلة لهاد الحرف من "أسئلتي".</p>`}
    <div><span class="eyebrow">مين جاوب صح؟</span><div class="award" style="margin-top:8px">${aw(0)}${aw(1)}</div></div>
    <div class="row"><button class="btn" id="dNone" type="button">ما حدا جاوب</button>${q?'<button class="btn" id="dAnother" type="button">سؤال ثاني لنفس الحرف</button>':''}<button class="btn ghost" id="dCancel" type="button">إلغاء</button></div>`;
  d.querySelectorAll('[data-aw]').forEach(b=>b.onclick=()=>{const [t,k]=b.dataset.aw.split('_').map(Number);award(t,k);});
  $('dNone').onclick=nobody;$('dCancel').onclick=cancelQ;
  if($('dReveal'))$('dReveal').onclick=reveal; if($('dAnother'))$('dAnother').onclick=anotherQ;
  if(G.timer&&!c.shown) paintTimer();
}
function renderAll(){updateCells();renderScores();renderDesk();}

function showMatchEnd(){
  const t=G.R.winner;
  $('champ').innerHTML=`<span class="c${t}">${esc(G.teams[t].name)}</span><br>بطل المباراة`;
  $('finalScore').textContent=`النتيجة النهائية: ${G.teams[0].name} ${G.roundsWon[0]} · ${G.teams[1].name} ${G.roundsWon[1]}`;
  const all=[];G.teams.forEach((tm,ti)=>tm.players.forEach((p,k)=>all.push({p,t:ti,n:G.pts[ti][k]})));
  all.sort((a,b)=>b.n-a.n);
  const top=all[0]&&all[0].n>0?all.filter(x=>x.n===all[0].n):[];
  $('starBox').innerHTML=top.length?`<span class="eyebrow">نجم المباراة</span><b>${top.map(x=>esc(x.p)).join(' و ')}</b><span class="note">${top[0].n} إجابات صحيحة</span>`:`<span class="eyebrow">نجم المباراة</span><b>الفريق كله</b><span class="note">ما انسجلت إجابات بأسماء لاعبين</span>`;
  $('allPlayers').innerHTML=all.map(x=>`<div><span class="c${x.t}">${esc(x.p)}</span><span>${x.n}</span></div>`).join('');
  G.matchOver=true; sfx('fanfare'); mountPasha('crownQueen','cq',null,true); setTimeout(()=>pashaSay('crownQueen',null,'win'),250); setTimeout(kidParty,600); speakK('hxmatch',1300);
  $('matchOv').hidden=false; $('rematch').focus();
  confetti(t,true);
}
$('rematch').onclick=()=>{ $('matchOv').hidden=true; startMatch(); };
$('toSetup').onclick=()=>{ $('matchOv').hidden=true; G=null; show('menu'); };

/* board + bar */
$('board').addEventListener('click',e=>{const g=e.target.closest('.hex');if(g)openCell(+g.dataset.i);});
$('board').addEventListener('keydown',e=>{const g=e.target.closest('.hex');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openCell(+g.dataset.i);}});
$('undoBtn').onclick=()=>undo();
$('skipRound').onclick=function(){
  if(G.R.history.length&&this.dataset.arm!=='1'){this.dataset.arm='1';this.textContent='متأكد؟ رح تنمسح الجولة';setTimeout(()=>{this.dataset.arm='';this.textContent='أعد توزيع الحروف';},2500);return;}
  this.dataset.arm='';this.textContent='أعد توزيع الحروف';
  G.R.history.forEach(h=>{G.teamPts[h.team]--;if(h.player>=0)G.pts[h.team][h.player]--;});
  newRound(G.R.turn);
};
function toMenuPaused(){ if(G&&!G.paused) togglePause(true); show('menu'); }
$('exitBtn').onclick=toMenuPaused;
$('pauseMenu').onclick=()=>show(view==='lgame'?'lmenu':'menu');


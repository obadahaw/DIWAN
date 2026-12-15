/* ---------- views ---------- */
const VIEWS=['home','menu','setup','game','qs','online','how','settings','bye','lmenu','lsetup','lgame','lhow','key','lsettings','hsettings','nbs','nbg','sps','spg','spr','prs','prg','qmenu','qplay'];
let onlineFrom='menu', keyFrom='home';
const PARENT={qmenu:'home',qplay:'qmenu',nbs:'home',nbg:'nbs',sps:'home',spg:'sps',spr:'sps',prs:'home',prg:'prs',lsettings:'lmenu',hsettings:'menu',menu:'home',lmenu:'home',setup:'menu',how:'menu',settings:'home',bye:'home',lsetup:'lmenu',lhow:'lmenu'};
function backOf(t){ if(t==='online') return onlineFrom; if(t==='key') return keyFrom; return t||'home'; }
/* per-game links: /labib, /huroof … (each folder has a stub that redirects to ?g=<slug>) */
const SLUG_OF={lb:'labib',hx:'huroof',nb:'bint-walad',sp:'barrani',pr:'qaddir',qz:'darb'};
const SLUG_VIEW={labib:'lmenu',huroof:'menu','bint-walad':'nbs',barrani:'sps',qaddir:'prs',darb:'qmenu'};
const URL_BASE=location.pathname.replace(/[^/]*$/,'');
function urlSlug(){ try{ const q=new URLSearchParams(location.search).get('g'); if(q) return q; }catch(e){} return location.pathname.split('/').filter(Boolean).pop()||''; }
function syncUrl(v){ try{ const s=SLUG_OF[ctxG(v)], u=URL_BASE+(s||''); if(location.pathname+location.search!==u) history.replaceState(history.state,'',u+location.hash); }catch(e){} }
function show(v){
  if(v!==view&&!['lmenu','lgame'].includes(v)) stopSpeak();
  view=v; if(G) G.view=v; syncUrl(v);
  VIEWS.forEach(x=>$('v-'+x).hidden=x!==v);
  const hx=['menu','setup','game','how','qs','hsettings'].includes(v);
  document.body.classList.toggle('hxt',hx); $('hive').hidden=!hx;
  document.body.classList.toggle('qzt',v==='qmenu');
  document.body.classList.toggle('nbt',/^nb/.test(v)); document.body.classList.toggle('spt',/^sp/.test(v)); document.body.classList.toggle('prt',/^pr/.test(v));
  if(!['nbg','spg','prg'].includes(v)&&typeof mgStop==='function') mgStop();
  document.body.classList.toggle('pft',['home','settings','bye','online'].includes(v)&&!(v==='online'&&ctxG('online')!=='pf'));
  $('floaters').hidden=!(v==='home'||v==='bye');
  const lb=['lmenu','lsetup','lgame','lhow','key','lsettings'].includes(v);
  document.body.classList.toggle('lbt',lb); $('desert').hidden=!lb; skyRun(lb);
  if(lb&&RM) { skySize(); skyDraw(0); }
  $('pauseOv').hidden=!((v==='game'&&G&&G.paused)||(v==='lgame'&&LG&&LG.paused));
  if(v!=='lgame') $('keyOv').hidden=true;
  if(v==='qs') renderQs();
  if(v==='setup') initSetup();
  if(v==='how') drawDemo();
  if(v==='menu'){ refreshMenu(); beeMenu(); }
  if(v==='how'){ mountPasha('howQueen','hq',null); pashaSay('howQueen',pick(BEE_LINES.how),'talk'); }
  if(v==='game') mountPasha('hxHostBox','hg',null);
  if(v==='lmenu'){ refreshLMenu(); mountPasha('lmPashaBox','pm',null); pashaSay('lmPashaBox',pick(PASHA_LINES.hello),'talk'); }
  if(v==='lgame') mountPasha('lbPashaBox','pg',null);
  if(v==='lsetup') lbRenderSetup();
  if(v==='key') keyReset();
  if(v==='home'){ replayIn('#v-home','#gLb'); const hp=document.querySelector('#hPashaBox .pasha'); if(hp){hp.style.animation='none';void hp.offsetWidth;hp.style.animation='';} heroNext=performance.now()+2600; }
  window.scrollTo(0,0);
}
function replayIn(sel,focusSel){
  document.querySelectorAll(sel+' .mitem,'+sel+' .gcard').forEach(m=>{m.style.animation='none';void m.offsetWidth;m.style.animation='';});
  const f=document.querySelector(focusSel); if(f) setTimeout(()=>f.focus({preventScroll:true}),30);
}
function refreshMenu(){
  const live=!!(G&&!G.matchOver);
  $('mContinue').hidden=!live;
  if(live) $('mContinueSub').textContent=`${G.teams[0].name} ${G.roundsWon[0]} · ${G.teams[1].name} ${G.roundsWon[1]} · الجولة ${G.round}`;
  const first=live?$('mContinue'):$('mLocal');
  // restart the entrance animation
  document.querySelectorAll('.mitem').forEach(m=>{m.style.animation='none';void m.offsetWidth;m.style.animation='';});
  setTimeout(()=>first.focus({preventScroll:true}),30);
}
function go(t){
  if(t==='continue'){show('game');return;}
  if(t==='lcontinue'){show('lgame');return;}
  if(t==='qs') qsFrom='menu';
  if(t==='online') onlineFrom=view;
  if(t==='key') keyFrom=view;
  show(t);
}
document.querySelectorAll('[data-nav]').forEach(nav=>{
  nav.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go);});
  nav.addEventListener('keydown',e=>{
    if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key))return;
    const items=[...nav.querySelectorAll('[data-go]')].filter(m=>!m.hidden);
    const k=items.indexOf(document.activeElement); if(k<0)return;
    e.preventDefault();
    const fwd=e.key==='ArrowDown'||e.key==='ArrowLeft';
    items[(k+(fwd?1:-1)+items.length)%items.length].focus();
  });
});
document.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>show(backOf(b.dataset.back))));
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(view!=='game'&&view!=='lgame'&&view!=='home') sfx('back');
  if(!$('keyOv').hidden&&view==='lgame'){ if(LG&&LG.started&&LG.keyOpen){$('keyOv').hidden=true;LG.keyOpen=false;lbThaw();} return; }
  if(view==='qplay'){ if(typeof Q3!=='undefined'&&Q3&&Q3.focus) qzUnfocus(); return; }
  if(view==='qs'){show(qsFrom);return;}
  if(view==='online'){show(onlineFrom);return;}
  if(view==='key'){show(keyFrom);return;}
  if(PARENT[view]) show(PARENT[view]);
});
(function makeFloaters(){
  const cols=['var(--g)','var(--o)','var(--gold)','var(--hex-hi)'];let h='';
  for(let i=0;i<16;i++){const s=24+Math.round(Math.random()*70);h+=`<span style="--s:${s}px;--c:${cols[i%4]};--t:${18+Math.round(Math.random()*22)}s;--dl:-${Math.round(Math.random()*30)}s;left:${Math.round(Math.random()*96)}%"></span>`;}
  $('floaters').innerHTML=h;
})();
function drawDemo(){
  const n=4,r0=30,w=Math.sqrt(3)*r0,pad=26,bw=n*w+w/2,bh=1.5*r0*(n-1)+2*r0,vw=bw+pad*2,vh=bh+pad*2;
  const L=['ب','س','ر','ك','م','ج','ن','ف','ت','ق','ل','ع','د','ه','ز','ش'];
  const own={1:0,5:0,9:0,13:0, 3:1,7:1,11:1,14:1};
  let s=`<svg viewBox="0 0 ${vw.toFixed(1)} ${vh.toFixed(1)}" aria-label="مثال: الأخضر واصل من فوق لتحت"><rect x="0" y="0" width="${vw}" height="${vh}" rx="14" style="fill:var(--o)"/>`;
  s+=`<polygon points="0,0 ${vw},0 ${vw-pad-w*.55},${pad+r0*.9} ${pad+w*.55},${pad+r0*.9}" style="fill:var(--g)"/><polygon points="0,${vh} ${vw},${vh} ${vw-pad-w*.55},${vh-pad-r0*.9} ${pad+w*.55},${vh-pad-r0*.9}" style="fill:var(--g)"/>`;
  s+=`<rect x="${pad-5}" y="${pad-5}" width="${bw+10}" height="${bh+10}" rx="10" style="fill:var(--plate)"/>`;
  for(let i=0;i<n*n;i++){const r=Math.floor(i/n),c=i%n,cx=pad+w/2+c*w+(r%2?w/2:0),cy=pad+r0+r*1.5*r0,o=own[i];
    const fill=o===0?'var(--g)':o===1?'var(--o)':'var(--hex)';
    s+=`<polygon points="${hexPts(cx,cy,r0-2)}" style="fill:${fill};stroke:${o===0?'var(--gold)':'var(--hex-line)'};stroke-width:${o===0?3:1.5}"/><text x="${cx.toFixed(1)}" y="${(cy+3).toFixed(1)}" style="font-size:24px">${L[i]}</text>`;}
  s+='</svg>';
  $('demo').innerHTML=s+'<p class="note" style="text-align:center;margin-top:6px">مثال: الأخضر وصّل من فوق لتحت وربح الجولة. البرتقالي عنده خلايا كثير، بس ما وصل من اليمين لليسار.</p>';
}


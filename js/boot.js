/* ================= boot + keep state across page updates ================= */
window.claude?.hot?.snapshot?.(()=>({G:G?JSON.parse(JSON.stringify({...G,cur:G.cur?{...G.cur,until:0}:null})):null,LG:LG?JSON.parse(JSON.stringify({...LG,until:0})):null,view}));
function start(data){

  applyPrefs(); initSetup(); mountPasha('hPashaBox','ph',null,false); heroInit(); hexHeroInit();
  data=data||{};
  if(data.G&&data.G.R){ G=data.G; buildBoard(false); renderAll(); if(G.R.winner>=0) G.R.comp.forEach(i=>hexEls[i].classList.add('lit')); }
  if(data.LG&&data.LG.words){ LG=data.LG; LG.keyOpen=false; lbRenderGrid(false); lbRenderAll(false); }
  const v=VIEWS.includes(data.view)?data.view:(SLUG_VIEW[urlSlug()]||'home');
  if(v==='game'&&G){ G.paused=false; show('game'); if(G.cur&&G.timer&&!G.cur.shown&&G.cur.remain>0){G.cur.until=performance.now()+G.cur.remain;loop();} }
  else if(v==='lgame'&&LG){ LG.paused=false; show('lgame'); if(!LG.started) lbIntro(); else lbThaw(); }
  else show(v==='game'||v==='lgame'?'home':v);
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});

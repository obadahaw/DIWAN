/* ================= DESERT SKY + FX ================= */
const sky=$('sky'),sctx=sky.getContext('2d');let stars=[],sand=[],skyRaf=0,skyOn=false;
function skySize(){const dpr=window.devicePixelRatio||1;sky.width=innerWidth*dpr;sky.height=innerHeight*dpr;sctx.setTransform(dpr,0,0,dpr,0,0);
  stars=Array.from({length:140},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight*.62,r:Math.random()*1.4+.3,p:Math.random()*6.3,s:.5+Math.random()*1.5}));
  sand=Array.from({length:46},()=>({x:Math.random()*innerWidth,y:innerHeight*(.62+Math.random()*.36),r:Math.random()*1.6+.4,v:.3+Math.random()*1.1,a:.15+Math.random()*.35}));}
function skyDraw(t){
  sctx.clearRect(0,0,innerWidth,innerHeight);
  for(const s of stars){const a=RM?.7:.35+.65*Math.abs(Math.sin(s.p+t/1000*s.s));sctx.globalAlpha=a;sctx.fillStyle='#FFF4D6';sctx.beginPath();sctx.arc(s.x,s.y,s.r,0,6.3);sctx.fill();}
  for(const p of sand){if(!RM){p.x+=p.v;p.y+=Math.sin((t/700)+p.x/60)*.15;if(p.x>innerWidth+5)p.x=-5;}sctx.globalAlpha=p.a;sctx.fillStyle='#F2C98A';sctx.beginPath();sctx.arc(p.x,p.y,p.r,0,6.3);sctx.fill();}
  sctx.globalAlpha=1;
  if(skyOn&&!RM) skyRaf=requestAnimationFrame(skyDraw);
}
function skyRun(on){ skyOn=on; cancelAnimationFrame(skyRaf); if(on){ if(!stars.length) skySize(); skyRaf=requestAnimationFrame(skyDraw); } }
addEventListener('resize',()=>{ if(skyOn){ skySize(); if(RM) skyDraw(0); } });
const fx2=$('fx2'),f2=fx2.getContext('2d');let f2p=[],f2Raf=0;
function f2Size(){const dpr=window.devicePixelRatio||1;fx2.width=innerWidth*dpr;fx2.height=innerHeight*dpr;f2.setTransform(dpr,0,0,dpr,0,0);}
function f2Run(){ if(f2Raf) return; f2Size(); const step=()=>{ f2.clearRect(0,0,innerWidth,innerHeight);
  f2p=f2p.filter(p=>p.life<p.max);
  for(const p of f2p){ p.life++; p.vy+=p.g; p.vx*=.985; p.x+=p.vx; p.y+=p.vy; const k=1-p.life/p.max;
    f2.globalAlpha=Math.max(0,k); f2.fillStyle=p.c;
    if(p.lantern){ f2.shadowColor=p.c; f2.shadowBlur=16; f2.beginPath(); f2.ellipse(p.x,p.y,p.r*.7,p.r,0,0,6.3); f2.fill(); f2.shadowBlur=0; f2.fillStyle='#3A2410'; f2.fillRect(p.x-p.r*.35,p.y-p.r*1.2,p.r*.7,p.r*.3); }
    else { f2.beginPath(); f2.arc(p.x,p.y,p.r,0,6.3); f2.fill(); } }
  f2.globalAlpha=1;
  if(f2p.length) f2Raf=requestAnimationFrame(step); else { f2Raf=0; f2.clearRect(0,0,innerWidth,innerHeight); } };
  f2Raf=requestAnimationFrame(step); }
function sandBurst(el,col){ if(RM||!el) return; const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  for(let i=0;i<34;i++){const a=Math.random()*6.3,v=1.5+Math.random()*4.5;f2p.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5,g:.12,r:1.2+Math.random()*2.6,c:i%3?'#F2C98A':col,life:0,max:40+Math.random()*25});}
  f2Run(); }
function lanterns(col){ if(RM) return; for(let i=0;i<22;i++){ f2p.push({lantern:true,x:Math.random()*innerWidth,y:innerHeight+20+Math.random()*120,vx:(Math.random()-.5)*.6,vy:-(1.2+Math.random()*1.6),g:-.005,r:7+Math.random()*7,c:i%3?'#FFC56A':col,life:0,max:260+Math.random()*80}); } f2Run(); }
function quake(){ if(RM) return; const v=$('v-lgame'); v.classList.remove('quake'); void v.offsetWidth; v.classList.add('quake'); const f=document.createElement('div'); f.className='flashRed'; document.body.appendChild(f); setTimeout(()=>f.remove(),750); }
const LBCOL=['#22B6C6','#E2477D','#9BCB3A'];
let turnSayT=0;
function lbReact(res,i){
  const el=$('wc'+i), t=LG.turn;
  sfx(res); sandBurst(el,res==='trap'?'#FF4D4D':res==='neutral'?'#CDBB92':LBCOL[LG.colors[i]]||'#F2C98A');
  const mood={own:'happy',other:'sad',neutral:'sad',trap:'shock'}[res];
  clearTimeout(turnSayT); pashaSay('lbPashaBox',pick(PASHA_LINES[res]),mood);
  if(res==='trap') quake();
}
function turnLine(){ return pick(PASHA_LINES.turn); }

